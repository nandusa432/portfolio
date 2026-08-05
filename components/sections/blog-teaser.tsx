import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { SectionReveal } from "@/components/motion/section-reveal";
import { Badge } from "@/components/ui/badge";

export function BlogTeaser() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <section className="page-section" aria-labelledby="blog-teaser-heading">
      <div className="container-wide">
        <SectionReveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium tracking-[0.18em] text-primary uppercase">
                Writing
              </p>
              <h2
                id="blog-teaser-heading"
                className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
              >
                Notes on craft and systems.
              </h2>
            </div>
            <Link href="/blog" className="text-sm font-medium text-primary hover:underline">
              View all articles →
            </Link>
          </div>
        </SectionReveal>

        <div className="section-content grid gap-4 md:grid-cols-3">
          {posts.map((post, i) => (
            <SectionReveal key={post.slug} delay={i * 0.05}>
              <Link
                href={`/blog/${post.slug}`}
                className="surface block h-full rounded-3xl p-6 transition hover:border-primary/30"
              >
                <Badge variant="outline">{post.category}</Badge>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{post.description}</p>
                <p className="mt-4 text-xs text-muted-foreground">
                  {post.readingTime} · {new Date(post.date).toLocaleDateString()}
                </p>
              </Link>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
