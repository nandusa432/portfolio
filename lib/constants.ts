export const SITE = {
  name: "Nandu Darshan",
  title: "Nandu Darshan — Full Stack Engineer",
  description:
    "I build scalable, high-performance web applications with exceptional user experiences.",
  url: "https://nandusa.dev",
  email: "nandusa432@gmail.com",
  phone: "+91 7994362279",
  phoneRaw: "7994362279",
  location: "Trivandrum, India",
  github: "https://github.com/nandusa432",
  githubUser: "nandusa432",
  linkedin: "https://www.linkedin.com/in/nandu-s-a-18230b1b4/",
  resumePath: "/resume/NANDU_DARSHAN%20RESUME.pdf",
  heroImages: {
    light: "/images/light-dashboard.png",
    dark: "/images/dark-dashboard.png",
  },
  commonImages: {
    light: "/images/light-common.png",
    dark: "/images/dark-common.png",
  },
  roles: [
    "Full Stack Engineer",
    "Software Engineer",
    "React Developer",
    "Node.js Developer",
    "Prompt Engineer",
  ],
} as const;

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#ai", label: "AI" },
  { href: "#contact", label: "Contact" },
] as const;

export const HERO_IMAGES = SITE.heroImages;
export const COMMON_IMAGES = SITE.commonImages;
