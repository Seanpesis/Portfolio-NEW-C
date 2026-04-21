"use client";

export default function CTABanner() {
  return (
    <section
      style={{
        background: "#ffffff",
        padding: "40px 0 80px",
      }}
    >
      <div
        className="container-max"
        style={{ maxWidth: 1100 }}
      >
        <div
          style={{
            background: "#222222",
            borderRadius: 24,
            padding: "80px 72px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 40,
            flexWrap: "wrap",
          }}
        >
          <div style={{ flex: 1, minWidth: 280 }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 500,
                color: "#7B7B7B",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: 16,
              }}
            >
              Let&apos;s work together
            </div>
            <h2
              style={{
                fontSize: "clamp(32px, 4vw, 52px)",
                fontWeight: 700,
                color: "#ffffff",
                lineHeight: 1.15,
                letterSpacing: "-1.5px",
                marginBottom: 16,
              }}
            >
              Ready to Build Something
              <br />
              Great Together?
            </h2>
            <p style={{ fontSize: 15, color: "#7B7B7B", lineHeight: 1.6 }}>
              I&apos;m always excited to collaborate on new and innovative projects.
            </p>
          </div>

          <a
            href="mailto:sean.pesis1@gmail.com"
            style={{
              background: "#ffffff",
              color: "#222222",
              fontWeight: 600,
              fontSize: 15,
              padding: "14px 32px",
              borderRadius: 8,
              textDecoration: "none",
              flexShrink: 0,
              transition: "background 0.25s ease, transform 0.2s ease",
              display: "inline-block",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#F8F8F8";
              e.currentTarget.style.transform = "scale(1.02)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#ffffff";
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            Get In Touch →
          </a>
        </div>
      </div>
    </section>
  );
}
