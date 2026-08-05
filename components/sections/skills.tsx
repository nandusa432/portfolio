"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";
import {
  Code2,
  Database,
  Cloud,
  Wrench,
  Sparkles,
  Server,
} from "lucide-react";
import { skills, skillCategories } from "@/content/skills";
import { SectionReveal } from "@/components/motion/section-reveal";
import type { SkillCategory } from "@/types";
import { cn } from "@/lib/utils";

const icons: Record<SkillCategory, ReactNode> = {
  Frontend: <Code2 className="h-4 w-4" />,
  Backend: <Server className="h-4 w-4" />,
  Database: <Database className="h-4 w-4" />,
  Cloud: <Cloud className="h-4 w-4" />,
  Tools: <Wrench className="h-4 w-4" />,
  AI: <Sparkles className="h-4 w-4" />,
};

function SkillBar({ level, delay }: { level: number; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();

  return (
    <div ref={ref} className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
        initial={{ width: 0 }}
        animate={{ width: inView || reduce ? `${level}%` : 0 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="page-section" aria-labelledby="skills-heading">
      <div className="container-wide">
        <SectionReveal>
          <p className="text-sm font-medium tracking-[0.18em] text-primary uppercase">
            Tech Stack
          </p>
          <h2
            id="skills-heading"
            className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Tools I use to ship reliable product experiences.
          </h2>
        </SectionReveal>

        <div className="section-content space-y-8">
          {skillCategories.map((category, catIndex) => {
            const items = skills.filter((s) => s.category === category);
            return (
              <SectionReveal key={category} delay={catIndex * 0.04}>
                <div>
                  <div className="mb-5 flex items-center gap-2 text-sm font-medium">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-primary">
                      {icons[category]}
                    </span>
                    {category}
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {items.map((skill, i) => (
                      <article
                        key={skill.name}
                        className={cn(
                          "surface group rounded-2xl p-4 transition duration-300",
                          "hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_20px_40px_-28px_var(--glow)]"
                        )}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="font-medium">{skill.name}</h3>
                          <span className="text-xs text-muted-foreground">
                            {skill.years}+ yrs
                          </span>
                        </div>
                        <SkillBar level={skill.level} delay={0.05 + i * 0.03} />
                      </article>
                    ))}
                  </div>
                </div>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
