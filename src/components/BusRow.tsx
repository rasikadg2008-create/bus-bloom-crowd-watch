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

/** Two separate boxes: exact available seats and standing crowd level */
export function StatBoxes({ c, big = false }: { c: CrowdResult; big?: boolean }) {
  const { t } = useSettings();
  const unknown = c.standingLevel === "UNKNOWN";
  const box = cn("rounded-xl border border-border bg-background/60 p-3 flex flex-col justify-between relative");
  const num = cn("font-semibold", big ? "text-4xl" : "text-2xl");

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-2 gap-2">
        <div className={box}>
          <p className="text-xs text-muted-foreground">{t("Seats available")}</p>
          <p className={cn(num, "font-display font-bold text-foreground")}>
            {c.seatsAvailable ?? "—"}
          </p>
        </div>
        <div className={cn(box, LEVEL_META[c.standingLevel]?.border)}>
          <p className="text-xs text-muted-foreground">{t("Standing crowd")}</p>
          <p className={cn(num, "font-display font-bold", unknown ? "text-muted-foreground" : LEVEL_META[c.standingLevel]?.text)}>
            {c.standingLevel}
          </p>
        </div>
      </div>
      <p className="text-[10px] text-muted-foreground text-right px-1">
        {t("Updated")} {c.updatedAt ? new Date(c.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : t("Recently")}
      </p>
    </div>
  );
}
