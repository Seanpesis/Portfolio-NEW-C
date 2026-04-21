"use client";

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        background: "#ffffff",
        minHeight: "100vh",
        paddingTop: 72,
        display: "flex",
        alignItems: "center",
      }}
    >
      <div className="container-max" style={{ width: "100%", paddingTop: 40, paddingBottom: 60 }}>
        <div className="hero-inner">

          {/* Far-left: vertical label + stats */}
          <div className="hero-left">
            <div style={{
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
              fontSize: 11,
              fontWeight: 500,
              color: "#7B7B7B",
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              whiteSpace: "nowrap",
              marginBottom: 32,
            }}>
              Full-Stack AI Engineer
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              <div>
                <div style={{ fontSize: 40, fontWeight: 700, color: "#222222", lineHeight: 1, letterSpacing: "-1.5px" }}>+18</div>
                <div style={{ fontSize: 11, color: "#7B7B7B", marginTop: 4 }}>Projects Built</div>
              </div>
              <div>
                <div style={{ fontSize: 40, fontWeight: 700, color: "#222222", lineHeight: 1, letterSpacing: "-1.5px" }}>+30</div>
                <div style={{ fontSize: 11, color: "#7B7B7B", marginTop: 4 }}>Technologies</div>
              </div>
            </div>
          </div>

          {/* Center: Hello + tagline + scroll */}
          <div style={{ flex: 1, minWidth: 0, position: "relative", zIndex: 1 }}>
            <div style={{
              fontSize: "clamp(90px, 13vw, 196px)",
              fontWeight: 300,
              color: "#222222",
              letterSpacing: "-0.04em",
              lineHeight: 0.85,
              userSelect: "none",
            }}>
              Hello
            </div>

            <div style={{
              fontSize: 16,
              color: "#7B7B7B",
              fontStyle: "italic",
              fontWeight: 300,
              marginTop: 28,
            }}>
              — It&apos;s Sean, a full-stack AI wizard
            </div>

            <div style={{
              marginTop: 48,
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 13,
              color: "#7B7B7B",
            }}>
              <span style={{ display: "inline-block", width: 24, height: 1, background: "#7B7B7B" }} />
              Scroll down →
            </div>
          </div>

          {/* Right: profile photo, overlaps "Hello" via negative margin */}
          <div className="hero-photo-wrap" style={{ position: "relative", zIndex: 2, flexShrink: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/profile.jpg"
              alt="Sean Pesis"
              style={{
                display: "block",
                width: "clamp(220px, 24vw, 340px)",
                height: "clamp(300px, 34vw, 460px)",
                objectFit: "cover",
                objectPosition: "center 10%",
                filter: "grayscale(100%)",
              }}
            />

            <div style={{
              position: "absolute",
              right: -26,
              bottom: 40,
              writingMode: "vertical-rl",
              fontSize: 11,
              color: "#7B7B7B",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}>
              2024
            </div>
          </div>

        </div>
      </div>

      <style>{`
        .hero-inner {
          display: flex;
          align-items: center;
          gap: 0;
        }
        .hero-left {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding-right: 40px;
          flex-shrink: 0;
        }
        .hero-photo-wrap {
          margin-left: -80px;
        }

        @media (max-width: 900px) {
          .hero-inner { flex-direction: column; text-align: center; gap: 32px; }
          .hero-left { display: none; }
          .hero-photo-wrap { margin-left: 0 !important; order: -1; }
          .hero-photo-wrap img { width: 160px !important; height: 200px !important; }
        }
      `}</style>
    </section>
  );
}
