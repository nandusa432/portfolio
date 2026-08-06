import type { Skill } from "@/types";

export const skills: Skill[] = [
  // Frontend
  { name: "React.js", category: "Frontend", years: 4, level: 92, icon: "react" },
  { name: "Next.js", category: "Frontend", years: 3, level: 88, icon: "next" },
  { name: "TypeScript", category: "Frontend", years: 3, level: 90, icon: "typescript" },
  { name: "Tailwind CSS", category: "Frontend", years: 2, level: 85, icon: "tailwind" },
  { name: "JavaScript", category: "Frontend", years: 4, level: 94, icon: "javascript" },
  { name: "Vite", category: "Frontend", years: 2, level: 78, icon: "vite" },
  { name: "Material UI", category: "Frontend", years: 3, level: 82, icon: "mui" },
  // Backend
  { name: "Node.js", category: "Backend", years: 4, level: 90, icon: "node" },
  { name: "REST APIs", category: "Backend", years: 4, level: 92, icon: "api" },
  { name: "Django", category: "Backend", years: 1, level: 65, icon: "django" },
  { name: "Socket.IO", category: "Backend", years: 2, level: 80, icon: "socket" },
  { name: "Nodemailer", category: "Backend", years: 2, level: 75, icon: "mail" },
  // Database
  { name: "PostgreSQL", category: "Database", years: 3, level: 85, icon: "postgres" },
  { name: "MongoDB", category: "Database", years: 2, level: 78, icon: "mongo" },
  { name: "MySQL / SQL", category: "Database", years: 4, level: 88, icon: "sql" },
  // Cloud
  { name: "AWS", category: "Cloud", years: 2, level: 72, icon: "aws" },
  { name: "Vercel", category: "Cloud", years: 2, level: 80, icon: "vercel" },
  // Tools
  { name: "Git", category: "Tools", years: 4, level: 90, icon: "git" },
  { name: "Cursor", category: "Tools", years: 2, level: 88, icon: "cursor" },
  { name: "PgAdmin", category: "Tools", years: 3, level: 75, icon: "db" },
  // AI / Others
  { name: "ChatGPT", category: "AI", years: 2, level: 88, icon: "openai" },
  { name: "Claude", category: "AI", years: 2, level: 85, icon: "claude" },
  { name: "Gemini", category: "AI", years: 1, level: 78, icon: "gemini" },
  { name: "Prompt Engineering", category: "AI", years: 2, level: 90, icon: "prompt" },
];

export const skillCategories = [
  "Frontend",
  "Backend",
  "Database",
  "Cloud",
  "Tools",
  "AI",
] as const;
