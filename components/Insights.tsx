"use client";

const cards = [
  {
    color: "#10b981",
    category: "AI Engineering",
    title: "Building real-time computer vision pipelines with MediaPipe",
    read: "5 min read",
  },
  {
    color: "#e11d48",
    category: "Full-Stack",
    title: "Designing cohesive full-stack architectures from DB to UI",
    read: "5 min read",
  },
  {
    color: "#64748b",
    category: "Systems",
    title: "Bridging the hardware gap: writing Windows Services in C#",
    read: "5 min read",
  },
];

export default function Insights() {
  return (
    <section
      id="insights"
      style={{
        background: "#ffffff",
        padding: "120px 0",
      }}
    >
      <div className="container-max">
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div className="label-tag" style={{ marginBottom: 12 }}>• Insights</div>
          <h2
            style={{
              fontSize: "clamp(36px, 5vw, 52px)",
              fontWeight: 700,
              color: "#222222",
              letterSpacing: "-1.5px",
            }}
          >
            Engineering Insights &amp; Trends
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 24,
          }}
          className="insights-grid"
        >
          {cards.map((card, i) => (
            <div
              key={i}
              className="card-hover"
              style={{
                background: "#ffffff",
                border: "1px solid #F0F0F0",
                borderRadius: 12,
                overflow: "hidden",
                cursor: "pointer",
              }}
            >
              {/* Colored area */}
              <div
                style={{
                  background: card.color,
                  height: 160,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    fontSize: 48,
                    opacity: 0.3,
                    color: "#ffffff",
                  }}
                >
                  {i === 0 ? "🤖" : i === 1 ? "🏗️" : "⚙️"}
                </div>
              </div>

              <div style={{ padding: "20px 22px 24px" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 12,
                  }}
                >
                  <span
                    style={{
                      background: card.color + "18",
                      color: card.color,
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      padding: "3px 10px",
                      borderRadius: 20,
                    }}
                  >
                    {card.category}
                  </span>
                  <span style={{ fontSize: 12, color: "#7B7B7B" }}>{card.read}</span>
                </div>
                <h3
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    color: "#222222",
                    lineHeight: 1.5,
                    letterSpacing: "-0.3px",
                  }}
                >
                  {card.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .insights-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .insights-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
