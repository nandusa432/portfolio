import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { Badge } from "@/components/ui/badge";
import { SectionReveal } from "@/components/motion/section-reveal";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Essays on React, Node.js, AI-assisted development, architecture, and performance.",
};

const categories = ["All", "React", "Node", "AI", "Architecture", "Performance"] as const;

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const active = category ?? "All";
  const posts = getAllPosts().filter(
    (post) => active === "All" || post.category === active
  );

  return (
    <div className="page-section pt-24">
      <div className="container-narrow">
        <SectionReveal>
          <p className="text-sm font-medium tracking-[0.18em] text-primary uppercase">
            Blog
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Writing on engineering craft.
          </h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Short, practical notes from building production systems with React, Node,
            and AI-assisted workflows.
          </p>
        </SectionReveal>

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Link
              key={cat}
              href={cat === "All" ? "/blog" : `/blog?category=${cat}`}
              className={`rounded-full border px-3 py-1.5 text-xs transition ${
                active === cat
                  ? "border-primary/40 bg-primary/10 text-primary"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </Link>
          ))}
        </div>

        <div className="section-content grid gap-4">
          {posts.map((post, i) => (
            <SectionReveal key={post.slug} delay={i * 0.04}>
              <Link
                href={`/blog/${post.slug}`}
                className="surface block rounded-3xl p-6 transition hover:border-primary/30"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline">{post.category}</Badge>
                  <span className="text-xs text-muted-foreground">
                    {post.readingTime}
                  </span>
                  <time className="text-xs text-muted-foreground">
                    {new Date(post.date).toLocaleDateString()}
                  </time>
                </div>
                <h2 className="mt-3 text-xl font-semibold tracking-tight">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">{post.description}</p>
              </Link>
            </SectionReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
