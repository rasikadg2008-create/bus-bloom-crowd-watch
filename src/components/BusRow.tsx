import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useBuses, minutesAgo, type Bus } from "@/lib/bus-store";
import { useSettings } from "@/lib/settings";
import { LEVEL_META, type CrowdResult } from "@/lib/crowd";
import { LevelPill } from "./CrowdIndicator";
import { cn } from "@/lib/utils";

export function RouteSign({ number, size = "md" }: { number: string; size?: "md" | "lg" }) {
  return (
    <span className={size === "lg" ? "grid h-16 min-w-16 place-items-center rounded-2xl bg-ink px-3 font-display text-3xl font-bold text-signal" : "grid h-11 min-w-12 place-items-center rounded-xl bg-ink px-2.5 font-display text-lg font-bold text-signal"}>{number}</span>
  );
}

export function useAgo() {
  const { t } = useSettings();
  const { now } = useBuses();
  return (ts: number | null) => { const m = minutesAgo(ts, now); return m == null ? t("noData") : m === 0 ? t("justNow") : `${m} ${t("minAgo")}`; };
}

/** Four separate boxes, side by side: seats, standing, standing crowd, total. */
export function StatBoxes({ c, big = false }: { c: CrowdResult; big?: boolean }) {
  const { t } = useSettings();
  const unknown = c.overallLevel === "UNKNOWN";
  const v = (n: number | null) => (unknown || n == null ? "—" : n);
  const box = cn("rounded-xl border border-border bg-background p-3", big && "p-4 sm:p-5");
  const num = cn("tnum font-semibold", big ? "text-4xl" : "text-2xl");
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      <div className={box}><p className="text-xs text-muted-foreground">{t("stat.seats")}</p><p className={num}>{v(c.availableSeats)}</p><p className="text-xs text-muted-foreground">{t("of")} {c.seatCapacity} {t("seats")}</p></div>
      <div className={box}><p className="text-xs text-muted-foreground">{t("stat.standing")}</p><p className={num}>{v(c.standing)}</p>{c.standingCapacity != null && <p className="text-xs text-muted-foreground">{t("of")} ~{c.standingCapacity}</p>}</div>
      <div className={cn(box, LEVEL_META[c.standingLevel].cls)}>
        <p className="text-xs text-muted-foreground">{t("stat.crowd")}</p>
        <p className={cn("font-display font-bold text-lvl", big ? "text-3xl" : "text-xl")}>{t(`lvl.${c.standingLevel}`)}</p>
        <p className="text-xs text-muted-foreground">{unknown ? "" : c.standingBasis === "capacity" ? `${c.standingFillPct}% ${t("roomUsed")}` : t("estimate")}</p>
      </div>
      <div className={box}><p className="text-xs text-muted-foreground">{t("stat.total")}</p><p className={num}>{v(c.totalPassengers)}</p></div>
    </div>
  );
}

export function BusRow({ bus }: { bus: Bus }) {
  const { crowd } = useBuses();
  const { t } = useSettings();
  const ago = useAgo();
  const c = crowd(bus);
  return (
    <Link to="/bus/$busId" params={{ busId: bus.id }} className="group block rounded-2xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:shadow-lg">
      <div className="flex items-center gap-3">
        <RouteSign number={bus.number} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            {bus.type === "deluxe" && <span className="rounded bg-moderate/20 px-1.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide">{t("type.deluxe")}</span>}
            <span className="truncate font-semibold">{bus.route}</span>
          </div>
          <p className="text-xs text-muted-foreground">{t("stat.updated")} {ago(bus.lastUpdated)}</p>
        </div>
        <div className="text-right"><p className="mb-1 text-[0.65rem] text-muted-foreground">{t("stat.overall")}</p><LevelPill level={c.overallLevel} /></div>
        <ChevronRight className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
      </div>
      <div className="mt-4"><StatBoxes c={c} /></div>
    </Link>
  );
}
