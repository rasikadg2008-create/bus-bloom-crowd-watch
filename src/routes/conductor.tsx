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

     <form
  onSubmit={(e) => {
    e.preventDefault();
    if (!valid) return;
    update(id, {
      availableSeats: Number(seats),
      standingLevel: level,
    });
  }}
  className="mt-6 rounded-2xl border border-border bg-card p-5 space-y-5"
>
  <div>
    <label htmlFor="seats" className="text-sm font-medium">
      {t("conductor.seats.label")}
    </label>
    <p className="mt-0.5 text-xs text-muted-foreground">
      {t("conductor.seats.hint", { max: bus.seatCapacity })}
    </p>
    <input
      id="seats"
      type="number"
      min={0}
      max={bus.seatCapacity}
      value={seats}
      onChange={(e) => setSeats(e.target.value)}
      className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-lg font-bold"
      required
    />
  </div>

  <div>
    <p className="text-sm font-medium">{t("conductor.level.label")}</p>
    <div className="mt-2 grid grid-cols-3 gap-2">
      {LEVELS.map((lvl) => (
        <button
          key={lvl}
          type="button"
          onClick={() => setLevel(lvl)}
          className={`rounded-xl border px-3 py-3 text-center text-sm font-bold transition-all ${
            level === lvl
              ? "border-primary bg-primary/10 text-primary"
              : "border-input bg-background text-muted-foreground"
          }`}
        >
          {lvl}
        </button>
      ))}
    </div>
  </div>

  <button
    type="submit"
    disabled={!valid}
    className="w-full rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground disabled:opacity-50"
  >
    {t("conductor.submit")}
  </button>
</form>

      <p className="eyebrow mt-6 text-muted-foreground">{t("conductor.preview")}</p>
      <div className="mt-2"><StatBoxes c={c} /></div>
      <Link to="/bus/$busId" params={{ busId: id }} className="mt-4 flex items-center justify-center gap-1 text-sm text-primary">{t("conductor.openPassenger")}<ArrowUpRight className="size-4" /></Link>
    </div>
  );
}
