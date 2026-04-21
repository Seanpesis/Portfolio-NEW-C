"use client";
import { useState } from "react";
import Image from "next/image";
import MdScanIcon from "./MdScanIcon";
import { projects } from "@/data/projects";

// 6 featured projects pulled directly from data
const featured = projects.slice(0, 6);

export default function PortfolioPreview() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="portfolio-preview" style={{ background: "#F8F8F8", padding: "80px 0", overflow: "hidden" }}>
      <div className="container-max" style={{ marginBottom: 32 }}>
        <div className="label-tag" style={{ marginBottom: 8 }}>• Featured Work</div>
        <h2 style={{ fontSize: 32, fontWeight: 700, color: "#222222", letterSpacing: "-0.5px" }}>
          Selected Projects
        </h2>
      </div>

      {/* Scrollable strip */}
      <div style={{
        display: "flex", gap: 20, overflowX: "auto",
        padding: "8px 0 24px",
        paddingLeft: "max(24px, calc((100vw - 1200px) / 2 + 24px))",
        paddingRight: 24,
        scrollbarWidth: "none", msOverflowStyle: "none",
      }}>
        {featured.map((p) => (
          <a
            key={p.id}
            href={p.flagship ? undefined : (p.siteLink ?? p.link)}
            target={p.flagship ? undefined : "_blank"}
            rel="noopener noreferrer"
            onMouseEnter={() => setHovered(p.id)}
            onMouseLeave={() => setHovered(null)}
            style={{
              flexShrink: 0, width: 220,
              background: "#ffffff", borderRadius: 12, overflow: "hidden",
              boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
              cursor: "pointer", textDecoration: "none",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              transform: hovered === p.id ? "translateY(-4px)" : "translateY(0)",
              display: "block",
            }}
          >
            {/* Image / colour area */}
            <div style={{ height: 150, position: "relative", background: p.color, overflow: "hidden" }}>
              {p.flagship ? (
                <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <MdScanIcon size={52} />
                </div>
              ) : p.image ? (
                <Image src={p.image} alt={p.title} fill sizes="220px"
                  style={{ objectFit: "cover", objectPosition: "top center" }} />
              ) : (
                <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 44 }}>{p.icon}</span>
                </div>
              )}

              {p.flagship && (
                <div style={{
                  position: "absolute", top: 8, right: 8,
                  background: "#10b981", color: "#ffffff",
                  fontSize: 8, fontWeight: 700, letterSpacing: "0.08em",
                  textTransform: "uppercase", padding: "2px 7px", borderRadius: 20,
                }}>FLAGSHIP</div>
              )}

              {/* Hover overlay */}
              <div style={{
                position: "absolute", inset: 0,
                background: "rgba(0,0,0,0.65)",
                display: "flex", alignItems: "center", justifyContent: "center",
                opacity: hovered === p.id ? 1 : 0,
                transition: "opacity 0.25s ease",
              }}>
                <span style={{ color: "#ffffff", fontSize: 26, fontWeight: 300 }}>↗</span>
              </div>
            </div>

            {/* Label */}
            <div style={{ padding: "12px 14px" }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#222222" }}>{p.title}</div>
              <div style={{ fontSize: 12, color: "#7B7B7B", marginTop: 3 }}>{p.category[0]}</div>
            </div>
          </a>
        ))}
      </div>

      <style>{`#portfolio-preview div::-webkit-scrollbar { display: none; }`}</style>
    </section>
  );
}
