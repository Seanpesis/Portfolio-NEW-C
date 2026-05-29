"use client";
import { useState } from "react";
import { workExperience } from "@/data/experience";

export default function Experience() {
  const [expanded, setExpanded] = useState<number | null>(0);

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
            5+ years at Herzliya Medical Center — from IT infrastructure to full-stack
            development to shipping AI systems that run in production every day.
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

        {/* ── RIGHT: accordion ── */}
        <div>
          {workExperience.map((job, i) => (
            <div
              key={job.id}
              style={{
                borderTop: "1px solid #E0E0E0",
                borderBottom: i === workExperience.length - 1 ? "1px solid #E0E0E0" : "none",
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
                    {job.role}
                  </div>
                  <div style={{ fontSize: 13, color: "#7B7B7B", marginTop: 3 }}>
                    {job.company}
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 14, flexShrink: 0 }}>
                  <span style={{ fontSize: 12, color: "#7B7B7B" }}>{job.period}</span>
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
                  <ul style={{ margin: 0, padding: 0, listStyle: "none", marginBottom: 16 }}>
                    {job.bullets.map((bullet, bi) => (
                      <li
                        key={bi}
                        style={{
                          fontSize: 13,
                          color: "#7B7B7B",
                          lineHeight: 1.7,
                          paddingLeft: 16,
                          position: "relative",
                          marginBottom: 8,
                        }}
                      >
                        <span
                          style={{
                            position: "absolute",
                            left: 0,
                            color: "#222222",
                            fontWeight: 700,
                          }}
                        >
                          ·
                        </span>
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {job.skills.map((s) => (
                      <span key={s} className="tag-pill">{s}</span>
                    ))}
                  </div>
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
