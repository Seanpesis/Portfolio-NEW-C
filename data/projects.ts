export type ProjectCategory =
  | "All"
  | "Web"
  | "Mobile"
  | "AI/CV"
  | "Desktop"
  | "DevOps"
  | "Systems"
  | "Windows"
  | "Other";

export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  category: ProjectCategory[];
  link: string;
  siteLink?: string;
  video?: string;
  downloadLink?: string;
  color: string;
  icon: string;
  image?: string;
  flagship?: boolean;
  hasModal?: boolean;
  privateRepo?: boolean;
}

export const projects: Project[] = [
  {
    id: 0,
    title: "CareerCoach AI",
    description:
      "Production SaaS that gives job seekers AI feedback grounded in their actual resume. RAG pipeline embeds the user's PDF and retrieves relevant context before every Claude response — preventing generic advice and delivering feedback about your specific document. Ships with paywall + auth end-to-end.",
    tech: ["Next.js 16", "TypeScript", "Claude 3.5 Sonnet", "Pinecone", "Clerk", "Stripe", "Vercel"],
    category: ["Web", "AI/CV"],
    link: "https://github.com/Seanpesis",
    siteLink: "https://careercoach-ai-omega.vercel.app/",
    color: "#6366f1",
    icon: "🚀",
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 18,
    title: "MdSignage",
    description:
      "AI-enhanced digital signage platform controlling 18 BrightSign players across Herzliya Medical Center, replacing a third-party SaaS dependency. LLM-powered ingestion pipeline parses Excel and scanned PDF shift rosters into structured schedule data, removing hours of weekly manual entry for operations staff.",
    tech: ["C#", ".NET 8", "ASP.NET Core", "Blazor", "PostgreSQL", "BrightSign API", "Claude API"],
    category: ["AI/CV", "Web"],
    link: "https://github.com/Seanpesis/MdSignage",
    color: "#0ea5e9",
    icon: "📺",
    hasModal: true,
    privateRepo: true,
  },
  {
    id: 19,
    title: "MdScan",
    description:
      "Bridges the browser–hardware gap by routing scan commands from any web app through a local Windows service directly to a physical TWAIN scanner — no browser plugin required.",
    tech: ["C#", ".NET 4.8", "TWAIN", "WebSocket", "WinForms", "MSTest"],
    category: ["Windows"],
    link: "https://github.com/Seanpesis/mdscan",
    color: "#10b981",
    icon: "🖨️",
    flagship: true,
    // No public screenshot — custom SVG icon renders instead
  },
  {
    id: 1,
    title: "MarryME",
    description:
      "A comprehensive wedding management platform for Israeli weddings with full Hebrew/RTL support, real-time features, WhatsApp bulk invitations, drag & drop seating, and budget tracking.",
    tech: ["Next.js 14", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Vercel"],
    category: ["Web"],
    link: "https://github.com/Seanpesis/MarryME",
    siteLink: "https://marry-me-pi.vercel.app",
    color: "#818cf8",
    icon: "💍",
    image: "https://images.unsplash.com/photo-1519741347686-c1e0aadf4611?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    title: "Marketplace App",
    description:
      "A location-based social commerce platform in Kotlin — real-time GPS product trading with MVVM architecture and Firebase Firestore synchronization.",
    tech: ["Kotlin", "MVVM", "Firebase Firestore", "GPS", "Android Jetpack"],
    category: ["Mobile"],
    link: "https://github.com/Seanpesis/MarketPlaceApp",
    video: "https://streamable.com/hr40wm",
    color: "#f97316",
    icon: "🛒",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    title: "ShelterGuard",
    description:
      "Maps nearby public shelters in Israel and scores route safety for drivers during security alerts, with vehicle-specific travel times.",
    tech: ["React", "Vite", "react-leaflet", "JavaScript", "CSS"],
    category: ["Web"],
    link: "https://github.com/Seanpesis/shelterguard",
    siteLink: "https://app--shelter-guard-6ba27339.base44.app/",
    color: "#22d3ee",
    icon: "🛡️",
    image: "https://i.postimg.cc/nz7bP5Xp/image.png",
  },
  {
    id: 4,
    title: "LifeLine",
    description:
      "Smart family management platform — 500+ beta users, two-way calendar sync, AI financial advisor, and SOS emergency alerts.",
    tech: ["React Native", "Node.js", "AWS S3", "MongoDB"],
    category: ["Mobile"],
    link: "https://github.com/Seanpesis/lifeline",
    color: "#c084fc",
    icon: "❤️",
    image: "https://i.postimg.cc/ZY6m8Zww/Chat-GPT-Image-Jun-29-2025-03-59-17-PM.png",
  },
  {
    id: 5,
    title: "TaskIT",
    description:
      "Hebrew task management WPF desktop app with full RTL support, offline SQLite storage, and a polished native UI via Entity Framework Core.",
    tech: ["C#", ".NET 8", "WPF", "XAML", "SQLite", "Entity Framework"],
    category: ["Desktop"],
    link: "https://github.com/Seanpesis/TaskIT",
    video: "https://www.kapwing.com/videos/686166b51a582c7957ff9621",
    downloadLink: "https://drive.google.com/file/d/1YArZc7dhfWa3THS4VK_ID4fiVBgMaX_L/view?usp=drive_link",
    color: "#239120",
    icon: "✅",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/8ffca1203_IMG_0071.jpg",
  },
  {
    id: 6,
    title: "Emoji Gesture App",
    description:
      "Real-time hand gesture to emoji converter using computer vision via webcam. Zero-latency AI response with MediaPipe hand tracking.",
    tech: ["Python", "OpenCV", "MediaPipe", "PyQt", "NumPy"],
    category: ["AI/CV"],
    link: "https://github.com/Seanpesis/emoji-gesture-app",
    video: "https://www.loom.com/share/f9ffbdcc44f7404d82adea40e3183047",
    color: "#fbbf24",
    icon: "✋",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/309bc4554_IMG_1666.jpg",
  },
  {
    id: 7,
    title: "Hand-Controlled Pong",
    description:
      "Pong game where paddles are controlled entirely through real-time hand gestures detected by webcam using MediaPipe Hands.",
    tech: ["Python", "OpenCV", "MediaPipe", "NumPy"],
    category: ["AI/CV"],
    link: "https://github.com/Seanpesis/Ping_Pong",
    color: "#22d3ee",
    icon: "🏓",
    image: "https://i.postimg.cc/qRJh493X/image.png",
  },
  {
    id: 8,
    title: "Hand Gesture Tic-Tac-Toe",
    description:
      "Tic-Tac-Toe played entirely through real-time hand gesture recognition — no keyboard or mouse required.",
    tech: ["Python", "OpenCV", "MediaPipe", "NumPy"],
    category: ["AI/CV"],
    link: "https://github.com/Seanpesis/tic_tac_toe",
    color: "#818cf8",
    icon: "❌",
    image: "https://i.postimg.cc/vBxBYbmn/image.png",
  },
  {
    id: 9,
    title: "Connect Four",
    description:
      "Full-stack online Connect Four with MySQL auth, real-time game state, Hebrew support, and complete win/draw logic.",
    tech: ["Node.js", "JavaScript", "MySQL", "HTML", "CSS"],
    category: ["Web"],
    link: "https://github.com/Seanpesis/ConnectFour",
    video: "https://www.kapwing.com/videos/68d44504e8a85cd0aa0e4d4b",
    color: "#f472b6",
    icon: "🔴",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/686123aa6866d6a54a85f85a/9b39930c5_image.png",
  },
  {
    id: 10,
    title: "Friendly Place",
    description:
      "Social platform for sharing personal experiences with real-time interactions and user-generated content management.",
    tech: ["React", "Node.js", "MongoDB"],
    category: ["Web"],
    link: "https://github.com/Seanpesis/friendly-place",
    siteLink: "https://friendlyplace.netlify.app/",
    color: "#34d399",
    icon: "🤝",
    image: "https://i.postimg.cc/jj1ZBQ9X/image.png",
  },
  {
    id: 11,
    title: "Movie Recommendations",
    description:
      "Discover personalized movie recommendations by ratings, genres, titles, and directors.",
    tech: ["React", "Axios", "CSS", "JavaScript"],
    category: ["Web"],
    link: "https://github.com/Seanpesis/movie-recommendations",
    siteLink: "https://movies-and-chills.netlify.app/",
    color: "#e11d48",
    icon: "🎬",
    image: "https://i.postimg.cc/8CWB7Qc2/image.png",
  },
  {
    id: 12,
    title: "DevSecOps App",
    description:
      "Integrates Jenkins, Kubernetes, and Slack for secure automated CI/CD with Prometheus/Grafana monitoring.",
    tech: ["Jenkins", "Kubernetes", "Docker", "Helm", "Prometheus", "Grafana", "Node.js"],
    category: ["DevOps"],
    link: "https://github.com/Seanpesis/devsecops-app",
    color: "#f59e0b",
    icon: "🔐",
    image: "https://i.postimg.cc/7Y0xtKCx/image.png",
  },
  {
    id: 13,
    title: "DevOps Project",
    description:
      "Automates CI/CD pipelines, manages infrastructure with Terraform, and deploys via Docker and Kubernetes on AWS.",
    tech: ["Terraform", "Docker", "Kubernetes", "AWS", "CI/CD"],
    category: ["DevOps"],
    link: "https://github.com/Seanpesis/devops-portfolio-project",
    color: "#ff9900",
    icon: "☁️",
    image: "https://i.postimg.cc/rwHqZ78Y/image.png",
  },
  {
    id: 14,
    title: "SmartCart",
    description:
      "Shopping cart system in Java with MVC architecture, Strategy Pattern, serialization, and full JUnit unit testing.",
    tech: ["Java", "JUnit", "MVC", "Design Patterns", "Serialization"],
    category: ["Other"],
    link: "https://github.com/Seanpesis/SmartCart",
    color: "#007396",
    icon: "🛍️",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 15,
    title: "WSL2 Task Manager",
    description:
      "Linux task manager using System V semaphores to synchronize multiple processes and safely manage shared resources.",
    tech: ["C", "GCC", "Linux", "WSL2", "System V Semaphores"],
    category: ["Systems"],
    link: "https://github.com/Seanpesis/task-manager-wsl2",
    color: "#64748b",
    icon: "⚙️",
    image: "https://i.postimg.cc/FRknKLvZ/image.png",
  },
  {
    id: 16,
    title: "Pactroll",
    description:
      "Pac-Man inspired Android game with unique gameplay twists, smooth animations, and touch controls.",
    tech: ["Kotlin", "Android Studio", "Android"],
    category: ["Mobile"],
    link: "https://github.com/Seanpesis/pactroll",
    color: "#eab308",
    icon: "👾",
    image: "https://i.postimg.cc/hPhhtL3x/image.png",
  },
  {
    id: 17,
    title: "Tetris Game",
    description:
      "Classic Tetris for iPad in Swift with responsive touch controls and smooth animations.",
    tech: ["Swift", "Xcode", "iOS"],
    category: ["Mobile"],
    link: "https://github.com/Seanpesis",
    color: "#f97316",
    icon: "🎮",
    image: "https://i.postimg.cc/RFBhG2dx/image.png",
  },
];

export const categories: ProjectCategory[] = [
  "All", "Web", "Mobile", "AI/CV", "DevOps", "Desktop", "Systems", "Windows", "Other",
];
