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
            I specialize in turning complex problems into elegant solutions. My approach blends
            strategic systems thinking with clean code to build backends that scale, frontends that
            delight, and AI pipelines that ship reliably. B.Sc. Computer Science.
            Performance-first, security-aware, and always shipping.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {[
              "With 4+ years of experience, I specialize in building AI-powered, user-focused systems that elegantly solve real-world problems and deliver seamless digital experiences.",
              "I thrive on working closely with clients, blending creativity and logic to bring their vision to life through thoughtful, impactful engineering solutions.",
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
            {/* 120% stat */}
            <div>
              <div style={{
                fontSize: 80,
                fontWeight: 700,
                color: "#222222",
                lineHeight: 1,
                letterSpacing: "-3px",
              }}>
                120%
              </div>
              <p style={{ fontSize: 13, color: "#7B7B7B", lineHeight: 1.6, marginTop: 8, maxWidth: 240 }}>
                Average increase in client engagement in the first 6 months.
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
