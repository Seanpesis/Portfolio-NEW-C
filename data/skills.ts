export interface Skill {
  name: string;
  level: number;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "AI & LLMs",
    skills: [
      { name: "Claude API", level: 97 },
      { name: "MCP Servers", level: 95 },
      { name: "LLM Integration", level: 95 },
      { name: "Prompt Engineering", level: 90 },
      { name: "RAG Pipelines", level: 88 },
      { name: "Document Parsing", level: 85 },
    ],
  },
  {
    title: "Languages",
    skills: [
      { name: "C#", level: 92 },
      { name: "TypeScript", level: 90 },
      { name: "JavaScript", level: 90 },
      { name: "Python", level: 88 },
      { name: "Java", level: 82 },
      { name: "SQL", level: 85 },
      { name: "C/C++", level: 72 },
      { name: "Kotlin", level: 70 },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "HTML/CSS", level: 98 },
      { name: "React", level: 95 },
      { name: "Next.js", level: 93 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Framer Motion", level: 85 },
      { name: "Angular", level: 78 },
      { name: "Vue.js", level: 75 },
      { name: "Flutter", level: 70 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: ".NET / ASP.NET Core", level: 92 },
      { name: "REST APIs", level: 95 },
      { name: "Node.js", level: 90 },
      { name: "WebSockets", level: 88 },
      { name: "Express.js", level: 85 },
      { name: "GraphQL", level: 75 },
      { name: "Blazor", level: 80 },
      { name: "Microservices", level: 82 },
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      { name: "Vercel", level: 95 },
      { name: "Docker", level: 90 },
      { name: "GitHub Actions", level: 88 },
      { name: "AWS", level: 85 },
      { name: "Kubernetes", level: 78 },
      { name: "Jenkins", level: 72 },
      { name: "GCP", level: 70 },
      { name: "Azure", level: 68 },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "Supabase", level: 92 },
      { name: "PostgreSQL", level: 90 },
      { name: "Firebase", level: 87 },
      { name: "SQLite", level: 88 },
      { name: "MongoDB", level: 88 },
      { name: "MySQL", level: 85 },
      { name: "Redis", level: 82 },
    ],
  },
];

export const techBelt = [
  "React", "Next.js", "TypeScript", "Python", "Node.js", "Docker",
  "PostgreSQL", "Supabase", "AWS", "Tailwind", "MongoDB", "Redis",
  "Kubernetes", "GitHub Actions", "Framer Motion", "Java", "Go",
  "GraphQL", "NestJS", "Firebase", "Vercel", "Linux", "Rust",
  "OpenCV", "MediaPipe", "C#", ".NET", "TWAIN", "WebSocket",
];
