import { HERO_IMAGES } from "@/lib/constants";

export function HeroDashboardBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Both images in DOM — CSS theme class avoids missing logo on refresh */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={HERO_IMAGES.light}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[right_center] lg:object-[68%_center] dark:hidden"
        decoding="async"
        fetchPriority="high"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={HERO_IMAGES.dark}
        alt=""
        className="absolute inset-0 hidden h-full w-full object-cover object-[right_center] lg:object-[68%_center] dark:block"
        decoding="async"
        fetchPriority="high"
      />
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
