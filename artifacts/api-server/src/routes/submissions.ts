import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { submissionsTable } from "@workspace/db";
import { desc } from "drizzle-orm";

const router: IRouter = Router();

const ADMIN_PASSWORD = "himm2024";

router.post("/submissions", async (req, res) => {
  const { name, phone = "", email, service = "", message } = req.body ?? {};

  if (!name || !email || !message) {
    res.status(400).json({ error: "Kohustuslikud väljad: nimi, e-post, sõnum." });
    return;
  }

  try {
    const [row] = await db
      .insert(submissionsTable)
      .values({ name, phone, email, service, message })
      .returning();

    res.status(201).json({
      id: row.id,
      name: row.name,
      phone: row.phone,
      email: row.email,
      service: row.service,
      message: row.message,
      createdAt: row.createdAt.toISOString(),
    });
  } catch (err) {
    console.error("Submission error:", err);
    res.status(500).json({ error: "Serveri viga. Proovi uuesti." });
  }
});

router.get("/submissions", async (req, res) => {
  const adminPwd = req.headers["x-admin-password"];
  if (adminPwd !== ADMIN_PASSWORD) {
    res.status(401).json({ error: "Vigane parool." });
    return;
  }

  try {
    const rows = await db
      .select()
      .from(submissionsTable)
      .orderBy(desc(submissionsTable.createdAt));

    res.json({
      submissions: rows.map((r) => ({
        id: r.id,
        name: r.name,
        phone: r.phone,
        email: r.email,
        service: r.service,
        message: r.message,
        createdAt: r.createdAt.toISOString(),
      })),
    });
  } catch (err) {
    console.error("List submissions error:", err);
    res.status(500).json({ error: "Serveri viga." });
  }
});

export default router;
