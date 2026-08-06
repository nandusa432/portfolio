"use client";

import { COMMON_IMAGES } from "@/lib/constants";

export function CommonSiteBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-20 overflow-hidden"
      aria-hidden
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={COMMON_IMAGES.light}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center dark:hidden"
        decoding="async"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={COMMON_IMAGES.dark}
        alt=""
        className="absolute inset-0 hidden h-full w-full object-cover object-center dark:block"
        decoding="async"
      />
      <div className="absolute inset-0 bg-background/25 dark:bg-background/35" />
    </div>
  );
}
