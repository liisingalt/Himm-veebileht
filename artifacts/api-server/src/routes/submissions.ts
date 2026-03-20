import { Router, type IRouter } from "express";
import nodemailer from "nodemailer";
import { db } from "@workspace/db";
import { submissionsTable } from "@workspace/db";
import { desc } from "drizzle-orm";

const router: IRouter = Router();

const ADMIN_PASSWORD = "himm2024";

function createTransporter() {
  const user = "hannes.tta@gmail.com";
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!pass) {
    console.warn("GMAIL_APP_PASSWORD not set — emails will not be sent.");
    return null;
  }
  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
}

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

    const transporter = createTransporter();
    if (transporter) {
      const text = [
        `Uus päring HIMM OÜ veebilehelt`,
        ``,
        `Nimi:    ${name}`,
        `Telefon: ${phone || "—"}`,
        `E-post:  ${email}`,
        `Teenus:  ${service || "—"}`,
        ``,
        `Sõnum:`,
        message,
      ].join("\n");

      transporter
        .sendMail({
          from: "hannes.tta@gmail.com",
          to: "hannes.tta@gmail.com",
          subject: `Uus päring: ${name}`,
          text,
        })
        .catch((err: Error) => {
          console.error("E-kirja saatmine ebaõnnestus:", err.message);
        });
    }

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
