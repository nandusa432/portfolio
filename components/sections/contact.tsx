"use client";

import { useState } from "react";
import { SITE } from "@/lib/constants";
import { SectionReveal } from "@/components/motion/section-reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import { useSound } from "@/components/providers/sound-provider";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/social";

export function ContactSection() {
  const { play } = useSound();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    play("success");
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="page-section"
      aria-labelledby="contact-heading"
    >
      <div className="container-narrow">
        <SectionReveal>
          <p className="text-sm font-medium tracking-[0.18em] text-primary uppercase">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Let&apos;s build something intentional.
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Open to full-time roles, collaborations, and thoughtful product conversations.
          </p>
        </SectionReveal>

        <div className="section-content grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:gap-10">
          <SectionReveal delay={0.08}>
            <ul className="space-y-4">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="surface flex items-center gap-3 rounded-2xl p-4 transition hover:border-primary/30"
                >
                  <Mail className="h-4 w-4 text-primary" />
                  <span className="text-sm">{SITE.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE.phoneRaw}`}
                  className="surface flex items-center gap-3 rounded-2xl p-4 transition hover:border-primary/30"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  <span className="text-sm">{SITE.phone}</span>
                </a>
              </li>
              <li>
                <Link
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="surface flex items-center gap-3 rounded-2xl p-4 transition hover:border-primary/30"
                >
                  <LinkedInIcon className="h-4 w-4 text-primary" />
                  <span className="text-sm">LinkedIn</span>
                </Link>
              </li>
              <li>
                <Link
                  href={SITE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="surface flex items-center gap-3 rounded-2xl p-4 transition hover:border-primary/30"
                >
                  <GitHubIcon className="h-4 w-4 text-primary" />
                  <span className="text-sm">GitHub</span>
                </Link>
              </li>
            </ul>
          </SectionReveal>

          <SectionReveal delay={0.12}>
            <form
              onSubmit={onSubmit}
              className="surface space-y-4 rounded-3xl p-6 sm:p-8"
              noValidate
            >
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium">
                  Name
                </label>
                <Input
                  id="name"
                  name="name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium">
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="What should we build?"
                  required
                />
              </div>
              {error && (
                <p className="text-sm text-red-500" role="alert">
                  {error}
                </p>
              )}
              <Button type="submit" size="lg" className="w-full sm:w-auto">
                Send via Email
              </Button>
              <p className="text-xs text-muted-foreground">
                Opens your mail client addressed to {SITE.email}. No backend required.
              </p>
            </form>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
