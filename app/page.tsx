import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { ExperienceSection } from "@/components/sections/experience";
import { SkillsSection } from "@/components/sections/skills";
import { ProjectsSection } from "@/components/sections/projects";
import { AISection } from "@/components/sections/ai";
import { ContactSection } from "@/components/sections/contact";
import { BlogTeaser } from "@/components/sections/blog-teaser";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <AISection />
      <BlogTeaser />
      <ContactSection />
    </>
  );
}
