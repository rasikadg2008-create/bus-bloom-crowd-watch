import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { RotateCcw, ArrowUpRight } from "lucide-react";
import { useBuses } from "@/lib/bus-store";
import { StatBoxes } from "@/components/BusRow";
import { LEVEL_META, type CrowdLevel } from "@/lib/crowd";
import { useSettings } from "@/lib/settings";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/conductor")({
  head: () => ({ meta: [
    { title: "Conductor console — CrowdFlow" },
    { name: "description", content: "Report free seats and standing crowd; passengers see it instantly." },
    { property: "og:title", content: "Conductor console — CrowdFlow" },
    { property: "og:description", content: "Report free seats and standing crowd for your bus." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Conductor,
});

const LEVELS: CrowdLevel[] = ["LOW", "MODERATE", "HIGH"];

function Conductor() {
  const { buses, update, reset, crowd } = useBuses();
  const { t } = useSettings();
  const [id, setId] = useState(buses[0]?.id ?? "");
  const bus = buses.find((b) => b.id === id);
  const [seats, setSeats] = useState("");
  const [level, setLevel] = useState<CrowdLevel>("MODERATE");
  useEffect(() => {
    if (!bus) return;
    setSeats(bus.availableSeats == null ? "" : String(bus.availableSeats));
    if (bus.standingLevel) setLevel(bus.standingLevel);
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!bus) return null;
  const c = crowd(bus);
  const n = Number(seats);
  const valid = seats.trim() !== "" && Number.isInteger(n) && n >= 0 && n <= c.seatCapacity;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Conductor console</h1>
        <button type="button" onClick={() => { reset(); toast("Sample data restored"); }} className="flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-sm text-muted-foreground"><RotateCcw className="size-4" />Reset</button>
      </div>
      <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
        {buses.map((b) => (
          <button type="button" key={b.id} onClick={() => setId(b.id)} className={cn("shrink-0 rounded-xl border px-4 py-2 text-left", id === b.id ? "border-primary bg-secondary" : "border-border")}>
            <span className="font-display font-bold">{b.number}</span><span className="ml-2 text-xs text-muted-foreground">{b.type === "deluxe" ? "Deluxe" : "MTC"}</span>
          </button>
        ))}
      </div>

      <form onSubmit={(e) => { e.preventDefault(); if (!valid) return; update(bus.id, { availableSeats: n, standingLevel: level }); toast.success(`Bus ${bus.number} updated`); }} className="mt-6 rounded-2xl border border-primary bg-card p-4">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="seats" className="text-sm font-medium">{t("conductor.seatsLabel")}</label>
            <p className="mt-0.5 text-xs text-muted-foreground">{t("of")} {c.seatCapacity} {t("seats")}</p>
            <input id="seats" type="number" min={0} max={c.seatCapacity} inputMode="numeric" value={seats} onChange={(e) => setSeats(e.target.value)} className="tnum mt-2 h-12 w-28 rounded-xl border border-input bg-background px-3 text-2xl outline-none focus:border-primary" />
            {!valid && <p className="mt-2 text-xs text-high">{t("conductor.seatsError", { n: c.seatCapacity })}</p>}
          </div>
          <div>
            <p className="text-sm font-medium">{t("conductor.levelLabel")}</p>
            <div className="mt-2 grid gap-2">
              {LEVELS.map((l) => (
                <button key={l} type="button" onClick={() => setLevel(l)} className={cn("flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold transition-colors", level === l ? cn(LEVEL_META[l].cls, "border-lvl bg-lvl-soft text-lvl") : "border-border text-muted-foreground hover:border-lvl")}>
                  {t(`lvl.${l}`)}
                  <span className={cn("size-2.5 rounded-full", level === l ? "bg-lvl" : "bg-muted")} />
                </button>
              ))}
            </div>
          </div>
        </div>
        <button disabled={!valid} className="mt-5 h-12 w-full rounded-xl bg-primary font-semibold text-primary-foreground disabled:opacity-40">{t("conductor.send")}</button>
      </form>

      <p className="eyebrow mt-6 text-muted-foreground">{t("conductor.preview")}</p>
      <div className="mt-2"><StatBoxes c={c} /></div>
      <Link to="/bus/$busId" params={{ busId: id }} className="mt-4 flex items-center justify-center gap-1 text-sm text-primary">{t("conductor.openPassenger")}<ArrowUpRight className="size-4" /></Link>
    </div>
  );
}
