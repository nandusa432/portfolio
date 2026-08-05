import Image from "next/image";
import { cn } from "@/lib/utils";

export function ProjectImage({
  src,
  alt,
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm",
        className
      )}
    >
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={675}
        priority={priority}
        quality={90}
        className="h-auto w-full object-cover"
      />
    </div>
  );
}
