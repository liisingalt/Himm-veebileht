import { useEffect, useRef, useState } from "react";

export default function HimmSite() {
  const [navShadow, setNavShadow] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setNavShadow(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const revealEls = document.querySelectorAll(".reveal");
    const whyItems = document.querySelectorAll(".why-item");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    const whyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = document.querySelectorAll(".why-item");
            const idx = Array.from(items).indexOf(entry.target as Element);
            setTimeout(() => {
              entry.target.classList.add("visible");
            }, idx * 120);
            whyObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => observer.observe(el));
    whyItems.forEach((el) => whyObserver.observe(el));

    return () => {
      observer.disconnect();
      whyObserver.disconnect();
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitError("Palun täida vähemalt nimi, e-post ja kirjeldus.");
      return;
    }
    setSubmitting(true);
    setSubmitError("");
    try {
      const base = import.meta.env.BASE_URL.replace(/\/$/, "");
      const res = await fetch(`${base}/api/submissions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setSubmitError(data.error ?? "Saatmine ebaõnnestus. Proovi uuesti.");
        return;
      }
      setSubmitted(true);
    } catch {
      setSubmitError("Ühenduse viga. Proovi uuesti.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@300;400;600;700;900&family=Barlow:wght@300;400;500&display=swap"
        rel="stylesheet"
      />

      {/* NAV */}
      <nav
        className="site-nav"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "1.2rem 4rem",
          background: "rgba(10,10,10,0.92)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid #333333",
          boxShadow: navShadow ? "0 4px 30px rgba(0,0,0,0.5)" : "none",
          transition: "box-shadow 0.3s",
        }}
      >
        <a
          href="#hero"
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 900,
            fontSize: "1.5rem",
            letterSpacing: "0.12em",
            color: "#f0ede8",
            textDecoration: "none",
          }}
        >
          HIMM<span style={{ color: "#d4601a" }}>.</span>OÜ
        </a>
        <ul
          className="nav-links"
          style={{
            listStyle: "none",
            display: "flex",
            gap: "2.5rem",
            alignItems: "center",
          }}
        >
          {[
            { href: "#about", label: "Meist" },
            { href: "#services", label: "Teenused" },
            { href: "#why", label: "Miks meie" },
            { href: "#process", label: "Kuidas see käib" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 400,
                  fontSize: "0.85rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "#a0a0a0",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "#d4601a")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = "#a0a0a0")
                }
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 600,
                fontSize: "0.85rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#f0ede8",
                textDecoration: "none",
                border: "1px solid #d4601a",
                padding: "0.5rem 1.4rem",
                transition: "background 0.2s, color 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.background = "#d4601a";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.background = "transparent";
              }}
            >
              Saada päring
            </a>
          </li>
        </ul>
      </nav>

      {/* HERO */}
      <section
        id="hero"
        className="section-hero"
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "0 4rem 7rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 60% 50% at 80% 40%, rgba(212,96,26,0.12) 0%, transparent 70%), linear-gradient(160deg, #0a0a0a 0%, #141414 50%, #0a0a0a 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(#333333 1px, transparent 1px), linear-gradient(90deg, #333333 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            opacity: 0.18,
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 30%, black 70%, transparent 100%)",
          }}
        />
        <div
          className="animate-fade-up"
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: "0.78rem",
            fontWeight: 400,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "#d4601a",
            marginBottom: "1.5rem",
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <span
            style={{
              display: "block",
              width: 40,
              height: 1,
              background: "#d4601a",
            }}
          />
          Metallitööd Saaremaal
        </div>
        <h1
          className="animate-fade-up-1"
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 900,
            fontSize: "clamp(4rem, 10vw, 9rem)",
            lineHeight: 0.9,
            letterSpacing: "-0.01em",
            textTransform: "uppercase",
            color: "#f0ede8",
            position: "relative",
          }}
        >
          Sinu idee
          <br />
          <em style={{ fontStyle: "normal", color: "#d4601a" }}>saab</em>
          <br />
          tehtud.
        </h1>
        <p
          className="animate-fade-up-2"
          style={{
            maxWidth: 520,
            marginTop: "2rem",
            fontSize: "1.05rem",
            color: "#a0a0a0",
            fontWeight: 300,
            position: "relative",
          }}
        >
          Freesimine, treimine, CNC-töötlus ja keevitamine — täpselt nii, nagu
          Sa vajad, ilma et peaksid ise hakkama saama.
        </p>
        <div
          className="animate-fade-up-3"
          style={{
            marginTop: "2.5rem",
            display: "flex",
            gap: "1.2rem",
            alignItems: "center",
            position: "relative",
          }}
        >
          <a
            href="#contact"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 700,
              fontSize: "0.9rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              background: "#d4601a",
              color: "#f0ede8",
              border: "none",
              padding: "1rem 2.4rem",
              cursor: "pointer",
              textDecoration: "none",
              display: "inline-block",
              transition: "background 0.2s, transform 0.15s",
            }}
            onMouseEnter={(e) => {
              const el = e.target as HTMLElement;
              el.style.background = "#b84e10";
              el.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              const el = e.target as HTMLElement;
              el.style.background = "#d4601a";
              el.style.transform = "translateY(0)";
            }}
          >
            Saada päring →
          </a>
          <a
            href="#services"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 400,
              fontSize: "0.85rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#a0a0a0",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.color = "#f0ede8")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.color = "#a0a0a0")
            }
          >
            Vaata teenuseid ↓
          </a>
        </div>
        <div
          className="animate-fade-up-4"
          style={{
            position: "absolute",
            bottom: "2.5rem",
            right: "4rem",
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: "0.72rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#666666",
            writingMode: "vertical-rl",
            display: "flex",
            alignItems: "center",
            gap: "0.8rem",
          }}
        >
          Keri alla
          <span
            style={{
              display: "block",
              width: 1,
              height: 50,
              background: "#666666",
            }}
          />
        </div>
      </section>

      {/* NUMBERS BAR */}
      <div
        className="numbers-bar"
        style={{
          background: "#1c1c1c",
          borderTop: "1px solid #333333",
          borderBottom: "1px solid #333333",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
        }}
      >
        {[
          {
            val: (
              <>
                CNC<span style={{ color: "#d4601a" }}>+</span>
              </>
            ),
            label: "Arvjuhitav täppisfreesimine",
          },
          { val: "4", label: "Põhiteenust ühes kohas" },
          {
            val: (
              <>
                Saare<span style={{ color: "#d4601a" }}>maa</span>
              </>
            ),
            label: "Mullutu küla, kiire vastus",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="numbers-bar-item"
            style={{
              padding: "2.5rem 4rem",
              borderRight: i < 2 ? "1px solid #333333" : "none",
            }}
          >
            <div
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 900,
                fontSize: "3.5rem",
                lineHeight: 1,
                color: "#f0ede8",
              }}
            >
              {item.val}
            </div>
            <div
              style={{
                fontSize: "0.82rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#666666",
                marginTop: "0.3rem",
              }}
            >
              {item.label}
            </div>
          </div>
        ))}
      </div>

      {/* ABOUT */}
      <section
        id="about"
        className="section-about"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "6rem",
          alignItems: "center",
          padding: "7rem 4rem",
        }}
      >
        <div className="reveal">
          <SectionTag>Meist</SectionTag>
          <h2
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              lineHeight: 0.95,
              textTransform: "uppercase",
              color: "#f0ede8",
              marginBottom: "1.5rem",
            }}
          >
            Metallitöö,
            <br />
            mis vastab
          </h2>
          <p
            style={{
              color: "#a0a0a0",
              marginBottom: "1.2rem",
              fontSize: "1rem",
            }}
          >
            Sul on idee, joonis või probleem, mis vajab metallist lahendust.
            Meie teeme selle teoks — täpselt, õigeaegselt ja ilma tarbetu
            tülinata.
          </p>
          <p
            style={{
              color: "#a0a0a0",
              marginBottom: "1.2rem",
              fontSize: "1rem",
            }}
          >
            HIMM OÜ on Saaremaal tegutsev metallitöötlusettevõte. Töötame
            väikeettevõtete ja tootmisettevõtetega, kes vajavad usaldusväärset
            partnerit. Olgu ülesanne üksik detail või korduvtellimus — suhtlus
            on otsene ja töö saab tehtud.
          </p>
          <p style={{ color: "#a0a0a0", fontSize: "1rem" }}>
            Hannes Ingalt juhib tootmist ise, nii et Sa räägid alati inimesega,
            kes töö ka päriselt ära teeb.
          </p>
        </div>
        <div className="reveal">
          <div
            style={{
              background: "#1c1c1c",
              border: "1px solid #333333",
              padding: "3rem",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -1,
                left: -1,
                width: 60,
                height: 3,
                background: "#d4601a",
              }}
            />
            <p
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "1.5rem",
                fontWeight: 300,
                lineHeight: 1.4,
                color: "#f0ede8",
              }}
            >
              Me ei müü metalliteenuseid — me aitame{" "}
              <strong style={{ fontWeight: 700, color: "#d4601a" }}>
                Sinu plaanidel
              </strong>{" "}
              teoks saada.
            </p>
            <div
              style={{
                marginTop: "2rem",
                fontSize: "0.82rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#666666",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <span style={{ color: "#d4601a", fontSize: "0.7rem" }}>◉</span>
              Mullutu küla, Saaremaa
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="section-services"
        style={{ background: "#111111", padding: "7rem 4rem" }}
      >
        <div
          className="services-header-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "4rem",
            marginBottom: "4rem",
            alignItems: "end",
          }}
        >
          <div>
            <SectionTag>Teenused</SectionTag>
            <h2
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 900,
                fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                lineHeight: 0.95,
                textTransform: "uppercase",
                color: "#f0ede8",
              }}
            >
              Mida
              <br />
              me teeme
            </h2>
          </div>
          <p
            style={{
              color: "#a0a0a0",
              fontSize: "1rem",
              alignSelf: "end",
              paddingBottom: "0.2rem",
            }}
          >
            Kõik metallitöötluse põhivajadused on kaetud ühe
            koostööpartneriga. Sa ei pea otsima mitut erinevat tegijat.
          </p>
        </div>
        <div
          className="reveal services-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "1px",
            background: "#333333",
          }}
        >
          {[
            {
              num: "01",
              name: "CNC freesimine",
              desc: "Täpne arvjuhitav freesimine keerukamate detailide ja väikeste seeriate jaoks. Sobib siis, kui mõõdud peavad olema täpsed ja korratavad ilma käsitsi seadistamiseta.",
            },
            {
              num: "02",
              name: "Freesimine",
              desc: "Klassikaline freesimine erinevate metalliosade valmistamiseks ja töötlemiseks. Sobib laiemale materjalivalikule ja mitmesugustele toorikutele.",
            },
            {
              num: "03",
              name: "Treimine",
              desc: "Pöördsümmeetriliste detailide valmistamine — võllid, hülsid, koonused ja muu selleline. Täpsed mõõdud ja puhas pind.",
            },
            {
              num: "04",
              name: "Keevitamine",
              desc: "Metallkonstruktsioonide ja detailide ühendamine. Töötame erinevate materjalide ja konstruktsioonidega, olgu tegemist üksiku tööga või seeriaga.",
            },
          ].map((s) => (
            <div
              key={s.num}
              className="service-card"
              style={{
                background: "#1c1c1c",
                padding: "3rem",
                position: "relative",
                overflow: "hidden",
                transition: "background 0.3s",
                cursor: "default",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.background = "#222222")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.background = "#1c1c1c")
              }
            >
              <div
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: "0.72rem",
                  letterSpacing: "0.2em",
                  color: "#d4601a",
                  marginBottom: "1.5rem",
                }}
              >
                {s.num}
              </div>
              <div
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 700,
                  fontSize: "1.8rem",
                  textTransform: "uppercase",
                  color: "#f0ede8",
                  marginBottom: "0.8rem",
                  letterSpacing: "0.02em",
                }}
              >
                {s.name}
              </div>
              <p style={{ fontSize: "0.9rem", color: "#a0a0a0", lineHeight: 1.65 }}>
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CALCULATOR */}
      <section
        id="kalkulaator"
        className="section-calculator"
        style={{ background: "#0a0a0a", padding: "7rem 4rem" }}
      >
        <div className="reveal">
          <SectionTag>Hinnakalkulaator</SectionTag>
          <h2
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              lineHeight: 0.95,
              textTransform: "uppercase",
              color: "#f0ede8",
              marginBottom: "1rem",
            }}
          >
            Arvuta
            <br />
            orienteeruv hind
          </h2>
          <p
            style={{
              color: "#a0a0a0",
              fontSize: "1rem",
              marginBottom: "2.5rem",
              maxWidth: 560,
            }}
          >
            Kasuta kalkulaatorit ligikaudse hinna saamiseks. Täpse pakkumise
            saad pärast päringu saatmist.
          </p>
          <div
            style={{
              background: "#1c1c1c",
              border: "1px solid #333333",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 3,
                background: "#d4601a",
              }}
            />
            <iframe
              src="https://himm-calc.replit.app"
              title="HIMM OÜ Hinnakalkulaator"
              style={{
                width: "100%",
                height: 760,
                border: "none",
                display: "block",
              }}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* WHY */}
      <section
        id="why"
        className="section-why"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.4fr",
          gap: "6rem",
          alignItems: "start",
          padding: "7rem 4rem",
        }}
      >
        <div className="reveal">
          <SectionTag>Miks meie</SectionTag>
          <h2
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              lineHeight: 0.95,
              textTransform: "uppercase",
              color: "#f0ede8",
            }}
          >
            Miks
            <br />
            ettevõtted
            <br />
            tagasi tulevad
          </h2>
        </div>
        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column" }}>
          {[
            {
              icon: "✦",
              title: "Täpsus, mis ei vaja ülevaatamist",
              desc: "Toome valmis detaili, mis sobib esimest korda. Töö tehakse õige mõõdu järgi, mitte umbkaudu.",
            },
            {
              icon: "◈",
              title: "Paindlikkus väikeste tellimustega",
              desc: "Sa ei pea tellima suurt seeriat. Võtame vastu ka üksikud tööd ja lühiseeriad.",
            },
            {
              icon: "◎",
              title: "Selge suhtlus",
              desc: "Ütleme ausalt, kui midagi ei sobi, ja leiame koos parema lahenduse. Ei mingit ringiräägimist.",
            },
            {
              icon: "◉",
              title: "Kohalik tegija, kelle kätte saab",
              desc: "Saaremaa ettevõte, kes vastab kiiresti ja kellega saab alati otse rääkida — mitte läbi vahendajate.",
            },
          ].map((item, i) => (
            <li
              key={i}
              className="why-item"
              style={{
                padding: "2rem 0",
                borderBottom: "1px solid #333333",
                borderTop: i === 0 ? "1px solid #333333" : "none",
                display: "grid",
                gridTemplateColumns: "auto 1fr",
                gap: "1.5rem",
                alignItems: "start",
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  background: "#1c1c1c",
                  border: "1px solid #333333",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  fontSize: "1rem",
                  color: "#d4601a",
                }}
              >
                {item.icon}
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    color: "#f0ede8",
                    marginBottom: "0.3rem",
                  }}
                >
                  {item.title}
                </div>
                <p style={{ fontSize: "0.9rem", color: "#a0a0a0" }}>{item.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* PROCESS */}
      <section
        id="process"
        className="section-process"
        style={{
          background: "#111111",
          padding: "7rem 4rem",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: "0.75rem",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "#d4601a",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "1rem",
          }}
        >
          Kuidas see käib
        </div>
        <h2
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 900,
            fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
            lineHeight: 0.95,
            textTransform: "uppercase",
            color: "#f0ede8",
            marginBottom: "1.5rem",
          }}
        >
          Neli sammu
          <br />
          ideest detailini
        </h2>
        <div
          className="reveal process-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 0,
            marginTop: "4rem",
            position: "relative",
          }}
        >
          <div
            className="process-line"
            style={{
              position: "absolute",
              top: "2rem",
              left: "calc(12.5% + 1.5rem)",
              right: "calc(12.5% + 1.5rem)",
              height: 1,
              background: "#333333",
            }}
          />
          {[
            {
              n: "01",
              title: "Saada päring",
              desc: "Kirjelda vajadust — joonis, mõõdud, materjal või lihtsalt idee. Täpsust pole vaja, sellega aitame.",
            },
            {
              n: "02",
              title: "Arutame läbi",
              desc: "Vaatame koos üle, mis on teostatav, mis materjal sobib ja kui palju see maksab.",
            },
            {
              n: "03",
              title: "Teeme ära",
              desc: "Töö läheb tootmisse. Teavitame, kui valmis, ja lepime kokku üleandmise.",
            },
            {
              n: "04",
              title: "Saad kätte",
              desc: "Detail on täpselt nii, nagu kokku leppisime. Kui midagi vajab muutmist — ütleme kohe.",
            },
          ].map((step) => (
            <div
              key={step.n}
              style={{
                padding: "0 2rem",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: "4rem",
                  height: "4rem",
                  border: "1px solid #d4601a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "1.5rem",
                  background: "#0a0a0a",
                  position: "relative",
                  zIndex: 1,
                }}
              >
                <span
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    color: "#d4601a",
                  }}
                >
                  {step.n}
                </span>
              </div>
              <div
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 700,
                  fontSize: "1rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "#f0ede8",
                  marginBottom: "0.6rem",
                }}
              >
                {step.title}
              </div>
              <p style={{ fontSize: "0.85rem", color: "#666666", lineHeight: 1.6 }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="section-contact"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.2fr",
          gap: "6rem",
          alignItems: "start",
          padding: "7rem 4rem",
        }}
      >
        <div className="reveal">
          <SectionTag>Kontakt</SectionTag>
          <h2
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              lineHeight: 0.95,
              textTransform: "uppercase",
              color: "#f0ede8",
              marginBottom: "1.5rem",
            }}
          >
            Võta
            <br />
            ühendust
          </h2>
          <p style={{ color: "#a0a0a0", fontSize: "1rem", marginBottom: "2.5rem" }}>
            Kirjelda oma vajadust — joonis, mõõdud või lihtsalt idee. Vastame
            esimesel võimalusel ja lepime kokku edasise.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {[
              { icon: "✉", href: "mailto:hannes.tta@gmail.com", label: "hannes.tta@gmail.com" },
              { icon: "✆", href: "tel:+37258982755", label: "5898 2755" },
            ].map((c) => (
              <div
                key={c.href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  fontSize: "0.95rem",
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    background: "#1c1c1c",
                    border: "1px solid #333333",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.85rem",
                    flexShrink: 0,
                    color: "#d4601a",
                  }}
                >
                  {c.icon}
                </div>
                <a
                  href={c.href}
                  style={{
                    color: "#f0ede8",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    ((e.target as HTMLElement).style.color = "#d4601a")
                  }
                  onMouseLeave={(e) =>
                    ((e.target as HTMLElement).style.color = "#f0ede8")
                  }
                >
                  {c.label}
                </a>
              </div>
            ))}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                fontSize: "0.95rem",
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  background: "#1c1c1c",
                  border: "1px solid #333333",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.85rem",
                  flexShrink: 0,
                  color: "#d4601a",
                }}
              >
                ◉
              </div>
              <span style={{ color: "#f0ede8" }}>Mullutu küla, Saaremaa</span>
            </div>
          </div>
        </div>

        <div
          className="reveal"
          style={{
            background: "#1c1c1c",
            border: "1px solid #333333",
            padding: "3rem",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -1,
              left: -1,
              width: 60,
              height: 3,
              background: "#d4601a",
            }}
          />
          <div
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 700,
              fontSize: "1.3rem",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              color: "#f0ede8",
              marginBottom: "2rem",
            }}
          >
            Saada päring
          </div>
          <form onSubmit={handleSubmit}>
            <div
              className="form-two-col"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1rem",
              }}
            >
              <FormGroup label="Sinu nimi">
                <input
                  type="text"
                  placeholder="Nimi"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  style={inputStyle}
                  onFocus={(e) =>
                    ((e.target as HTMLElement).style.borderColor = "#d4601a")
                  }
                  onBlur={(e) =>
                    ((e.target as HTMLElement).style.borderColor = "#333333")
                  }
                />
              </FormGroup>
              <FormGroup label="Telefon">
                <input
                  type="tel"
                  placeholder="+372 ..."
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  style={inputStyle}
                  onFocus={(e) =>
                    ((e.target as HTMLElement).style.borderColor = "#d4601a")
                  }
                  onBlur={(e) =>
                    ((e.target as HTMLElement).style.borderColor = "#333333")
                  }
                />
              </FormGroup>
            </div>
            <FormGroup label="E-post">
              <input
                type="email"
                placeholder="sinu@email.ee"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                style={inputStyle}
                onFocus={(e) =>
                  ((e.target as HTMLElement).style.borderColor = "#d4601a")
                }
                onBlur={(e) =>
                  ((e.target as HTMLElement).style.borderColor = "#333333")
                }
              />
            </FormGroup>
            <FormGroup label="Teenus">
              <select
                value={formData.service}
                onChange={(e) =>
                  setFormData({ ...formData, service: e.target.value })
                }
                style={{ ...inputStyle, WebkitAppearance: "none" as const }}
                onFocus={(e) =>
                  ((e.target as HTMLElement).style.borderColor = "#d4601a")
                }
                onBlur={(e) =>
                  ((e.target as HTMLElement).style.borderColor = "#333333")
                }
              >
                <option value="" disabled>
                  Vali teenus
                </option>
                <option>CNC freesimine</option>
                <option>Freesimine</option>
                <option>Treimine</option>
                <option>Keevitamine</option>
                <option>Mitu teenust / pole kindel</option>
              </select>
            </FormGroup>
            <FormGroup label="Kirjelda vajadust">
              <textarea
                placeholder="Joonis, mõõdud, materjal, kogus — lisa kõik, mis aitab meil Sinu tööst aru saada..."
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                style={{
                  ...inputStyle,
                  resize: "vertical",
                  minHeight: 110,
                }}
                onFocus={(e) =>
                  ((e.target as HTMLElement).style.borderColor = "#d4601a")
                }
                onBlur={(e) =>
                  ((e.target as HTMLElement).style.borderColor = "#333333")
                }
              />
            </FormGroup>
            {submitError && (
              <p style={{ color: "#e55", fontSize: "0.85rem", marginBottom: "0.5rem" }}>
                {submitError}
              </p>
            )}
            <button
              type="submit"
              disabled={submitting}
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 700,
                fontSize: "0.9rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                background: submitting ? "#8a3f10" : "#d4601a",
                color: "#f0ede8",
                border: "none",
                padding: "1rem 2.4rem",
                cursor: submitting ? "not-allowed" : "pointer",
                width: "100%",
                marginTop: "0.5rem",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => {
                if (!submitting) (e.target as HTMLElement).style.background = "#b84e10";
              }}
              onMouseLeave={(e) => {
                if (!submitting) (e.target as HTMLElement).style.background = "#d4601a";
              }}
            >
              {submitting ? "Saadan…" : "Saada päring →"}
            </button>
            <p
              style={{
                marginTop: "1rem",
                fontSize: "0.78rem",
                color: "#666666",
              }}
            >
              Vastame ühe tööpäeva jooksul.
            </p>
            {submitted && (
              <div
                style={{
                  marginTop: "1rem",
                  background: "rgba(212,96,26,0.1)",
                  border: "1px solid #d4601a",
                  padding: "1rem 1.2rem",
                  fontSize: "0.9rem",
                  color: "#d4601a",
                  fontFamily: "'Barlow Condensed', sans-serif",
                  letterSpacing: "0.05em",
                }}
              >
                ✓ Päring saadetud — vastame esimesel võimalusel.
              </div>
            )}
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className="site-footer"
        style={{
          background: "#1c1c1c",
          borderTop: "1px solid #333333",
          padding: "2rem 4rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 900,
            fontSize: "1.1rem",
            letterSpacing: "0.12em",
            color: "#f0ede8",
          }}
        >
          HIMM<span style={{ color: "#d4601a" }}>.</span>OÜ
        </div>
        <div
          style={{
            fontSize: "0.8rem",
            color: "#666666",
            textAlign: "center",
          }}
        >
          Mullutu küla, Saaremaa &nbsp;·&nbsp; hannes.tta@gmail.com &nbsp;·&nbsp;
          5898 2755
        </div>
        <div style={{ fontSize: "0.78rem", color: "#666666" }}>
          © 2025 HIMM OÜ
        </div>
      </footer>
    </>
  );
}

function SectionTag({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        fontFamily: "'Barlow Condensed', sans-serif",
        fontSize: "0.75rem",
        letterSpacing: "0.25em",
        textTransform: "uppercase",
        color: "#d4601a",
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        marginBottom: "1rem",
      }}
    >
      <span
        style={{ display: "block", width: 30, height: 1, background: "#d4601a" }}
      />
      {children}
    </div>
  );
}

function FormGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "0.4rem",
        marginBottom: "1rem",
      }}
    >
      <label
        style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: "0.75rem",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: "#666666",
        }}
      >
        {label}
      </label>
      {children}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  background: "#2a2a2a",
  border: "1px solid #333333",
  color: "#f0ede8",
  fontFamily: "'Barlow', sans-serif",
  fontSize: "0.95rem",
  padding: "0.8rem 1rem",
  outline: "none",
  width: "100%",
  transition: "border-color 0.2s",
};
