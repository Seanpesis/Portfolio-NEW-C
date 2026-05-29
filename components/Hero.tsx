"use client";
import { useEffect, useRef, useState } from "react";

const TITLES = [
  "Full-Stack & AI Engineer",
  "LLM Integration Specialist",
  "Clinical AI Builder",
];

function useTypewriter(titles: string[]) {
  const [display, setDisplay] = useState("");
  const [titleIdx, setTitleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const target = titles[titleIdx];
    let delay = deleting ? 38 : 95;
    if (!deleting && charIdx === target.length) delay = 2400;

    const t = setTimeout(() => {
      if (!deleting) {
        if (charIdx < target.length) {
          setDisplay(target.slice(0, charIdx + 1));
          setCharIdx((c) => c + 1);
        } else {
          setDeleting(true);
        }
      } else {
        if (charIdx > 0) {
          setDisplay(target.slice(0, charIdx - 1));
          setCharIdx((c) => c - 1);
        } else {
          setDeleting(false);
          setTitleIdx((i) => (i + 1) % titles.length);
        }
      }
    }, delay);
    return () => clearTimeout(t);
  }, [charIdx, deleting, titleIdx, titles]);

  return display;
}

function useCountUp(target: number, started: boolean, speed = 60) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started) return;
    let n = 0;
    const t = setInterval(() => {
      n++;
      setCount(n);
      if (n >= target) clearInterval(t);
    }, speed);
    return () => clearInterval(t);
  }, [started, target, speed]);
  return count;
}

export default function Hero() {
  const display = useTypewriter(TITLES);
  const heroRef = useRef<HTMLElement>(null);
  const [counting, setCounting] = useState(false);
  const triggered = useRef(false);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered.current) {
          triggered.current = true;
          setCounting(true);
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const count1 = useCountUp(18, counting, 80);
  const count2 = useCountUp(30, counting, 50);

  return (
    <section
      ref={heroRef}
      id="hero"
      style={{
        background: "#111111",
        backgroundImage:
          "radial-gradient(circle, rgba(255,255,255,0.055) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
        minHeight: "100vh",
        paddingTop: 72,
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        className="container-max"
        style={{ width: "100%", paddingTop: 40, paddingBottom: 60 }}
      >
        <div className="hero-inner">
          {/* Far-left: vertical label + stats */}
          <div className="hero-left">
            <div
              style={{
                writingMode: "vertical-rl",
                transform: "rotate(180deg)",
                fontSize: 11,
                fontWeight: 500,
                color: "#666666",
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                whiteSpace: "nowrap",
                marginBottom: 32,
              }}
            >
              Full-Stack &amp; AI Engineer
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              <div>
                <div
                  style={{
                    fontSize: 40,
                    fontWeight: 700,
                    color: "#f0f0f0",
                    lineHeight: 1,
                    letterSpacing: "-1.5px",
                  }}
                >
                  +{count1}
                </div>
                <div style={{ fontSize: 11, color: "#666666", marginTop: 4 }}>
                  Projects Built
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontSize: 40,
                    fontWeight: 700,
                    color: "#f0f0f0",
                    lineHeight: 1,
                    letterSpacing: "-1.5px",
                  }}
                >
                  +{count2}
                </div>
                <div style={{ fontSize: 11, color: "#666666", marginTop: 4 }}>
                  Technologies
                </div>
              </div>
            </div>
          </div>

          {/* Center: Hello + typewriter tagline + scroll cue */}
          <div
            style={{ flex: 1, minWidth: 0, position: "relative", zIndex: 1 }}
          >
            <div
              style={{
                fontSize: "clamp(90px, 13vw, 196px)",
                fontWeight: 300,
                background:
                  "linear-gradient(135deg, #ffffff 0%, #888888 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                letterSpacing: "-0.04em",
                lineHeight: 0.85,
                userSelect: "none",
              }}
            >
              Hello
            </div>

            <div
              style={{
                fontSize: 16,
                color: "#666666",
                fontStyle: "italic",
                fontWeight: 300,
                marginTop: 28,
                minHeight: 26,
              }}
            >
              {"— It's Sean, a "}
              <span
                style={{
                  color: "#f0f0f0",
                  fontStyle: "normal",
                  fontWeight: 400,
                }}
              >
                {display}
                <span className="cursor-blink" />
              </span>
            </div>

            <div
              style={{
                marginTop: 48,
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: 13,
                color: "#555555",
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  width: 24,
                  height: 1,
                  background: "#555555",
                }}
              />
              Scroll down →
            </div>
          </div>

          {/* Right: profile photo */}
          <div
            className="hero-photo-wrap"
            style={{ position: "relative", zIndex: 2, flexShrink: 0 }}
          >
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
                outline: "1px solid rgba(255,255,255,0.08)",
              }}
            />

            <div
              style={{
                position: "absolute",
                right: -26,
                bottom: 40,
                writingMode: "vertical-rl",
                fontSize: 11,
                color: "#555555",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              2026
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .cursor-blink {
          display: inline-block;
          width: 2px;
          height: 1em;
          background: #f0f0f0;
          margin-left: 3px;
          vertical-align: text-bottom;
          animation: blink-caret 1s step-end infinite;
        }
        @keyframes blink-caret {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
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
