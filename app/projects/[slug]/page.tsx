import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Lock, ArrowLeft } from "lucide-react";
import { getAllProjectSlugs, getProject } from "@/content/projects";
import { Badge } from "@/components/ui/badge";
import { ProjectImage } from "@/components/mockups/project-image";
import { SectionReveal } from "@/components/motion/section-reveal";

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <article className="page-section pt-24 pb-16">
      <div className="container-narrow">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to projects
        </Link>

        <SectionReveal>
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <Badge variant="private">
              <Lock className="mr-1 h-3 w-3" />
              Private Project
            </Badge>
            <Badge variant="outline">{project.category}</Badge>
            <span className="text-xs text-muted-foreground">{project.year}</span>
          </div>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            {project.tagline}
          </p>
        </SectionReveal>

        <SectionReveal delay={0.08}>
          <div className="mt-8">
            <ProjectImage
              src={project.image}
              alt={`${project.title} hero preview`}
              priority
            />
          </div>
        </SectionReveal>

        <div className="mt-6 rounded-2xl border border-amber-500/20 bg-amber-500/5 px-4 py-3 text-sm text-amber-700 dark:text-amber-300">
          Source code available upon request (subject to permissions). This work was
          delivered under NDA or company ownership — no public demo or repository links.
        </div>

        <div className="section-content space-y-10">
          <CaseBlock title="Overview" body={project.overview} />
          <CaseBlock title="Business problem" body={project.problem} />
          <CaseBlock title="Solution" body={project.solution} />

          <section>
            <h2 className="text-2xl font-semibold tracking-tight">Features</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {project.features.map((feature) => (
                <div key={feature.title} className="surface rounded-2xl p-5">
                  <h3 className="font-medium">{feature.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold tracking-tight">Architecture</h2>
            <div className="surface mt-6 overflow-hidden rounded-3xl p-6">
              <ArchitectureDiagram title={project.title} layers={project.architecture} accent={project.accent} />
              <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
                {project.architecture.map((layer) => (
                  <li key={layer} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    {layer}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold tracking-tight">Tech stack</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <Badge key={tech} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>
          </section>

          <ListBlock title="Development challenges" items={project.challenges} />
          <ListBlock title="My contributions" items={project.contributions} />
          <ListBlock title="Results & impact" items={project.results} />

          <section>
            <h2 className="text-2xl font-semibold tracking-tight">Gallery</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {project.gallery.map((image) => (
                <ProjectImage
                  key={image}
                  src={image}
                  alt={`${project.title} interface preview`}
                />
              ))}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              UI reconstructions for portfolio storytelling. Proprietary assets
              are not shown.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}

function CaseBlock({ title, body }: { title: string; body: string }) {
  return (
    <section>
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-4 text-base leading-relaxed text-muted-foreground">{body}</p>
    </section>
  );
}

function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      <ul className="mt-4 space-y-3 text-muted-foreground">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ArchitectureDiagram({
  title,
  layers,
  accent,
}: {
  title: string;
  layers: string[];
  accent: string;
}) {
  const nodes = [
    { label: "Clients", sub: "Web · Dashboards" },
    { label: "API Layer", sub: "REST · Auth · Validation" },
    { label: "Realtime / Jobs", sub: "Sockets · Schedulers" },
    { label: "Data", sub: "SQL · Stores · Logs" },
  ];

  return (
    <div aria-label={`Architecture overview for ${title}`}>
      <div className="grid gap-3 sm:grid-cols-4">
        {nodes.map((node, i) => (
          <div
            key={node.label}
            className="rounded-2xl border border-border bg-muted/40 p-4 text-center"
            style={{
              boxShadow:
                i === 1 ? `0 0 0 1px ${accent}44, 0 12px 30px -18px ${accent}` : undefined,
            }}
          >
            <p className="text-sm font-medium">{node.label}</p>
            <p className="mt-1 text-xs text-muted-foreground">{node.sub}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">
        High-level topology · {layers.length} documented concerns
      </p>
    </div>
  );
}
