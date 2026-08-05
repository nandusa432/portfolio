import Link from "next/link";
import {
  Bot,
  Sparkles,
  TerminalSquare,
  Zap,
  MessageSquareCode,
} from "lucide-react";
import { SectionReveal } from "@/components/motion/section-reveal";

const tools = [
  {
    name: "Prompt Engineering",
    detail: "Clear constraints, trade-offs, and verification loops.",
    icon: MessageSquareCode,
  },
  {
    name: "Cursor",
    detail: "IDE-native agents for refactors, tests, and exploration.",
    icon: TerminalSquare,
  },
  {
    name: "Claude",
    detail: "Deep reasoning for architecture and careful code review.",
    icon: Bot,
  },
  {
    name: "ChatGPT",
    detail: "Fast ideation, documentation drafts, and debugging partners.",
    icon: Sparkles,
  },
  {
    name: "Gemini",
    detail: "Additional perspective for research and multimodal context.",
    icon: Zap,
  },
];

export function AISection() {
  return (
    <section id="ai" className="page-section" aria-labelledby="ai-heading">
      <div className="container-narrow">
        <SectionReveal>
          <p className="text-sm font-medium tracking-[0.18em] text-primary uppercase">
            AI Craft
          </p>
          <h2
            id="ai-heading"
            className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            AI as a multiplier — judgment stays human.
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            I use AI-assisted development to accelerate debugging, documentation,
            and iteration. The bar does not change: if I cannot explain the change,
            it does not ship.
          </p>
        </SectionReveal>

        <div className="section-content grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool, i) => (
            <SectionReveal key={tool.name} delay={i * 0.05}>
              <article className="surface h-full rounded-3xl p-5 transition hover:border-primary/30">
                <tool.icon className="h-5 w-5 text-primary" />
                <h3 className="mt-4 font-semibold">{tool.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{tool.detail}</p>
              </article>
            </SectionReveal>
          ))}
          <SectionReveal delay={0.25}>
            <article className="surface flex h-full flex-col justify-between rounded-3xl bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 p-5">
              <div>
                <h3 className="font-semibold">How it accelerates delivery</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Faster first drafts, broader edge-case exploration, and clearer
                  docs — paired with human review for architecture and security.
                </p>
              </div>
              <Link
                href="/blog/prompt-engineering-for-shipping-software"
                className="mt-6 text-sm font-medium text-primary hover:underline"
              >
                Read the essay →
              </Link>
            </article>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
