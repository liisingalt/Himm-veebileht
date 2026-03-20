import { useState } from "react";

interface Submission {
  id: number;
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  createdAt: string;
}

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export default function Paringud() {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState<number | null>(null);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${BASE}/api/submissions`, {
        headers: { "x-admin-password": password },
      });
      if (res.status === 401) {
        setError("Vale parool.");
        setLoading(false);
        return;
      }
      if (!res.ok) throw new Error("Serveri viga.");
      const data = await res.json();
      setSubmissions(data.submissions ?? []);
      setAuthenticated(true);
    } catch {
      setError("Ühenduse viga. Proovi uuesti.");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleString("et-EE", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;700;900&family=Barlow:wght@300;400;500&display=swap"
        rel="stylesheet"
      />
      <style>{`
        *, *::before, *::after { box-sizing: border-box; }
        body { margin: 0; background: #0a0a0a; }
        .paringud-table { width: 100%; border-collapse: collapse; }
        .paringud-table th {
          background: #1c1c1c;
          color: #888;
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 700;
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 12px 16px;
          text-align: left;
          border-bottom: 2px solid #2a2a2a;
        }
        .paringud-table td {
          padding: 13px 16px;
          border-bottom: 1px solid #1e1e1e;
          font-size: 14px;
          color: #c8bfb5;
          font-family: 'Barlow', sans-serif;
          font-weight: 300;
          vertical-align: top;
        }
        .paringud-table tr:hover td { background: #141414; }
        .paringud-table tr.expanded-row td { background: #141414; }
        .msg-preview { cursor: pointer; color: #8a8a8a; font-style: italic; }
        .msg-full { white-space: pre-wrap; line-height: 1.6; }
        .service-tag {
          display: inline-block;
          background: #2a2a2a;
          color: #d4601a;
          border-radius: 2px;
          padding: 1px 8px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          font-family: 'Barlow Condensed', sans-serif;
        }
        a.link-orange { color: #d4601a; text-decoration: none; }
        a.link-orange:hover { text-decoration: underline; }
        a.link-dim { color: #888; text-decoration: none; }
        a.link-dim:hover { text-decoration: underline; }
      `}</style>

      <div style={{ minHeight: "100vh", background: "#0a0a0a", color: "#e8e0d5" }}>
        <header style={{
          background: "#111",
          borderBottom: "2px solid #d4601a",
          padding: "18px 40px",
          display: "flex",
          alignItems: "center",
          gap: "20px",
        }}>
          <a href="/" style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 900,
            fontSize: "22px",
            color: "#d4601a",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            textDecoration: "none",
          }}>HIMM OÜ</a>
          <span style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 700,
            fontSize: "13px",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#555",
          }}>/ Päringud</span>
        </header>

        {!authenticated ? (
          <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "70vh",
          }}>
            <form
              onSubmit={login}
              style={{
                background: "#1c1c1c",
                border: "1px solid #2a2a2a",
                borderRadius: "4px",
                padding: "48px 40px",
                width: "100%",
                maxWidth: "360px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              <h1 style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 900,
                fontSize: "24px",
                letterSpacing: "0.06em",
                color: "#e8e0d5",
                margin: "0 0 8px",
              }}>Admin sisselogimine</h1>
              <input
                type="password"
                placeholder="Parool"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
                style={{
                  background: "#111",
                  border: "1px solid #333",
                  borderRadius: "2px",
                  color: "#e8e0d5",
                  padding: "12px 14px",
                  fontSize: "15px",
                  fontFamily: "'Barlow', sans-serif",
                  fontWeight: 300,
                  outline: "none",
                  width: "100%",
                }}
              />
              {error && (
                <p style={{ color: "#e55", fontSize: "13px", textAlign: "center", margin: 0 }}>
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={loading}
                style={{
                  background: "#d4601a",
                  color: "#fff",
                  border: "none",
                  borderRadius: "2px",
                  padding: "13px",
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 700,
                  fontSize: "15px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  cursor: loading ? "not-allowed" : "pointer",
                  width: "100%",
                }}
              >
                {loading ? "Laadin…" : "Logi sisse"}
              </button>
            </form>
          </div>
        ) : (
          <div style={{ padding: "40px", maxWidth: "1300px", margin: "0 auto" }}>
            <h2 style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 900,
              fontSize: "28px",
              letterSpacing: "0.04em",
              color: "#e8e0d5",
              margin: "0 0 6px",
            }}>Kõik päringud</h2>
            <p style={{ color: "#666", fontSize: "14px", margin: "0 0 28px" }}>
              {submissions.length} päringut kokku
            </p>

            {submissions.length === 0 ? (
              <p style={{ textAlign: "center", color: "#555", padding: "80px 0", fontSize: "15px" }}>
                Ühtegi päringut ei ole veel.
              </p>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table className="paringud-table">
                  <thead>
                    <tr>
                      <th>Kuupäev</th>
                      <th>Nimi</th>
                      <th>Telefon</th>
                      <th>E-post</th>
                      <th>Teenus</th>
                      <th>Sõnum</th>
                    </tr>
                  </thead>
                  <tbody>
                    {submissions.map((s) => (
                      <tr key={s.id} className={expanded === s.id ? "expanded-row" : ""}>
                        <td style={{ whiteSpace: "nowrap", color: "#666", fontSize: "13px" }}>
                          {formatDate(s.createdAt)}
                        </td>
                        <td style={{ fontWeight: 400, color: "#e8e0d5" }}>{s.name}</td>
                        <td>
                          {s.phone ? (
                            <a href={`tel:${s.phone}`} className="link-dim">{s.phone}</a>
                          ) : (
                            <span style={{ color: "#444" }}>—</span>
                          )}
                        </td>
                        <td>
                          <a href={`mailto:${s.email}`} className="link-orange">{s.email}</a>
                        </td>
                        <td>
                          {s.service ? (
                            <span className="service-tag">{s.service}</span>
                          ) : (
                            <span style={{ color: "#444" }}>—</span>
                          )}
                        </td>
                        <td style={{ maxWidth: "340px" }}>
                          {expanded === s.id ? (
                            <span
                              className="msg-full"
                              onClick={() => setExpanded(null)}
                              style={{ cursor: "pointer" }}
                            >
                              {s.message}
                              <span style={{ color: "#555", marginLeft: "8px", fontSize: "12px" }}>
                                ▲ peida
                              </span>
                            </span>
                          ) : (
                            <span
                              className="msg-preview"
                              onClick={() => setExpanded(s.id)}
                              title="Kliki täisteksti nägemiseks"
                            >
                              {s.message.length > 80
                                ? s.message.slice(0, 80) + "… ▼"
                                : s.message}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
