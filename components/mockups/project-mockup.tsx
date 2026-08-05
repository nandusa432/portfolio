import { cn } from "@/lib/utils";

export function ProjectMockup({
  slug,
  accent,
  className,
}: {
  slug: string;
  accent: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-card shadow-sm",
        className
      )}
    >
      <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        <span className="ml-3 h-2 w-24 rounded-full bg-muted" />
      </div>
      <div className="grid min-h-[180px] grid-cols-[72px_1fr] sm:min-h-[210px]">
        <aside className="border-r border-border bg-muted/50 p-3">
          <div className="mb-3 h-6 w-6 rounded-lg" style={{ background: accent }} />
          <div className="space-y-2">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-2 rounded-full bg-border" />
            ))}
          </div>
        </aside>
        <div className="p-4">
          {slug === "mental-health-platform" && <MentalHealthUI accent={accent} />}
          {slug === "hrms" && <HrmsUI accent={accent} />}
          {slug === "lms" && <LmsUI accent={accent} />}
          {slug === "realtime-notifications" && <NotifyUI accent={accent} />}
        </div>
      </div>
    </div>
  );
}

function MentalHealthUI({ accent }: { accent: string }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="h-3 w-28 rounded-full bg-foreground/80" />
        <div className="h-6 w-20 rounded-full" style={{ background: accent, opacity: 0.85 }} />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-border p-3">
          <div className="h-2 w-16 rounded-full bg-muted-foreground/40" />
          <div className="mt-3 space-y-2">
            <div className="h-8 rounded-lg bg-muted" />
            <div className="h-8 rounded-lg bg-muted" />
          </div>
        </div>
        <div className="rounded-xl border border-border p-3">
          <div className="h-2 w-20 rounded-full bg-muted-foreground/40" />
          <div className="mt-3 flex gap-2">
            <div className="h-14 flex-1 rounded-lg bg-muted" />
            <div className="h-14 flex-1 rounded-lg" style={{ background: `${accent}33` }} />
          </div>
        </div>
      </div>
      <div className="rounded-xl border border-border p-3">
        <div className="mb-2 flex gap-2">
          <div className="h-6 w-6 rounded-full bg-muted" />
          <div className="h-2 w-32 self-center rounded-full bg-muted" />
        </div>
        <div className="h-2 w-full rounded-full bg-muted" />
        <div className="mt-1.5 h-2 w-2/3 rounded-full bg-muted" />
      </div>
    </div>
  );
}

function HrmsUI({ accent }: { accent: string }) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2">
        {[1, 2, 3].map((n) => (
          <div key={n} className="rounded-xl border border-border p-3">
            <div className="h-2 w-10 rounded-full bg-muted" />
            <div
              className="mt-2 h-5 w-12 rounded-md"
              style={{ background: n === 1 ? accent : undefined }}
            />
          </div>
        ))}
      </div>
      <div className="overflow-hidden rounded-xl border border-border">
        <div className="grid grid-cols-4 gap-2 border-b border-border bg-muted/40 px-3 py-2">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-2 rounded-full bg-muted-foreground/30" />
          ))}
        </div>
        {[1, 2, 3].map((row) => (
          <div key={row} className="grid grid-cols-4 gap-2 border-b border-border px-3 py-2.5 last:border-0">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-2 rounded-full bg-muted" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function LmsUI({ accent }: { accent: string }) {
  return (
    <div className="space-y-3">
      <div className="h-20 rounded-xl" style={{ background: `linear-gradient(135deg, ${accent}55, transparent)` }} />
      <div className="grid grid-cols-3 gap-2">
        {[1, 2, 3].map((n) => (
          <div key={n} className="rounded-xl border border-border p-2">
            <div className="h-10 rounded-lg bg-muted" />
            <div className="mt-2 h-2 w-full rounded-full bg-muted" />
            <div className="mt-1 h-1.5 w-2/3 rounded-full bg-muted" />
          </div>
        ))}
      </div>
    </div>
  );
}

function NotifyUI({ accent }: { accent: string }) {
  return (
    <div className="space-y-2">
      {[1, 2, 3, 4].map((n) => (
        <div
          key={n}
          className="flex items-center gap-3 rounded-xl border border-border px-3 py-2.5"
        >
          <div
            className="h-8 w-8 rounded-full"
            style={{ background: n === 1 ? accent : `${accent}33` }}
          />
          <div className="flex-1">
            <div className="h-2 w-1/2 rounded-full bg-foreground/70" />
            <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-muted" />
          </div>
          <div className="h-1.5 w-8 rounded-full bg-muted" />
        </div>
      ))}
    </div>
  );
}
