export interface WorkExperience {
  id: number;
  role: string;
  company: string;
  period: string;
  bullets: string[];
  skills: string[];
}

export const workExperience: WorkExperience[] = [
  {
    id: 1,
    role: "Full-Stack & AI Software Engineer",
    company: "Herzliya Medical Center",
    period: "Apr 2026 – Present",
    bullets: [
      "Designed and shipped LLM-powered automation workflows using Claude and MCP servers to ingest unstructured hospital documents (Excel rosters, scanned PDFs) into structured operational data, eliminating multi-hour weekly manual entry.",
      "Built backend services and real-time APIs in C# / .NET with a WebSocket architecture for live document and signage workflows; measurably reduced end-to-end latency on internal tools.",
      "Collaborate directly with clinical and operations staff to translate ambiguous workflow problems into reliable, low-maintenance AI-assisted tooling.",
    ],
    skills: ["Claude API", "MCP Servers", "C# / .NET", "WebSockets", "LLM Integration"],
  },
  {
    id: 2,
    role: "Full Stack Engineer",
    company: "Herzliya Medical Center",
    period: "Aug 2025 – Apr 2026",
    bullets: [
      "Led development of an internal enterprise platform adopted across 10+ hospital departments, owning architecture, CI/CD, and incident response end-to-end.",
      "Architected cloud-native services with React, Node.js, Docker, and Kubernetes; maintained high availability for real-time clinical-adjacent workflows.",
      "Established debugging and on-call runbooks that materially cut incident-resolution time for the team.",
    ],
    skills: ["React", "Node.js", "Docker", "Kubernetes", "CI/CD"],
  },
  {
    id: 3,
    role: "IT Systems Specialist",
    company: "Herzliya Medical Center",
    period: "Jan 2021 – Aug 2025",
    bullets: [
      "Automated software deployments, patching, and user onboarding/offboarding via custom scripting across 450+ network endpoints; administered Active Directory, MFA, and access controls.",
      "Authored SOPs, runbooks, and an internal knowledge base that became reference material for IT and engineering onboarding.",
    ],
    skills: ["Active Directory", "PowerShell", "Network Admin", "Scripting", "MFA"],
  },
];
