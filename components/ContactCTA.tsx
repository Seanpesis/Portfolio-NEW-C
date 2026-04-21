"use client";

export default function ContactCTA() {
  return (
    <section
      id="contact"
      style={{
        background: "#ffffff",
        padding: "120px 0",
        textAlign: "center",
      }}
    >
      <div className="container-max" style={{ maxWidth: 700 }}>
        <div className="label-tag" style={{ marginBottom: 16 }}>• Contact</div>
        <h2
          style={{
            fontSize: "clamp(32px, 5vw, 48px)",
            fontWeight: 700,
            color: "#222222",
            letterSpacing: "-1.5px",
            lineHeight: 1.15,
            marginBottom: 20,
          }}
        >
          Got a Vision? Let&apos;s Bring It to Life!
        </h2>
        <p
          style={{
            fontSize: 16,
            color: "#7B7B7B",
            lineHeight: 1.7,
            marginBottom: 40,
          }}
        >
          I&apos;m always excited to collaborate on new and innovative projects. Whether you&apos;re
          starting from scratch or refining an existing idea.
        </p>
        <a
          href="mailto:sean.pesis1@gmail.com"
          style={{
            display: "inline-block",
            background: "#222222",
            color: "#ffffff",
            fontWeight: 600,
            fontSize: 15,
            padding: "16px 40px",
            borderRadius: 8,
            textDecoration: "none",
            transition: "background 0.25s ease, transform 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#444444";
            e.currentTarget.style.transform = "scale(1.02)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#222222";
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          Get In Touch →
        </a>
      </div>
    </section>
  );
}
