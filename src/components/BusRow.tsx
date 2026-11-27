import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useBuses, timeAgo, type Bus } from "@/lib/bus-store";
import { LevelPill } from "./CrowdIndicator";

export function RouteSign({ number, size = "md" }: { number: string; size?: "md" | "lg" }) {
  return (
    <span className={size === "lg" ? "grid h-20 min-w-20 place-items-center rounded-2xl bg-ink px-4 font-display text-4xl font-bold text-signal" : "grid h-12 min-w-14 place-items-center rounded-xl bg-ink px-3 font-display text-xl font-bold text-signal"}>
      {number}
    </span>
  );
}

export function BusRow({ bus }: { bus: Bus }) {
  const { crowd, now } = useBuses();
  const c = crowd(bus);
  const unknown = c.overallLevel === "UNKNOWN";
  return (
    <Link to="/bus/$busId" params={{ busId: bus.id }} className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-border py-5 transition-colors hover:bg-secondary/60 sm:grid-cols-[auto_1.6fr_1fr_1fr_1fr_auto] sm:px-3">
      <RouteSign number={bus.number} />
      <div className="min-w-0">
        <div className="truncate font-medium">{bus.route}</div>
        <div className="text-xs text-muted-foreground">Updated {timeAgo(bus.lastUpdated, now)}</div>
      </div>
      <Stat label="Seats free" value={unknown ? "—" : c.availableSeats} className="hidden sm:block" />
      <Stat label="Standing" value={unknown ? "—" : c.standing} className="hidden sm:block" />
      <div className="hidden sm:block"><div className="eyebrow mb-1 text-muted-foreground">Standing crowd</div><LevelPill level={c.standingLevel} /></div>
      <div className="flex items-center gap-3">
        <div className="text-right sm:hidden"><LevelPill level={c.overallLevel} /><div className="mt-1 text-xs text-muted-foreground tnum">{unknown ? "No data" : `${c.availableSeats} seats · ${c.standing} standing`}</div></div>
        <div className="hidden text-right sm:block"><div className="eyebrow mb-1 text-muted-foreground">Overall</div><LevelPill level={c.overallLevel} /></div>
        <ArrowUpRight className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
      </div>
    </Link>
  );
}

function Stat({ label, value, className }: { label: string; value: number | string | null; className?: string }) {
  return (
    <div className={className}>
      <div className="eyebrow mb-1 text-muted-foreground">{label}</div>
      <div className="tnum text-lg font-medium">{value ?? "—"}</div>
    </div>
  );
}
