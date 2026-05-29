"use client";
import FadeIn from "./FadeIn";

export default function About() {
  return (
    <section id="about" style={{ background: "#ffffff", padding: "120px 0" }}>
      <div
        className="container-max"
        style={{
          display: "grid",
          gridTemplateColumns: "60% 40%",
          gap: 80,
          alignItems: "start",
        }}
      >
        {/* ── LEFT: text ── */}
        <FadeIn direction="up">
          <div className="label-tag" style={{ marginBottom: 12 }}>• About Me</div>
          <h2
            style={{
              fontSize: 48,
              fontWeight: 700,
              color: "#222222",
              letterSpacing: "-1.5px",
              lineHeight: 1.1,
              marginBottom: 28,
            }}
          >
            About Me
          </h2>
          <p style={{ fontSize: 16, color: "#7B7B7B", lineHeight: 1.8, marginBottom: 32 }}>
            Software engineer with five years inside Herzliya Medical Center —
            starting from IT infrastructure, growing through full-stack development, and
            now shipping the AI tooling that runs on top of it all.
            B.Sc. Computer Science (HIT, 2026). Building production LLM-integrated platforms
            in C#/.NET and Next.js that automate clinical workflows using Claude and MCP, with
            backend APIs and real-time services in C#/.NET and Node.js.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {[
              "From automating 450+ network endpoints to leading an enterprise platform across 10+ hospital departments — 5 years, one organisation, every layer of the stack.",
              "Specialise in LLM integration: Claude API, MCP servers, RAG pipelines, and document ingestion that eliminates hours of manual work for real clinical teams.",
            ].map((text, i) => (
              <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                <span style={{ color: "#222222", fontWeight: 700, fontSize: 15, flexShrink: 0, marginTop: 2 }}>✓</span>
                <p style={{ fontSize: 15, color: "#7B7B7B", lineHeight: 1.7, margin: 0 }}>{text}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* ── RIGHT: stat + photo ── */}
        <FadeIn direction="up" delay={150}>
          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            {/* Stat */}
            <div>
              <div style={{
                fontSize: 80,
                fontWeight: 700,
                color: "#222222",
                lineHeight: 1,
                letterSpacing: "-3px",
              }}>
                5 yrs
              </div>
              <p style={{ fontSize: 13, color: "#7B7B7B", lineHeight: 1.6, marginTop: 8, maxWidth: 240 }}>
                Inside the same hospital — IT infrastructure → Full-Stack → AI tooling, all in production.
              </p>
            </div>

            {/* Profile photo — small square thumbnail */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div style={{
                aspectRatio: "1",
                overflow: "hidden",
                borderRadius: 4,
                background: "#F8F8F8",
              }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/profile.jpg"
                  alt="Sean Pesis"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center 10%",
                    filter: "grayscale(100%)",
                    display: "block",
                  }}
                />
              </div>
              <div style={{
                aspectRatio: "1",
                background: "#F8F8F8",
                borderRadius: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                <span style={{ fontSize: 22, color: "#7B7B7B", fontWeight: 300 }}>SP</span>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about .container-max {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  );
}
