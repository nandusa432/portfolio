"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { COMMON_IMAGES } from "@/lib/constants";

export function CommonSiteBackground() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const src =
    mounted && resolvedTheme === "dark"
      ? COMMON_IMAGES.dark
      : COMMON_IMAGES.light;

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-20 overflow-hidden"
      aria-hidden
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
        decoding="async"
      />
      <div className="absolute inset-0 bg-background/25 dark:bg-background/35" />
    </div>
  );
}
