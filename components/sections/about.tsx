import { SectionReveal } from "@/components/motion/section-reveal";

export function AboutSection() {
  return (
    <section id="about" className="page-section" aria-labelledby="about-heading">
      <div className="container-narrow">
        <SectionReveal>
          <p className="text-sm font-medium tracking-[0.18em] text-primary uppercase">
            About
          </p>
          <h2
            id="about-heading"
            className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
          >
            Engineering with product taste — from pixels to production systems.
          </h2>
        </SectionReveal>

        <div className="section-content grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:gap-10">
          <SectionReveal delay={0.08}>
            <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                I am a Full Stack Engineer with 4+ years of experience building and
                optimizing web applications across frontend, backend, and the
                connective tissue that makes products feel fast and trustworthy.
              </p>
              <p>
                At iLearningEngines, I spent years shipping UI, APIs, and SQL-backed
                features for a production Learning Management System — collaborating
                with architects, product owners, and QA inside Agile delivery. At AAI
                Solutions, I stepped further into leadership: planning work, reviewing
                code, guiding teammates, and pairing with designers while delivering
                scalable LMS experiences under real timelines.
              </p>
              <p>
                I care about problem solving that compounds — reusable components,
                clean API boundaries, and systems that stay maintainable as teams
                grow. I also work with AI-assisted development daily: prompt
                engineering with Cursor, Claude, ChatGPT, and Gemini to accelerate
                debugging, documentation, and iteration — without outsourcing
                engineering judgment.
              </p>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.14}>
            <dl className="surface grid gap-6 rounded-3xl p-6 sm:p-8">
              {[
                { label: "Experience", value: "4+ years" },
                { label: "Focus", value: "Full Stack · Product UI" },
                { label: "Strengths", value: "React · Node · SQL · APIs" },
                { label: "Working style", value: "Agile · Collaborative" },
                { label: "Location", value: "Trivandrum, India" },
              ].map((item) => (
                <div key={item.label}>
                  <dt className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-lg font-medium text-foreground">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
