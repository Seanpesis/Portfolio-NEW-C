"use client";
import { useState } from "react";
import { certificates } from "@/data/certificates";

export default function Experience() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section id="experience" style={{ background: "#ffffff", padding: "120px 0" }}>
      <div
        className="container-max"
        style={{
          display: "grid",
          gridTemplateColumns: "40% 60%",
          gap: 80,
          alignItems: "start",
        }}
      >
        {/* ── LEFT ── */}
        <div>
          <div className="label-tag" style={{ marginBottom: 12 }}>• Experience</div>
          <h2
            style={{
              fontSize: 48,
              fontWeight: 700,
              color: "#222222",
              letterSpacing: "-1.5px",
              lineHeight: 1.1,
              marginBottom: 24,
            }}
          >
            Explore My
            <br />
            Engineering Journey
          </h2>
          <p style={{ fontSize: 15, color: "#7B7B7B", lineHeight: 1.8, marginBottom: 32 }}>
            Over the past 4+ years, I&apos;ve had the opportunity to work on a wide range of
            engineering projects, collaborating with diverse technologies to bring creative
            solutions to life.
          </p>
          <a
            href="mailto:sean.pesis1@gmail.com"
            style={{
              fontSize: 15,
              fontWeight: 500,
              color: "#222222",
              textDecoration: "underline",
              textUnderlineOffset: 4,
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#7B7B7B")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#222222")}
          >
            Get In Touch →
          </a>
        </div>

        {/* ── RIGHT: minimal accordion ── */}
        <div>
          {certificates.map((cert, i) => (
            <div
              key={cert.id}
              style={{
                borderTop: "1px solid #E0E0E0",
                borderBottom: i === certificates.length - 1 ? "1px solid #E0E0E0" : "none",
              }}
            >
              <button
                onClick={() => setExpanded(expanded === i ? null : i)}
                style={{
                  width: "100%",
                  background: "none",
                  border: "none",
                  padding: "22px 0",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 16,
                  textAlign: "left",
                }}
              >
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#222222" }}>
                    {cert.title}
                  </div>
                  <div style={{ fontSize: 13, color: "#7B7B7B", marginTop: 3 }}>
                    {cert.issuer}
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 14, flexShrink: 0 }}>
                  <span style={{ fontSize: 12, color: "#7B7B7B" }}>{cert.date}</span>
                  {cert.grade && (
                    <span style={{ fontSize: 12, color: "#7B7B7B" }}>· {cert.grade}</span>
                  )}
                  <span
                    style={{
                      fontSize: 18,
                      color: "#222222",
                      transition: "transform 0.3s ease",
                      transform: expanded === i ? "rotate(45deg)" : "none",
                      display: "inline-block",
                      lineHeight: 1,
                    }}
                  >
                    +
                  </span>
                </div>
              </button>

              {expanded === i && (
                <div style={{ paddingBottom: 22 }}>
                  <p style={{ fontSize: 13, color: "#7B7B7B", lineHeight: 1.7, marginBottom: 14 }}>
                    {cert.description}
                  </p>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: cert.pdfUrl ? 16 : 0 }}>
                    {cert.skills.map((s) => (
                      <span key={s} className="tag-pill">{s}</span>
                    ))}
                  </div>

                  {cert.pdfUrl && (
                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        marginTop: 14,
                        fontSize: 13,
                        fontWeight: 600,
                        color: "#222222",
                        textDecoration: "none",
                        borderBottom: "1px solid #222222",
                        paddingBottom: 1,
                        transition: "color 0.2s, border-color 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = "#7B7B7B";
                        e.currentTarget.style.borderColor = "#7B7B7B";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = "#222222";
                        e.currentTarget.style.borderColor = "#222222";
                      }}
                    >
                      View Certificate ↗
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #experience .container-max {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  );
}
