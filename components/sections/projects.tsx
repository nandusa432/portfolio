import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import { projects } from "@/content/projects";
import { SectionReveal } from "@/components/motion/section-reveal";
import { Badge } from "@/components/ui/badge";
import { ProjectImage } from "@/components/mockups/project-image";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="page-section"
      aria-labelledby="projects-heading"
    >
      <div className="container-wide">
        <SectionReveal>
          <p className="text-sm font-medium tracking-[0.18em] text-primary uppercase">
            Projects
          </p>
          <h2
            id="projects-heading"
            className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Case studies in architecture, product thinking, and delivery.
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Several engagements are NDA or company-owned. Case studies emphasize
            engineering decisions and contributions — not invented demos or public repos.
          </p>
        </SectionReveal>

        <div className="section-content grid gap-6 lg:grid-cols-2">
          {projects.map((project, i) => (
            <SectionReveal key={project.slug} delay={i * 0.06}>
              <Link
                href={`/projects/${project.slug}`}
                className="surface group block overflow-hidden rounded-3xl transition duration-300 hover:border-primary/30 hover:shadow-[0_30px_60px_-40px_var(--glow)]"
              >
                <div className="relative border-b border-border bg-muted/20 p-4 sm:p-5">
                  <ProjectImage
                    src={project.image}
                    alt={`${project.title} dashboard preview`}
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="private">
                      <Lock className="mr-1 h-3 w-3" />
                      Private Project
                    </Badge>
                    <Badge variant="outline">{project.category}</Badge>
                    <span className="text-xs text-muted-foreground">{project.year}</span>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight group-hover:text-primary">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {project.summary}
                  </p>
                  <p className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-foreground">
                    View case study
                    <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </p>
                </div>
              </Link>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
