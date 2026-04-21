"use client";
import { useState, useEffect, useRef } from "react";
import { skillCategories, techBelt } from "@/data/skills";

type TabTitle = (typeof skillCategories)[number]["title"];

function SkillRow({ name, pct, animate }: { name: string; pct: number; animate: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 18 }}>
      <div style={{ width: 130, fontSize: 14, fontWeight: 500, color: "#222222", flexShrink: 0 }}>
        {name}
      </div>
      <div style={{ flex: 1, height: 4, background: "#E0E0E0", borderRadius: 2, overflow: "hidden" }}>
        <div
          style={{
            height: "100%",
            background: "#222222",
            borderRadius: 2,
            width: animate ? `${pct}%` : "0%",
            transition: animate ? "width 1s ease-out" : "none",
          }}
        />
      </div>
      <div style={{ width: 36, fontSize: 13, color: "#7B7B7B", textAlign: "right", flexShrink: 0 }}>
        {pct}%
      </div>
    </div>
  );
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState<TabTitle>(skillCategories[0].title);
  const [animate, setAnimate] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) setAnimate(true); },
      { threshold: 0.2 }
    );
    const el = sectionRef.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, []);

  useEffect(() => {
    setAnimate(false);
    const t = setTimeout(() => setAnimate(true), 50);
    return () => clearTimeout(t);
  }, [activeTab]);

  const activeCategory = skillCategories.find((c) => c.title === activeTab)!;
  const doubled = [...techBelt, ...techBelt];

  return (
    <section id="skills" ref={sectionRef} style={{ background: "#F8F8F8", padding: "120px 0 80px" }}>
      <div className="container-max">
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div className="label-tag" style={{ marginBottom: 12 }}>• Skills</div>
          <h2 style={{ fontSize: "clamp(36px, 5vw, 48px)", fontWeight: 700, color: "#222222", letterSpacing: "-1.5px" }}>
            Technologies I Work With
          </h2>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginBottom: 48 }}>
          {skillCategories.map((cat) => (
            <button
              key={cat.title}
              onClick={() => setActiveTab(cat.title)}
              style={{
                background: activeTab === cat.title ? "#222222" : "#ffffff",
                color: activeTab === cat.title ? "#ffffff" : "#7B7B7B",
                border: "1px solid",
                borderColor: activeTab === cat.title ? "#222222" : "#E0E0E0",
                borderRadius: 20,
                padding: "8px 20px",
                fontSize: 13,
                fontWeight: 500,
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Skills list */}
        <div style={{ background: "#ffffff", borderRadius: 16, padding: "36px 40px", border: "1px solid #E0E0E0", marginBottom: 48 }}>
          {activeCategory.skills.map((s) => (
            <SkillRow key={s.name} name={s.name} pct={s.level} animate={animate} />
          ))}
        </div>
      </div>

      {/* Infinite scroll belt */}
      <div style={{ overflow: "hidden", padding: "20px 0" }}>
        <div className="animate-scroll-left" style={{ display: "flex", gap: 12, width: "max-content" }}>
          {doubled.map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              style={{
                background: "#F8F8F8",
                color: "#222222",
                border: "1px solid #E0E0E0",
                borderRadius: 20,
                padding: "7px 16px",
                fontSize: 13,
                fontWeight: 500,
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
