"use client";

import type { ReactNode } from "react";
import {
  Monitor,
  Server,
  Database,
  Cloud,
  Wrench,
  Sparkles,
} from "lucide-react";
import { skills, skillCategories } from "@/content/skills";
import { SectionReveal } from "@/components/motion/section-reveal";
import {
  SkillBrandIcon,
  categoryLabels,
} from "@/components/icons/skill-brand-icon";
import type { SkillCategory } from "@/types";

const icons: Record<SkillCategory, ReactNode> = {
  Frontend: <Monitor className="h-5 w-5" />,
  Backend: <Server className="h-5 w-5" />,
  Database: <Database className="h-5 w-5" />,
  Cloud: <Cloud className="h-5 w-5" />,
  Tools: <Wrench className="h-5 w-5" />,
  AI: <Sparkles className="h-5 w-5" />,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="page-section"
      aria-labelledby="skills-heading"
    >
      <div className="container-wide">
        <SectionReveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="inline-flex flex-col text-sm font-medium tracking-[0.18em] text-primary uppercase">
                Tech Stack
                <span
                  className="mt-2 h-px w-full max-w-[7rem] bg-primary/70"
                  aria-hidden
                />
              </p>
              <h2
                id="skills-heading"
                className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl"
              >
                Tools I use to ship reliable product experiences.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground lg:text-right">
              Explore the technologies I use to build modern, scalable and
              maintainable applications.
            </p>
          </div>
        </SectionReveal>

        <div className="section-content space-y-4">
          {skillCategories.map((category, catIndex) => {
            const items = skills.filter((s) => s.category === category);
            return (
              <SectionReveal key={category} delay={catIndex * 0.04}>
                <article className="skill-category-card rounded-2xl border border-border bg-card/70 p-5 backdrop-blur-sm transition duration-300 hover:border-primary/30 sm:p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      {icons[category]}
                    </span>
                    <h3 className="text-base font-semibold tracking-tight sm:text-lg">
                      {categoryLabels[category]}
                    </h3>
                  </div>

                  <ul className="flex flex-wrap gap-2.5">
                    {items.map((skill) => (
                      <li key={skill.name}>
                        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 py-1.5 pl-2.5 pr-1.5 text-sm transition hover:border-primary/30 hover:bg-muted">
                          <SkillBrandIcon id={skill.icon} className="h-4 w-4 shrink-0" />
                          <span className="font-medium text-foreground">
                            {skill.name}
                          </span>
                          <span className="rounded-full bg-background/80 px-2 py-0.5 text-[11px] text-muted-foreground">
                            {skill.years}+ yrs
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
