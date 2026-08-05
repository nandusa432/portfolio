"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  MapPin,
  Mouse,
} from "lucide-react";
import { SITE } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { MagneticButton, FadeIn } from "@/components/motion/section-reveal";
import { useTypewriter } from "@/hooks/use-typewriter";
import { HeroDashboardBackground } from "@/components/hero/hero-dashboard-background";
import { HeroStats } from "@/components/hero/hero-stats";
import { useSound } from "@/components/providers/sound-provider";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/social";

export function HeroSection() {
  const role = useTypewriter([...SITE.roles]);
  const { play } = useSound();

  return (
    <section
      id="home"
      className="relative z-[1] min-h-[100svh] overflow-hidden bg-background"
      aria-label="Hero"
    >
      <HeroDashboardBackground />

      <div className="container-wide relative z-10 flex min-h-[100svh] flex-col pt-24 pb-10 sm:pt-28 sm:pb-12">
        <div className="grid flex-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-6">
          <div className="max-w-xl lg:max-w-2xl">
            <FadeIn>
              <p className="hero-badge mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium tracking-[0.18em] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
                Portfolio · 2026
              </p>
            </FadeIn>

            <FadeIn delay={0.06}>
              <h1 className="text-5xl font-semibold tracking-[-0.04em] sm:text-6xl md:text-7xl lg:text-[4.5rem] lg:leading-[1.02]">
                <span className="text-gradient">{SITE.name}</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.12}>
              <p className="mt-5 min-h-[2rem] text-xl font-medium text-foreground sm:text-2xl">
                {role}
                <span className="ml-0.5 inline-block h-6 w-[2px] animate-pulse bg-primary align-middle" />
              </p>
            </FadeIn>

            <FadeIn delay={0.18}>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
                {SITE.description}
              </p>
            </FadeIn>

            <FadeIn delay={0.24}>
              <HeroStats className="mt-8" />
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <MagneticButton>
                  <Button
                    asChild
                    size="lg"
                    className="shadow-[0_12px_40px_-12px_var(--glow)]"
                    onClick={() => play("success")}
                  >
                    <a href="#contact">
                      Let&apos;s Build Something Amazing
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </Button>
                </MagneticButton>
                <MagneticButton>
                  <Button asChild variant="secondary" size="lg" className="hero-outline-btn">
                    <a href={SITE.resumePath} download onClick={() => play()}>
                      Download Resume
                      <ArrowDown className="h-4 w-4" />
                    </a>
                  </Button>
                </MagneticButton>
              </div>
            </FadeIn>
          </div>

          <div className="hidden lg:block" aria-hidden />
        </div>

        <FadeIn delay={0.36}>
          <div className="mt-8 flex flex-col gap-6 border-t border-border/50 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
              <Link
                href={SITE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-foreground"
                aria-label="GitHub"
              >
                <GitHubIcon className="h-4 w-4" /> GitHub
              </Link>
              <Link
                href={SITE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-foreground"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="h-4 w-4" /> LinkedIn
              </Link>
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2 transition hover:text-foreground"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" /> Email
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4" /> {SITE.location}
              </span>
            </div>

            <a
              href="#about"
              className="inline-flex items-center gap-2 text-xs text-muted-foreground transition hover:text-foreground"
            >
              <Mouse className="h-4 w-4" />
              Scroll to explore
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
