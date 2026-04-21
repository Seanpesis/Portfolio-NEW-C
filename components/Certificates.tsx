"use client";
import FadeIn from "./FadeIn";
import { certificates } from "@/data/certificates";

export default function Certificates() {
  return (
    <section
      id="certificates"
      style={{ background: "#F8F8F8", padding: "120px 0" }}
    >
      <div className="container-max">
        <FadeIn direction="up">
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div className="label-tag" style={{ marginBottom: 12 }}>• Credentials</div>
            <h2
              style={{
                fontSize: "clamp(36px, 5vw, 48px)",
                fontWeight: 700,
                color: "#222222",
                letterSpacing: "-1.5px",
              }}
            >
              Education &amp; Certifications
            </h2>
          </div>
        </FadeIn>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 20,
          }}
          className="certs-grid"
        >
          {certificates.map((cert, i) => (
            <FadeIn key={cert.id} direction="up" delay={i * 80}>
              <div
                style={{
                  background: "#ffffff",
                  border: "1px solid #F0F0F0",
                  borderRadius: 16,
                  overflow: "hidden",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
                className="card-hover"
              >
                {/* Coloured top strip */}
                <div
                  style={{
                    background: cert.color,
                    height: 6,
                    flexShrink: 0,
                  }}
                />

                <div style={{ padding: "24px 24px 28px", flex: 1, display: "flex", flexDirection: "column" }}>
                  {/* Icon + grade */}
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
                    <span
                      style={{
                        fontSize: 36,
                        lineHeight: 1,
                      }}
                    >
                      {cert.icon}
                    </span>
                    {cert.grade && (
                      <div
                        style={{
                          background: cert.color + "20",
                          color: cert.color === "#f7df1e" ? "#b8a800" : cert.color,
                          fontSize: 12,
                          fontWeight: 700,
                          padding: "4px 10px",
                          borderRadius: 20,
                          letterSpacing: "0.04em",
                        }}
                      >
                        Grade: {cert.grade}
                      </div>
                    )}
                  </div>

                  {/* Title + issuer + date */}
                  <div style={{ marginBottom: 12 }}>
                    <h3
                      style={{
                        fontSize: 16,
                        fontWeight: 700,
                        color: "#222222",
                        lineHeight: 1.3,
                        marginBottom: 6,
                        letterSpacing: "-0.3px",
                      }}
                    >
                      {cert.title}
                    </h3>
                    <div style={{ fontSize: 13, color: "#7B7B7B" }}>{cert.issuer}</div>
                    <div
                      style={{
                        fontSize: 11,
                        color: "#7B7B7B",
                        fontWeight: 500,
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        marginTop: 4,
                      }}
                    >
                      {cert.date}
                    </div>
                  </div>

                  {/* Description */}
                  <p
                    style={{
                      fontSize: 13,
                      color: "#7B7B7B",
                      lineHeight: 1.65,
                      marginBottom: 16,
                      flex: 1,
                    }}
                  >
                    {cert.description}
                  </p>

                  {/* Skill tags */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: cert.pdfUrl ? 20 : 0 }}>
                    {cert.skills.map((s) => (
                      <span key={s} className="tag-pill">{s}</span>
                    ))}
                  </div>

                  {/* PDF download button */}
                  {cert.pdfUrl && (
                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        fontSize: 13,
                        fontWeight: 600,
                        color: "#222222",
                        background: "#F8F8F8",
                        border: "1px solid #E0E0E0",
                        borderRadius: 8,
                        padding: "9px 16px",
                        textDecoration: "none",
                        transition: "background 0.2s, border-color 0.2s",
                        marginTop: "auto",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "#222222";
                        e.currentTarget.style.color = "#ffffff";
                        e.currentTarget.style.borderColor = "#222222";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "#F8F8F8";
                        e.currentTarget.style.color = "#222222";
                        e.currentTarget.style.borderColor = "#E0E0E0";
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                        <polyline points="7 10 12 15 17 10"/>
                        <line x1="12" y1="15" x2="12" y2="3"/>
                      </svg>
                      View Certificate
                    </a>
                  )}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .certs-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 600px)  { .certs-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
