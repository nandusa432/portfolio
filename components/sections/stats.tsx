"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SectionReveal } from "@/components/motion/section-reveal";

const stats = [
  { label: "Years experience", value: 4, suffix: "+" },
  { label: "Companies", value: 2, suffix: "" },
  { label: "Case studies", value: 4, suffix: "" },
  { label: "Core skills", value: 24, suffix: "+" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    let frame = 0;
    const total = 40;
    const tick = () => {
      frame += 1;
      setDisplay(Math.round((value * frame) / total));
      if (frame < total) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, value, reduce]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  return (
    <section className="page-section !py-10 md:!py-12" aria-label="Statistics">
      <div className="container-wide">
        <SectionReveal>
          <div className="surface grid grid-cols-2 gap-px overflow-hidden rounded-3xl border md:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-card px-6 py-8 text-center md:px-8"
              >
                <motion.p className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </motion.p>
                <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
