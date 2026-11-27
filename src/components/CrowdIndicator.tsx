import { LEVEL_META, type CrowdLevel } from "@/lib/crowd";
import { cn } from "@/lib/utils";

export function CrowdBadge({ level, className }: { level: CrowdLevel; className?: string }) {
  const m = LEVEL_META[level];
  return (
    <span className={cn(m.cls, "inline-flex items-center gap-2 rounded-full border border-lvl bg-lvl-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-lvl", className)}>
      <span className="size-2 rounded-full bg-lvl animate-pulse-ring" />
      {m.label}
    </span>
  );
}

export function CrowdMeter({ level, occupancy }: { level: CrowdLevel; occupancy: number | null }) {
  const m = LEVEL_META[level];
  const pct = level === "UNKNOWN" || occupancy == null ? 0 : occupancy;
  return (
    <div className={m.cls}>
      <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
        <span>Occupancy</span>
        <span className="font-semibold text-lvl">{level === "UNKNOWN" ? "—" : `${occupancy}%`}</span>
      </div>
      <div className="h-2.5 rounded-full bg-muted overflow-hidden">
        <div className="h-full rounded-full bg-lvl transition-[width] duration-700 ease-out" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function CrowdRing({ level, occupancy }: { level: CrowdLevel; occupancy: number | null }) {
  const m = LEVEL_META[level];
  const pct = level === "UNKNOWN" || occupancy == null ? 0 : occupancy;
  const r = 70, c = 2 * Math.PI * r;
  return (
    <div className={cn(m.cls, "relative size-48")}>
      <svg viewBox="0 0 160 160" className="size-full -rotate-90">
        <circle cx="80" cy="80" r={r} fill="none" stroke="var(--muted)" strokeWidth="12" />
        <circle cx="80" cy="80" r={r} fill="none" stroke="var(--lvl)" strokeWidth="12" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c - (pct / 100) * c} style={{ transition: "stroke-dashoffset .8s ease" }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-4xl font-bold text-lvl">{level === "UNKNOWN" ? "?" : `${Math.round(pct)}%`}</span>
        <span className="text-xs uppercase tracking-widest text-muted-foreground">{m.label}</span>
      </div>
    </div>
  );
}

export function Legend() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {(Object.keys(LEVEL_META) as CrowdLevel[]).map((l) => (
        <div key={l} className={cn(LEVEL_META[l].cls, "glass rounded-2xl p-4 lift")}>
          <div className="flex items-center gap-2"><span className="size-3 rounded-full bg-lvl animate-pulse-ring" /><span className="font-display font-semibold text-lvl">{LEVEL_META[l].label}</span></div>
          <p className="mt-1 text-xs text-muted-foreground">{l === "LOW" ? "0–40% full" : l === "MODERATE" ? "41–70% full" : l === "HIGH" ? "Above 70% full" : "Missing or outdated (>30 min)"}</p>
        </div>
      ))}
    </div>
  );
}
