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

  const styles = {
    page: {
      minHeight: "100vh",
      background: "#0a0a0a",
      color: "#e8e0d5",
      fontFamily: "'Barlow', sans-serif",
      fontWeight: 300,
      padding: "0",
    } as React.CSSProperties,
    header: {
      background: "#111",
      borderBottom: "2px solid #d4601a",
      padding: "20px 40px",
      display: "flex",
      alignItems: "center",
      gap: "20px",
    } as React.CSSProperties,
    logo: {
      fontFamily: "'Barlow Condensed', sans-serif",
      fontWeight: 900,
      fontSize: "22px",
      color: "#d4601a",
      letterSpacing: "0.08em",
      textTransform: "uppercase" as const,
      textDecoration: "none",
    } as React.CSSProperties,
    heading: {
      fontFamily: "'Barlow Condensed', sans-serif",
      fontWeight: 900,
      fontSize: "14px",
      letterSpacing: "0.12em",
      textTransform: "uppercase" as const,
      color: "#888",
      margin: "0",
    } as React.CSSProperties,
    loginWrap: {
      display: "flex",
      flexDirection: "column" as const,
      alignItems: "center",
      justifyContent: "center",
      minHeight: "70vh",
      gap: "24px",
    } as React.CSSProperties,
    loginBox: {
      background: "#1c1c1c",
      border: "1px solid #2a2a2a",
      borderRadius: "4px",
      padding: "48px 40px",
      width: "100%",
      maxWidth: "360px",
      display: "flex",
      flexDirection: "column" as const,
      gap: "16px",
    } as React.CSSProperties,
    loginTitle: {
      fontFamily: "'Barlow Condensed', sans-serif",
      fontWeight: 900,
      fontSize: "24px",
      letterSpacing: "0.06em",
      color: "#e8e0d5",
      margin: "0 0 8px",
    } as React.CSSProperties,
    input: {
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
      boxSizing: "border-box" as const,
    } as React.CSSProperties,
    btn: {
      background: "#d4601a",
      color: "#fff",
      border: "none",
      borderRadius: "2px",
      padding: "13px",
      fontFamily: "'Barlow Condensed', sans-serif",
      fontWeight: 700,
      fontSize: "15px",
      letterSpacing: "0.08em",
      textTransform: "uppercase" as const,
      cursor: "pointer",
      width: "100%",
    } as React.CSSProperties,
    errorMsg: {
      color: "#e55",
      fontSize: "13px",
      textAlign: "center" as const,
    } as React.CSSProperties,
    content: {
      padding: "40px",
      maxWidth: "1100px",
      margin: "0 auto",
    } as React.CSSProperties,
    tableTitle: {
      fontFamily: "'Barlow Condensed', sans-serif",
      fontWeight: 900,
      fontSize: "28px",
      letterSpacing: "0.04em",
      color: "#e8e0d5",
      margin: "0 0 8px",
    } as React.CSSProperties,
    count: {
      color: "#888",
      fontSize: "14px",
      marginBottom: "32px",
    } as React.CSSProperties,
    empty: {
      textAlign: "center" as const,
      color: "#666",
      padding: "80px 0",
      fontSize: "15px",
    } as React.CSSProperties,
    grid: {
      display: "grid",
      gap: "16px",
    } as React.CSSProperties,
    card: {
      background: "#1c1c1c",
      border: "1px solid #2a2a2a",
      borderRadius: "4px",
      padding: "24px 28px",
    } as React.CSSProperties,
    cardTop: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: "14px",
      gap: "12px",
      flexWrap: "wrap" as const,
    } as React.CSSProperties,
    cardName: {
      fontFamily: "'Barlow Condensed', sans-serif",
      fontWeight: 700,
      fontSize: "20px",
      color: "#e8e0d5",
      letterSpacing: "0.04em",
    } as React.CSSProperties,
    cardDate: {
      color: "#666",
      fontSize: "13px",
      whiteSpace: "nowrap" as const,
    } as React.CSSProperties,
    metaRow: {
      display: "flex",
      gap: "24px",
      flexWrap: "wrap" as const,
      marginBottom: "12px",
    } as React.CSSProperties,
    metaItem: {
      fontSize: "14px",
      color: "#aaa",
    } as React.CSSProperties,
    metaLabel: {
      color: "#555",
      marginRight: "4px",
    } as React.CSSProperties,
    service: {
      display: "inline-block",
      background: "#2a2a2a",
      color: "#d4601a",
      borderRadius: "2px",
      padding: "2px 10px",
      fontSize: "12px",
      fontWeight: 600,
      letterSpacing: "0.08em",
      textTransform: "uppercase" as const,
      marginBottom: "12px",
    } as React.CSSProperties,
    message: {
      color: "#c8bfb5",
      fontSize: "14px",
      lineHeight: "1.65",
      borderTop: "1px solid #2a2a2a",
      paddingTop: "12px",
      whiteSpace: "pre-wrap" as const,
    } as React.CSSProperties,
  };

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;700;900&family=Barlow:wght@300;400;500&display=swap"
        rel="stylesheet"
      />
      <div style={styles.page}>
        <header style={styles.header}>
          <a href="/" style={styles.logo}>HIMM OÜ</a>
          <span style={styles.heading}>/ Päringud</span>
        </header>

        {!authenticated ? (
          <div style={styles.loginWrap}>
            <form style={styles.loginBox} onSubmit={login}>
              <h1 style={styles.loginTitle}>Admin sisselogimine</h1>
              <input
                type="password"
                placeholder="Parool"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={styles.input}
                autoFocus
              />
              {error && <p style={styles.errorMsg}>{error}</p>}
              <button type="submit" style={styles.btn} disabled={loading}>
                {loading ? "Laadin…" : "Logi sisse"}
              </button>
            </form>
          </div>
        ) : (
          <div style={styles.content}>
            <h2 style={styles.tableTitle}>Kõik päringud</h2>
            <p style={styles.count}>{submissions.length} päringut kokku</p>
            {submissions.length === 0 ? (
              <p style={styles.empty}>Ühtegi päringut ei ole veel.</p>
            ) : (
              <div style={styles.grid}>
                {submissions.map((s) => (
                  <div key={s.id} style={styles.card}>
                    <div style={styles.cardTop}>
                      <span style={styles.cardName}>{s.name}</span>
                      <span style={styles.cardDate}>{formatDate(s.createdAt)}</span>
                    </div>
                    {s.service && <span style={styles.service}>{s.service}</span>}
                    <div style={styles.metaRow}>
                      <span style={styles.metaItem}>
                        <span style={styles.metaLabel}>E-post:</span>
                        <a href={`mailto:${s.email}`} style={{ color: "#d4601a" }}>{s.email}</a>
                      </span>
                      {s.phone && (
                        <span style={styles.metaItem}>
                          <span style={styles.metaLabel}>Tel:</span>
                          <a href={`tel:${s.phone}`} style={{ color: "#aaa" }}>{s.phone}</a>
                        </span>
                      )}
                    </div>
                    <p style={styles.message}>{s.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
