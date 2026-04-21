"use client";
import { useEffect } from "react";

interface Props {
  onClose: () => void;
}

const archDiagram = `┌─────────────┐     WSS/TLS      ┌──────────────────────┐    STA Thread
│   Browser   │ ───────────────▶ │   Windows Service    │ ─────────────▶ TWAIN ──▶ 🖨️ Scanner
│  (any app)  │ ◀─────────────── │  (MdScan.Service)    │ ◀─────────────────────────────────
└─────────────┘   JSON messages  └──────────────────────┘
                                         │
                                   ┌─────▼──────┐
                                   │  Tray UI   │  (WinForms, system tray icon,
                                   │ WinForms   │   status + settings panel)
                                   └────────────┘`;

const challenges = [
  {
    num: "①",
    title: "STA Message Loop for TWAIN",
    desc: "TWAIN requires all calls on a Single-Threaded Apartment thread with a Windows message pump running. Launching it wrong causes silent deadlocks.",
    code: `var sta = new Thread(() => {
    _twainSession = new TwainSession(TwainVersion.TwainVersion16);
    _twainSession.Open();
    Application.Run(); // message pump — required by TWAIN
});
sta.SetApartmentState(ApartmentState.STA);
sta.Start();`,
  },
  {
    num: "②",
    title: "Self-Signed TLS Certificate — Auto-Generate + Trust Store Install",
    desc: "Browsers reject ws:// on HTTPS pages. MdScan auto-generates a self-signed cert and installs it into the machine's root trust store on first run.",
    code: `var cert = CertificateGenerator.CreateSelfSigned("MdScan Local", 3650);
using var store = new X509Store(StoreName.Root, StoreLocation.LocalMachine);
store.Open(OpenFlags.ReadWrite);
store.Add(cert);`,
  },
  {
    num: "③",
    title: "Scanner Sleep Cache (avoids 15-second hangs)",
    desc: "Scanners go to sleep after inactivity. A blind re-open takes 15 seconds. MdScan caches the last-active scanner name and pre-warms the session on heartbeat.",
    code: `if (_lastScannerId != null && DateTime.Now - _lastScan > TimeSpan.FromMinutes(5))
    _ = Task.Run(() => PrewarmScanner(_lastScannerId));`,
  },
  {
    num: "④",
    title: "Dual-Path Preference Writes (LocalSystem vs. user process)",
    desc: "Running as LocalSystem means HKCU is inaccessible. MdScan detects its identity and writes settings to HKLM when running as service, HKCU otherwise.",
    code: `var isSystem = WindowsIdentity.GetCurrent().IsSystem;
var root = isSystem ? Registry.LocalMachine : Registry.CurrentUser;
root.OpenSubKey(@"SOFTWARE\\MdScan", writable: true)
    ?.SetValue("DefaultScanner", scannerId);`,
  },
  {
    num: "⑤",
    title: "Health Monitor with Restart Cooldown",
    desc: "A watchdog thread checks the WebSocket listener every 30s and restarts it on failure, but enforces a backoff to prevent restart storms.",
    code: `if (!_listener.IsAlive && CanRestart()) {
    _lastRestart = DateTime.Now;
    RestartListener();
    _log.Warn("WebSocket listener restarted by health monitor.");
}

bool CanRestart() =>
    (DateTime.Now - _lastRestart).TotalSeconds > CooldownSeconds;`,
  },
];

export default function MdScanModal({ onClose }: Props) {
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
            position: "absolute",
            top: 24,
            right: 24,
            background: "#F8F8F8",
            border: "1px solid #E0E0E0",
            borderRadius: "50%",
            width: 36,
            height: 36,
            cursor: "pointer",
            fontSize: 18,
            color: "#222222",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 300,
          }}
          aria-label="Close"
        >
          ×
        </button>

        {/* Header */}
        <div style={{ marginBottom: 48 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <span
              style={{
                background: "#10b981",
                color: "#ffffff",
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                padding: "4px 10px",
                borderRadius: 20,
              }}
            >
              FLAGSHIP
            </span>
            <span className="label-tag">Windows / Systems</span>
          </div>
          <h2
            style={{
              fontSize: 36,
              fontWeight: 700,
              color: "#222222",
              letterSpacing: "-1px",
              marginBottom: 8,
            }}
          >
            MdScan — Browser-to-Scanner Bridge
          </h2>
          <p style={{ fontSize: 16, color: "#7B7B7B", fontStyle: "italic" }}>
            Physical scanner. Any web app. Zero plugins.
          </p>
        </div>

        {/* Problem */}
        <section style={{ marginBottom: 40 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: "#222222", marginBottom: 12 }}>
            The Problem
          </h3>
          <p style={{ fontSize: 15, color: "#7B7B7B", lineHeight: 1.8 }}>
            Browsers cannot communicate with hardware devices. Every existing solution requires a browser
            plugin, a paid cloud relay, or a custom driver. MdScan solves this by acting as a local
            bridge — the browser talks to a WebSocket server, the server talks to the scanner.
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
              <tr>
                <th>Layer</th>
                <th>Technology</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Service host", "C# / .NET 4.8, Windows Service"],
                ["Scanner protocol", "TWAIN via NTwain library"],
                ["Browser bridge", "WebSocket server + TLS"],
                ["Tray UI", "WinForms"],
                ["Tests", "MSTest — 70 tests across 4 files"],
                ["Packaging", "Custom MSI installer"],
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
                  <span
                    style={{
                      fontSize: 18,
                      fontWeight: 700,
                      color: "#10b981",
                      flexShrink: 0,
                      lineHeight: 1.2,
                    }}
                  >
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

        {/* WebSocket Protocol */}
        <section style={{ marginBottom: 40 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: "#222222", marginBottom: 12 }}>
            WebSocket Protocol
          </h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Message Type</th>
                <th>Direction</th>
                <th>Payload Fields</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["list_scanners", "Browser → Service", '{ "action": "list_scanners" }'],
                ["scanners_list", "Service → Browser", '{ "scanners": ["Scanner A", "Scanner B"] }'],
                ["scan", "Browser → Service", '{ "action": "scan", "scanner": "name" }'],
                ["scan_result", "Service → Browser", '{ "image": "<base64 PNG>" }'],
                ["scan_error", "Service → Browser", '{ "error": "message" }'],
                ["ping", "Browser → Service", '{ "action": "ping" }'],
                ["pong", "Service → Browser", '{ "status": "ok", "version": "1.0" }'],
              ].map(([type, dir, payload]) => (
                <tr key={type}>
                  <td style={{ fontFamily: "monospace", fontWeight: 600, color: "#222222" }}>{type}</td>
                  <td>{dir}</td>
                  <td style={{ fontFamily: "monospace", fontSize: 12 }}>{payload}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Installer */}
        <section style={{ marginBottom: 40 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: "#222222", marginBottom: 12 }}>
            Installer — 7 Automated Actions
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              "Installs the Windows Service (MdScan.Service)",
              "Generates a self-signed TLS certificate for wss://localhost",
              "Installs certificate into machine root trust store",
              "Registers the tray application to run on user login (HKCU Run key)",
              "Creates Start Menu shortcuts",
              "Writes default configuration to registry (HKLM\\SOFTWARE\\MdScan)",
              "Starts the service immediately after install",
            ].map((step, i) => (
              <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span
                  style={{
                    width: 24,
                    height: 24,
                    background: "#10b981",
                    color: "#ffffff",
                    borderRadius: "50%",
                    fontSize: 11,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    marginTop: 1,
                  }}
                >
                  {i + 1}
                </span>
                <span style={{ fontSize: 14, color: "#7B7B7B", lineHeight: 1.6 }}>{step}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Test Summary */}
        <section style={{ marginBottom: 40 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: "#222222", marginBottom: 12 }}>
            Test Summary — 70 Tests
          </h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>File</th>
                <th>Tests</th>
                <th>Coverage Focus</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["ScannerManagerTests.cs", "22", "TWAIN init, scanner listing, scan flow"],
                ["WebSocketServerTests.cs", "18", "Connection handling, message routing"],
                ["CertificateTests.cs", "14", "TLS cert generation and trust install"],
                ["HealthMonitorTests.cs", "16", "Restart logic, cooldown, watchdog state"],
              ].map(([file, count, focus]) => (
                <tr key={file}>
                  <td style={{ fontFamily: "monospace", fontSize: 12 }}>{file}</td>
                  <td style={{ textAlign: "center", fontWeight: 700, color: "#10b981" }}>{count}</td>
                  <td>{focus}</td>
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
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 16,
            }}
          >
            {[
              ["Language", "C# / .NET 4.8"],
              ["Lines of Code", "~4,200"],
              ["Test Count", "70 (MSTest)"],
              ["WS Messages", "7 types"],
              ["Installer Actions", "7 automated steps"],
              ["Platforms", "Windows 10 / 11"],
              ["Scanner Protocol", "TWAIN via NTwain"],
              ["TLS", "Self-signed, auto-trusted"],
            ].map(([label, value]) => (
              <div
                key={label}
                style={{
                  background: "#F8F8F8",
                  borderRadius: 8,
                  padding: "16px",
                  border: "1px solid #E0E0E0",
                }}
              >
                <div style={{ fontSize: 11, color: "#7B7B7B", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>
                  {label}
                </div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#222222" }}>{value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Links */}
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <a
            href="https://github.com/Seanpesis/mdscan"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "#222222",
              color: "#ffffff",
              padding: "12px 24px",
              borderRadius: 8,
              textDecoration: "none",
              fontSize: 14,
              fontWeight: 600,
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#444444")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#222222")}
          >
            GitHub ↗
          </a>
          <button
            onClick={onClose}
            style={{
              background: "#F8F8F8",
              color: "#222222",
              padding: "12px 24px",
              borderRadius: 8,
              border: "1px solid #E0E0E0",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              transition: "background 0.2s",
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
