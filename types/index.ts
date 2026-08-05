export type SkillCategory =
  | "Frontend"
  | "Backend"
  | "Database"
  | "Cloud"
  | "Tools"
  | "AI";

export interface Skill {
  name: string;
  category: SkillCategory;
  years: number;
  level: number;
  icon: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  start: string;
  end: string;
  location?: string;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  image: string;
  gallery: string[];
  summary: string;
  overview: string;
  problem: string;
  solution: string;
  features: ProjectFeature[];
  architecture: string[];
  techStack: string[];
  challenges: string[];
  contributions: string[];
  results: string[];
  accent: string;
  year: string;
  category: string;
}

export interface BlogFrontmatter {
  title: string;
  description: string;
  date: string;
  category: "React" | "Node" | "AI" | "Architecture" | "Performance";
  readingTime: string;
  tags: string[];
}

export interface BlogPost extends BlogFrontmatter {
  slug: string;
  content: string;
}
