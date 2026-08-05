import Link from "next/link";
import { SITE } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-10">
      <div className="container-wide flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium">{SITE.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Full Stack Engineer · {SITE.location}
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <Link href={SITE.github} className="hover:text-foreground" target="_blank" rel="noreferrer">
            GitHub
          </Link>
          <Link href={SITE.linkedin} className="hover:text-foreground" target="_blank" rel="noreferrer">
            LinkedIn
          </Link>
          <a href={`mailto:${SITE.email}`} className="hover:text-foreground">
            Email
          </a>
          <Link href="/blog" className="hover:text-foreground">
            Blog
          </Link>
        </div>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} {SITE.name}. Built with intention.
        </p>
      </div>
    </footer>
  );
}
