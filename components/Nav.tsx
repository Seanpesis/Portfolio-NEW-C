"use client";
import { useEffect, useState } from "react";

const links = [
  { label: "About Me", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 10);
      setOverHero(y < window.innerHeight * 0.85);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: overHero ? "#111111" : "#ffffff",
        borderBottom: scrolled && !overHero ? "1px solid #E0E0E0" : "1px solid transparent",
        transition: "background 0.35s ease, border-color 0.3s ease",
      }}
    >
      <div
        className="container-max"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 72,
        }}
      >
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            textDecoration: "none",
            color: overHero ? "#ffffff" : "#222222",
            fontWeight: 700,
            fontSize: 18,
            letterSpacing: "-0.5px",
          }}
        >
          <span
            style={{
              width: 32,
              height: 32,
              background: overHero ? "#ffffff" : "#222222",
              borderRadius: 6,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: overHero ? "#111111" : "#ffffff",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "-0.5px",
              flexShrink: 0,
              transition: "background 0.35s ease, color 0.35s ease",
            }}
          >
            SP
          </span>
        </a>

        {/* Desktop links */}
        <div
          style={{
            display: "flex",
            gap: 36,
            alignItems: "center",
          }}
          className="hidden-mobile"
        >
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(l.href); }}
              style={{
                fontSize: 14,
                fontWeight: 500,
                color: overHero ? "#aaaaaa" : "#222222",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = overHero ? "#ffffff" : "#7B7B7B")}
              onMouseLeave={(e) => (e.currentTarget.style.color = overHero ? "#aaaaaa" : "#222222")}
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Right: CV + Get In Touch + hamburger */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <a
            href="/cv/Sean Pesis-CV.pdf"
            download
            style={{
              fontSize: 13,
              fontWeight: 500,
              color: overHero ? "#888888" : "#7B7B7B",
              textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = overHero ? "#ffffff" : "#222222")}
            onMouseLeave={(e) => (e.currentTarget.style.color = overHero ? "#888888" : "#7B7B7B")}
            className="nav-cv hidden-mobile"
          >
            CV ↓
          </a>
          <a
            href="mailto:sean.pesis1@gmail.com"
            style={{
              fontSize: 14,
              fontWeight: 500,
              color: overHero ? "#ffffff" : "#222222",
              border: `1px solid ${overHero ? "rgba(255,255,255,0.3)" : "#222222"}`,
              borderRadius: 6,
              padding: "8px 18px",
              textDecoration: "none",
              transition: "background 0.25s ease, color 0.25s ease, border-color 0.35s ease",
              display: "inline-block",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = overHero ? "rgba(255,255,255,0.12)" : "#222222";
              e.currentTarget.style.color = "#ffffff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = overHero ? "#ffffff" : "#222222";
            }}
          >
            Get In Touch ↗
          </a>

          {/* Hamburger (mobile) */}
          <button
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 4,
              display: "none",
              flexDirection: "column",
              gap: 5,
            }}
            className="hamburger"
          >
            <span style={{ display: "block", width: 22, height: 2, background: overHero ? "#aaaaaa" : "#222222", transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translateY(7px)" : "none" }} />
            <span style={{ display: "block", width: 22, height: 2, background: overHero ? "#aaaaaa" : "#222222", transition: "all 0.3s", opacity: menuOpen ? 0 : 1 }} />
            <span style={{ display: "block", width: 22, height: 2, background: overHero ? "#aaaaaa" : "#222222", transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translateY(-7px)" : "none" }} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            background: "#ffffff",
            borderTop: "1px solid #E0E0E0",
            padding: "20px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(l.href); }}
              style={{
                fontSize: 16,
                fontWeight: 500,
                color: "#222222",
                textDecoration: "none",
                padding: "8px 0",
                borderBottom: "1px solid #F8F8F8",
              }}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
