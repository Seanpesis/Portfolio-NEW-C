"use client";
import { useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import MdScanIcon from "./MdScanIcon";
import FadeIn from "./FadeIn";
import { projects, categories, type ProjectCategory } from "@/data/projects";

const MdScanModal = dynamic(() => import("./MdScanModal"), { ssr: false });
const MdSignageModal = dynamic(() => import("./MdSignageModal"), { ssr: false });

const PROFILE_LINK = "https://github.com/Seanpesis";

function ProjectCard({
  p,
  onOpenModal,
}: {
  p: (typeof projects)[0];
  onOpenModal?: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  const hasDetailModal = p.flagship || p.hasModal;
  const hasSpecificLink = p.link && p.link !== PROFILE_LINK;
  const isClickable = !!hasDetailModal || !!p.siteLink || !!hasSpecificLink;

  const handleClick = () => {
    if (hasDetailModal && onOpenModal) { onOpenModal(); return; }
    if (p.siteLink) { window.open(p.siteLink, "_blank", "noopener noreferrer"); return; }
    if (hasSpecificLink) { window.open(p.link, "_blank", "noopener noreferrer"); }
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={handleClick}
      style={{
        background: "#ffffff",
        border: "1px solid #F0F0F0",
        borderRadius: 16,
        overflow: "hidden",
        cursor: isClickable ? "pointer" : "default",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered ? "0 16px 48px rgba(0,0,0,0.10)" : "0 2px 8px rgba(0,0,0,0.04)",
      }}
    >
      {/* ── Image / preview area ── */}
      <div
        style={{
          height: 200,
          position: "relative",
          flexShrink: 0,
          background: p.color,
          overflow: "hidden",
        }}
      >
        {/* Real screenshot */}
        {p.image ? (
          <Image
            src={p.image}
            alt={p.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            style={{ objectFit: "cover", objectPosition: "top center" }}
          />
        ) : p.flagship ? (
          /* MdScan — custom SVG icon centred on brand colour */
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <MdScanIcon size={72} />
          </div>
        ) : (
          /* Fallback emoji */
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 56 }}>{p.icon}</span>
          </div>
        )}

        {/* FLAGSHIP badge */}
        {p.flagship && (
          <div style={{
            position: "absolute", top: 12, left: 12,
            background: "#10b981", color: "#ffffff",
            fontSize: 9, fontWeight: 700, letterSpacing: "0.1em",
            textTransform: "uppercase", padding: "3px 8px", borderRadius: 20,
            zIndex: 2,
          }}>
            FLAGSHIP
          </div>
        )}

        {/* Hover overlay */}
        <div style={{
          position: "absolute", inset: 0,
          background: "rgba(0,0,0,0.68)",
          display: "flex", alignItems: "center", justifyContent: "center",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.25s ease",
          zIndex: 3,
          gap: 16,
          flexWrap: "wrap",
          padding: 16,
        }}>
          {hasDetailModal ? (
            <span style={{ color: "#ffffff", fontSize: 15, fontWeight: 500, letterSpacing: "0.02em" }}>
              View Case Study ↗
            </span>
          ) : (
            <>
              {p.link && p.link !== PROFILE_LINK && (
                <a href={p.link} target="_blank" rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  style={{ color: "#ffffff", fontSize: 13, fontWeight: 600, border: "1px solid rgba(255,255,255,0.5)", borderRadius: 6, padding: "6px 14px", textDecoration: "none", background: "rgba(255,255,255,0.1)", transition: "background 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.2)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
                >
                  GitHub ↗
                </a>
              )}
              {p.siteLink && (
                <a href={p.siteLink} target="_blank" rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  style={{ color: "#ffffff", fontSize: 13, fontWeight: 600, border: "1px solid rgba(255,255,255,0.5)", borderRadius: 6, padding: "6px 14px", textDecoration: "none", background: "rgba(255,255,255,0.1)", transition: "background 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.2)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
                >
                  Live ↗
                </a>
              )}
              {p.video && (
                <a href={p.video} target="_blank" rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  style={{ color: "#ffffff", fontSize: 13, fontWeight: 600, border: "1px solid rgba(255,255,255,0.5)", borderRadius: 6, padding: "6px 14px", textDecoration: "none", background: "rgba(255,255,255,0.1)", transition: "background 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.2)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
                >
                  Video ↗
                </a>
              )}
              {p.downloadLink && (
                <a href={p.downloadLink} target="_blank" rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  style={{ color: "#ffffff", fontSize: 13, fontWeight: 600, border: "1px solid rgba(255,255,255,0.5)", borderRadius: 6, padding: "6px 14px", textDecoration: "none", background: "rgba(255,255,255,0.1)", transition: "background 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.2)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
                >
                  Download ↗
                </a>
              )}
            </>
          )}
        </div>
      </div>

      {/* ── Card body ── */}
      <div style={{ padding: "20px 22px 24px", flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Title + category pill */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
          <span style={{ fontSize: 16, fontWeight: 600, color: "#222222" }}>{p.title}</span>
          <span style={{
            fontSize: 10, fontWeight: 500, color: "#7B7B7B",
            background: "#F8F8F8", border: "1px solid #E0E0E0",
            borderRadius: 20, padding: "2px 8px",
            textTransform: "uppercase", letterSpacing: "0.06em", whiteSpace: "nowrap",
          }}>
            {p.category[0]}
          </span>
        </div>

        {/* Description */}
        <p style={{
          fontSize: 13, color: "#7B7B7B", lineHeight: 1.65, marginBottom: 16, flex: 1,
          display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden",
        }}>
          {p.description}
        </p>

        {/* Tech tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
          {p.tech.slice(0, 4).map((t) => (
            <span key={t} className="tag-pill">{t}</span>
          ))}
          {p.tech.length > 4 && <span className="tag-pill">+{p.tech.length - 4}</span>}
        </div>

        {/* Link row — always visible at card bottom */}
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: "auto", borderTop: "1px solid #F0F0F0", paddingTop: 14 }}>
          {hasDetailModal ? (
            <button
              onClick={(e) => { e.stopPropagation(); onOpenModal?.(); }}
              style={{ fontSize: 13, fontWeight: 500, color: "#222222", background: "none", border: "none", padding: 0, cursor: "pointer", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#7B7B7B")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#222222")}
            >
              View Details →
            </button>
          ) : (
            <>
              {p.link && p.link !== PROFILE_LINK && (
                <a href={p.link} target="_blank" rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  style={{ fontSize: 13, fontWeight: 500, color: "#222222", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#7B7B7B")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#222222")}
                >
                  GitHub ↗
                </a>
              )}
              {p.siteLink && (
                <a href={p.siteLink} target="_blank" rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  style={{ fontSize: 13, fontWeight: 500, color: "#7B7B7B", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#222222")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#7B7B7B")}
                >
                  Live ↗
                </a>
              )}
              {p.video && (
                <a href={p.video} target="_blank" rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  style={{ fontSize: 13, fontWeight: 500, color: "#7B7B7B", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#222222")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#7B7B7B")}
                >
                  Video ↗
                </a>
              )}
              {p.downloadLink && (
                <a href={p.downloadLink} target="_blank" rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  style={{ fontSize: 13, fontWeight: 500, color: "#7B7B7B", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#222222")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#7B7B7B")}
                >
                  Download ↗
                </a>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("All");
  const [mdScanOpen, setMdScanOpen] = useState(false);
  const [mdSignageOpen, setMdSignageOpen] = useState(false);

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category.includes(activeFilter));

  return (
    <section id="portfolio" style={{ background: "#ffffff", padding: "120px 0" }}>
      <div className="container-max">
        <FadeIn direction="up">
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div className="label-tag" style={{ marginBottom: 12 }}>• Portfolio</div>
            <h2 style={{ fontSize: "clamp(36px, 5vw, 52px)", fontWeight: 700, color: "#222222", letterSpacing: "-1.5px" }}>
              Latest Works
            </h2>
          </div>
        </FadeIn>

        {/* Filter pills */}
        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginBottom: 48 }}>
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveFilter(cat)}
              style={{
                background: activeFilter === cat ? "#222222" : "#F8F8F8",
                color: activeFilter === cat ? "#ffffff" : "#7B7B7B",
                border: "1px solid", borderColor: activeFilter === cat ? "#222222" : "#E0E0E0",
                borderRadius: 20, padding: "7px 18px", fontSize: 13, fontWeight: 500,
                cursor: "pointer", transition: "all 0.2s ease",
              }}>
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="portfolio-grid">
          {filtered.map((p) => (
            <ProjectCard
              key={p.id}
              p={p}
              onOpenModal={
                p.flagship ? () => setMdScanOpen(true) :
                p.hasModal ? () => setMdSignageOpen(true) :
                undefined
              }
            />
          ))}
        </div>
      </div>

      {mdScanOpen && <MdScanModal onClose={() => setMdScanOpen(false)} />}
      {mdSignageOpen && <MdSignageModal onClose={() => setMdSignageOpen(false)} />}

      <style>{`
        @media (max-width: 1024px) { .portfolio-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 640px)  { .portfolio-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
