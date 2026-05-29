"use client";
import { useEffect } from "react";

interface Props {
  onClose: () => void;
}

const archDiagram = `┌──────────────────┐    HTTP/REST    ┌────────────────────────┐   BrightSign API
│  Blazor Server   │ ─────────────▶ │   ASP.NET Core API     │ ──────────────────▶ 18 Players
│  (Admin Portal)  │ ◀───────────── │   (Schedule Engine)    │ ◀──────────────────  (displays)
└──────────────────┘                └────────────────────────┘
                                               │
                              ┌────────────────┴─────────────────┐
                              │                                  │
                       ┌──────▼──────┐                   ┌──────▼───────┐
                       │  PostgreSQL  │                   │  Claude API  │
                       │  (content,   │                   │  (roster     │
                       │  schedules)  │                   │   parsing)   │
                       └─────────────┘                   └──────────────┘`;

const challenges = [
  {
    num: "①",
    title: "LLM-Powered Roster Ingestion",
    desc: "Shift rosters arrive as inconsistently formatted Excel files and scanned PDFs. A Claude API pipeline extracts shift data with a structured output schema and a validation layer that catches low-confidence extractions before they reach the schedule engine.",
    code: `var prompt = $"""
    Extract shift schedule from the following document.
    Return JSON: {{ date, ward, staff: [{{ name, role, start, end }}] }}
    If a field is ambiguous, return null — do not guess.

    Document:
    {documentText}
    """;
var response = await _claude.Messages.CreateAsync(new() {
    Model = "claude-opus-4-5",
    MaxTokens = 4096,
    Messages = [new() { Role = "user", Content = prompt }],
});`,
  },
  {
    num: "②",
    title: "BrightSign API — Confirmed Delivery to 18 Players",
    desc: "Content pushed to BrightSign players must be confirmed received before the old schedule is retired. A retry queue with exponential backoff tracks per-player delivery state and re-pushes on timeout.",
    code: `foreach (var player in _players) {
    var result = await _brightSign.PushScheduleAsync(player.Id, schedule);
    if (!result.Confirmed)
        _retryQueue.Enqueue(new RetryItem(player, schedule, attempt: 1));
}

// Retry worker: exponential backoff capped at 5 attempts
var delay = TimeSpan.FromSeconds(Math.Pow(2, item.Attempt));`,
  },
  {
    num: "③",
    title: "Production Cutover — Zero Disruption to Hospital Operations",
    desc: "The system ran in shadow mode alongside the existing third-party SaaS for two weeks. Schedule diffs were logged and reviewed daily. Cutover happened in a 15-minute maintenance window with immediate rollback capability.",
    code: `// Shadow mode: write to both systems, compare outputs
await _legacySaas.PublishAsync(schedule);
var newResult = await _newEngine.PublishAsync(schedule);

if (!ScheduleEquals(legacyResult, newResult))
    _log.Warn("Divergence detected — {diff}", Diff(legacyResult, newResult));`,
  },
  {
    num: "④",
    title: "Schedule Conflict Detection Across Wards",
    desc: "Each player is mapped to a ward zone. Overlapping content slots across zones produce silent display gaps. A conflict-detection pass runs after every ingestion and blocks publishing until resolved.",
    code: `var conflicts = schedule.Slots
    .GroupBy(s => s.PlayerId)
    .Where(g => g.Any(a => g.Any(b => a != b && a.Overlaps(b))))
    .ToList();

if (conflicts.Any())
    throw new ScheduleConflictException(conflicts);`,
  },
  {
    num: "⑤",
    title: "Multi-Format Input Handling (Excel + Scanned PDF)",
    desc: "Excel files are read via EPPlus with cell-type detection. Scanned PDFs are passed through Tesseract OCR before LLM processing. Both paths normalize to the same intermediate text format before the Claude prompt.",
    code: `string ExtractText(Stream file, string contentType) => contentType switch {
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        => ExcelExtractor.ToPlainText(file),
    "application/pdf"
        => TesseractOcr.Recognize(file),
    _ => throw new UnsupportedFormatException(contentType),
};`,
  },
];

export default function MdSignageModal({ onClose }: Props) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-content">
        {/* Close */}
        <button
          onClick={onClose}
          style={{
            position: "absolute", top: 24, right: 24,
            background: "#F8F8F8", border: "1px solid #E0E0E0",
            borderRadius: "50%", width: 36, height: 36,
            cursor: "pointer", fontSize: 18, color: "#222222",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 300,
          }}
          aria-label="Close"
        >
          ×
        </button>

        {/* Header */}
        <div style={{ marginBottom: 48 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <span style={{
              background: "#0ea5e9", color: "#ffffff",
              fontSize: 10, fontWeight: 700, letterSpacing: "0.1em",
              textTransform: "uppercase", padding: "4px 10px", borderRadius: 20,
            }}>
              AI/CV · Web
            </span>
            <span className="label-tag">C# / .NET 8</span>
          </div>
          <h2 style={{ fontSize: 36, fontWeight: 700, color: "#222222", letterSpacing: "-1px", marginBottom: 8 }}>
            MdSignage — AI Digital Signage Platform
          </h2>
          <p style={{ fontSize: 16, color: "#7B7B7B", fontStyle: "italic" }}>
            18 hospital displays. LLM-powered scheduling. Zero manual entry.
          </p>
        </div>

        {/* Private repo notice */}
        <div style={{
          background: "#f0f9ff", border: "1px solid #bae6fd",
          borderRadius: 8, padding: "12px 16px", marginBottom: 40,
          display: "flex", gap: 10, alignItems: "flex-start",
        }}>
          <span style={{ fontSize: 16 }}>🔒</span>
          <span style={{ fontSize: 14, color: "#0369a1", lineHeight: 1.6 }}>
            This repository is private — it contains proprietary hospital integration code.
            The case study below covers all the meaningful engineering details.
          </span>
        </div>

        {/* Problem */}
        <section style={{ marginBottom: 40 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: "#222222", marginBottom: 12 }}>
            The Problem
          </h3>
          <p style={{ fontSize: 15, color: "#7B7B7B", lineHeight: 1.8 }}>
            Herzliya Medical Center ran digital signage across 18 ward displays through a third-party
            SaaS product — expensive, inflexible, and requiring hours of manual schedule entry each week
            as staff compiled shift rosters from Excel files and scanned PDFs into the vendor portal.
            MdSignage replaced the entire dependency: a self-hosted platform built on ASP.NET Core and
            Blazor, with a Claude-powered ingestion pipeline that reads raw roster documents and writes
            structured schedule data directly into the database.
          </p>
        </section>

        {/* Architecture */}
        <section style={{ marginBottom: 40 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: "#222222", marginBottom: 12 }}>
            Architecture
          </h3>
          <pre className="arch-diagram">{archDiagram}</pre>
        </section>

        {/* Tech Stack */}
        <section style={{ marginBottom: 40 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: "#222222", marginBottom: 12 }}>
            Tech Stack
          </h3>
          <table className="data-table">
            <thead>
              <tr><th>Layer</th><th>Technology</th></tr>
            </thead>
            <tbody>
              {[
                ["Backend", "C# / .NET 8, ASP.NET Core Web API"],
                ["Frontend", "Blazor Server (admin portal)"],
                ["Database", "PostgreSQL"],
                ["AI / LLM", "Claude API (Anthropic) — roster ingestion"],
                ["Players", "BrightSign API — 18 physical displays"],
                ["OCR", "Tesseract — scanned PDF pre-processing"],
                ["Excel parsing", "EPPlus library"],
                ["Hosting", "Windows Server, IIS"],
              ].map(([layer, tech]) => (
                <tr key={layer}>
                  <td style={{ fontWeight: 500, color: "#222222" }}>{layer}</td>
                  <td>{tech}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Engineering Challenges */}
        <section style={{ marginBottom: 40 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: "#222222", marginBottom: 20 }}>
            5 Key Engineering Challenges
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            {challenges.map((c) => (
              <div key={c.num}>
                <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 8 }}>
                  <span style={{ fontSize: 18, fontWeight: 700, color: "#0ea5e9", flexShrink: 0, lineHeight: 1.2 }}>
                    {c.num}
                  </span>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: "#222222", marginBottom: 4 }}>
                      {c.title}
                    </div>
                    <p style={{ fontSize: 14, color: "#7B7B7B", lineHeight: 1.7 }}>{c.desc}</p>
                  </div>
                </div>
                <pre className="code-block">{c.code}</pre>
              </div>
            ))}
          </div>
        </section>

        {/* LLM Ingestion Flow */}
        <section style={{ marginBottom: 40 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: "#222222", marginBottom: 12 }}>
            LLM Ingestion Pipeline
          </h3>
          <table className="data-table">
            <thead>
              <tr><th>Stage</th><th>Input</th><th>Output</th></tr>
            </thead>
            <tbody>
              {[
                ["Format detection", "Uploaded file", "MIME type → Excel or PDF path"],
                ["Text extraction", "Excel / scanned PDF", "Normalized plain text"],
                ["Claude prompt", "Plain text", "Structured JSON shift data"],
                ["Validation", "JSON response", "Null-field check, date sanity"],
                ["DB write", "Validated shifts", "PostgreSQL schedule rows"],
                ["Player sync", "New schedule", "BrightSign push + confirmation"],
              ].map(([stage, input, output]) => (
                <tr key={stage}>
                  <td style={{ fontWeight: 500, color: "#222222" }}>{stage}</td>
                  <td style={{ fontSize: 13, color: "#7B7B7B" }}>{input}</td>
                  <td style={{ fontSize: 13, color: "#7B7B7B" }}>{output}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Project Stats */}
        <section style={{ marginBottom: 40 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: "#222222", marginBottom: 12 }}>
            Project Stats
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
            {[
              ["Displays", "18 BrightSign players"],
              ["Location", "Herzliya Medical Center"],
              ["AI Model", "Claude API (Anthropic)"],
              ["Backend", "C# / .NET 8"],
              ["Database", "PostgreSQL"],
              ["Input formats", "Excel + scanned PDF"],
              ["Cutover", "Zero-downtime (shadow mode)"],
              ["Repo", "Private"],
            ].map(([label, value]) => (
              <div key={label} style={{
                background: "#F8F8F8", borderRadius: 8, padding: 16,
                border: "1px solid #E0E0E0",
              }}>
                <div style={{ fontSize: 11, color: "#7B7B7B", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>
                  {label}
                </div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#222222" }}>{value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Close */}
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <button
            onClick={onClose}
            style={{
              background: "#F8F8F8", color: "#222222",
              padding: "12px 24px", borderRadius: 8,
              border: "1px solid #E0E0E0", fontSize: 14, fontWeight: 600,
              cursor: "pointer", transition: "background 0.2s",
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
