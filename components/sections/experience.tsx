"use client";

import { experience } from "@/content/experience";
import { SectionReveal } from "@/components/motion/section-reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="page-section"
      aria-labelledby="experience-heading"
    >
      <div className="container-narrow">
        <SectionReveal>
          <p className="text-sm font-medium tracking-[0.18em] text-primary uppercase">
            Experience
          </p>
          <h2
            id="experience-heading"
            className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            A timeline of shipping, mentoring, and systems thinking.
          </h2>
        </SectionReveal>

        <div className="section-content relative">
          <div
            className="absolute top-2 bottom-2 left-[11px] w-px bg-border md:left-[15px]"
            aria-hidden
          />
          <Accordion type="single" collapsible defaultValue="aai" className="space-y-4">
            {experience.map((job, i) => (
              <SectionReveal key={job.id} delay={i * 0.06}>
                <div className="relative pl-10 md:pl-12">
                  <span
                    className="absolute top-6 left-0 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-card md:h-8 md:w-8"
                    aria-hidden
                  >
                    <span className="h-2 w-2 rounded-full bg-primary" />
                  </span>
                  <AccordionItem
                    value={job.id}
                    className="surface overflow-hidden rounded-3xl border px-5 md:px-6"
                  >
                    <AccordionTrigger className="hover:no-underline">
                      <div className="pr-4 text-left">
                        <p className="text-base font-semibold sm:text-lg">
                          {job.role}
                        </p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {job.company} · {job.start} – {job.end}
                        </p>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="grid gap-6 pb-2 md:grid-cols-3">
                        <div className="md:col-span-2">
                          <h3 className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
                            Responsibilities
                          </h3>
                          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                            {job.responsibilities.map((item) => (
                              <li key={item} className="flex gap-2">
                                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="space-y-6">
                          <div>
                            <h3 className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
                              Technologies
                            </h3>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {job.technologies.map((tech) => (
                                <Badge key={tech} variant="outline">
                                  {tech}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div>
                            <h3 className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
                              Achievements
                            </h3>
                            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                              {job.achievements.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </div>
              </SectionReveal>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
