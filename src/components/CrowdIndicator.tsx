import { LEVEL_META, type CrowdLevel } from "@/lib/crowd";
import { cn } from "@/lib/utils";

export function LevelPill({ level, className }: { level: CrowdLevel; className?: string }) {
  return (
    <span className={cn(LEVEL_META[level].cls, "inline-flex items-center gap-1.5 rounded-full bg-lvl-soft px-2.5 py-1 text-xs font-semibold text-lvl", className)}>
      <span className="size-1.5 rounded-full bg-lvl" />
      {LEVEL_META[level].label}
    </span>
  );
}

/** Three-step scale: Low · Moderate · High. Unknown leaves all steps empty. */
export function LevelScale({ level, className }: { level: CrowdLevel; className?: string }) {
  const idx = level === "LOW" ? 0 : level === "MODERATE" ? 1 : level === "HIGH" ? 2 : -1;
  return (
    <div className={cn(LEVEL_META[level].cls, "flex gap-1", className)} aria-label={`Level ${LEVEL_META[level].label}`}>
      {[0, 1, 2].map((i) => (
        <span key={i} className={cn("h-1.5 flex-1 rounded-full transition-colors duration-500", i <= idx ? "bg-lvl" : "bg-muted")} />
      ))}
    </div>
  );
}
