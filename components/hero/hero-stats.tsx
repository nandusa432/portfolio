"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { Code2, Layers, Rocket, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const heroStats = [
  { label: "Years Experience", value: 4, suffix: "+", icon: Code2, color: "text-primary" },
  { label: "Projects Delivered", value: 20, suffix: "+", icon: Rocket, color: "text-secondary" },
  { label: "Technologies", value: 15, suffix: "+", icon: Layers, color: "text-accent" },
  { label: "Commitment", value: 100, suffix: "%", icon: Users, color: "text-secondary" },
];

function StatValue({ value, suffix }: { value: number; suffix: string }) {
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
    const total = 36;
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

export function HeroStats({ className }: { className?: string }) {
  return (
    <div className={cn("grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4", className)}>
      {heroStats.map((stat) => (
        <motion.div
          key={stat.label}
          className="hero-stat-card rounded-2xl p-4"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <stat.icon className={cn("h-5 w-5", stat.color)} aria-hidden />
          <p className="mt-3 text-2xl font-semibold tracking-tight">
            <StatValue value={stat.value} suffix={stat.suffix} />
          </p>
          <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
