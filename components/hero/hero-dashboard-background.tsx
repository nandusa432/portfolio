"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { HERO_IMAGES } from "@/lib/constants";

export function HeroDashboardBackground() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const src =
    mounted && resolvedTheme === "dark"
      ? HERO_IMAGES.dark
      : HERO_IMAGES.light;

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Native img keeps full PNG sharpness — Next/Image optimization was softening the laptop */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[right_center] lg:object-[68%_center]"
        decoding="async"
        fetchPriority="high"
      />
      {/* Fade only the left text column — keep the laptop side untouched */}
      <div
        className="absolute inset-y-0 left-0 w-full max-w-[58%] bg-gradient-to-r from-background/90 via-background/55 to-transparent dark:from-background/94 dark:via-background/60"
        aria-hidden
      />
      <div
        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background to-transparent"
        aria-hidden
      />
    </div>
  );
}
