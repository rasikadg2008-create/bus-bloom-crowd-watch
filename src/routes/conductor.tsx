import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Minus, Plus, RotateCcw, ArrowUpRight } from "lucide-react";
import { useBuses } from "@/lib/bus-store";
import { computeCrowd, LEVEL_META } from "@/lib/crowd";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/conductor")({
  head: () => ({ meta: [
    { title: "Conductor console — CrowdFlow" },
    { name: "description", content: "Report seats and standing passengers for your bus." },
    { property: "og:title", content: "Conductor console — CrowdFlow" },
    { property: "og:description", content: "Report seats and standing passengers." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Conductor,
});

function Conductor() {
  const { buses, update, reset, ready } = useBuses();
  const [id, setId] = useState(buses[0]?.id ?? "");
  const bus = buses.find((b) => b.id === id);
  const [cap, setCap] = useState("");
  const [occ, setOcc] = useState("");
  const [stand, setStand] = useState("");
  const [area, setArea] = useState("");
  const [areaKnown, setAreaKnown] = useState(true);

  useEffect(() => {
    if (!bus) return;
    setCap(String(bus.seatCapacity ?? "")); setOcc(String(bus.occupiedSeats ?? "")); setStand(String(bus.standing ?? ""));
    setArea(bus.standingArea ? String(bus.standingArea) : ""); setAreaKnown(bus.standingArea != null);
  }, [id, ready]); // eslint-disable-line react-hooks/exhaustive-deps

  const p = computeCrowd({ seatCapacity: cap, occupiedSeats: occ, standing: stand, standingArea: areaKnown ? area : "" }, Date.now());
  const areaMissing = areaKnown && area.trim() === "";
  const canSubmit = p.valid && !areaMissing;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!bus || !canSubmit) { toast.error(areaMissing ? "Enter the standing area or mark it unknown." : p.error ?? "Check the numbers"); return; }
    update(bus.id, { seatCapacity: Number(cap), occupiedSeats: Number(occ), standing: Number(stand), standingArea: areaKnown ? Number(area) : null });
    toast.success(`Bus ${bus.number} updated`);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-ink text-ink-foreground">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:py-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow text-signal">Conductor console</p>
            <h1 className="mt-2 text-4xl font-bold sm:text-5xl">Report your bus</h1>
          </div>
          <button type="button" onClick={() => { reset(); toast("Sample data restored"); }} className="flex items-center gap-2 rounded-full border border-ink-line px-4 py-2 text-sm text-ink-muted hover:text-ink-foreground"><RotateCcw className="size-4" />Reset sample data</button>
        </div>

        <div role="tablist" className="mt-8 flex gap-2 overflow-x-auto pb-1">
          {buses.map((b) => (
            <button role="tab" aria-selected={id === b.id} type="button" key={b.id} onClick={() => setId(b.id)} className={cn("shrink-0 rounded-xl border px-4 py-2.5 text-left transition-colors", id === b.id ? "border-signal bg-ink-line" : "border-ink-line hover:border-ink-muted")}>
              <span className="font-display text-lg font-bold text-signal">{b.number}</span>
              <span className="ml-2 text-xs text-ink-muted">{b.route.split(" → ")[1]}</span>
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="divide-y divide-ink-line border-y border-ink-line">
            <Field label="Seating capacity" hint="Total seats on this bus" value={cap} onChange={setCap} />
            <Field label="Occupied seats" hint="Passengers sitting" value={occ} onChange={setOcc} max={Number(cap) || undefined} />
            <Field label="Standing passengers" hint="Passengers standing in the aisle" value={stand} onChange={setStand} />
            <div className="py-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div><p className="font-medium">Standing area</p><p className="text-sm text-ink-muted">Floor space for standing, in m²</p></div>
                <div className="flex rounded-full border border-ink-line p-1 text-sm">
                  {[true, false].map((k) => (
                    <button type="button" key={String(k)} onClick={() => setAreaKnown(k)} className={cn("rounded-full px-3 py-1", areaKnown === k ? "bg-ink-foreground text-ink" : "text-ink-muted")}>{k ? "Known" : "Unknown"}</button>
                  ))}
                </div>
              </div>
              {areaKnown && (
                <div className="mt-4 flex items-center gap-3">
                  <input aria-label="Standing area in square metres" inputMode="decimal" type="number" step="0.1" min={0.1} value={area} onChange={(e) => setArea(e.target.value)} className="tnum h-14 w-36 rounded-xl border border-ink-line bg-transparent px-4 text-2xl outline-none focus:border-signal" />
                  <span className="text-ink-muted">m²</span>
                </div>
              )}
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <p className="eyebrow text-ink-muted">What passengers will see</p>
            <dl className="mt-4 divide-y divide-ink-line border-y border-ink-line">
              <Row k="Seats available" v={p.availableSeats} />
              <Row k="Standing passengers" v={p.standing} />
              <Row k="Standing crowd" v={<Lvl l={p.standingLevel} />} sub={p.valid ? (p.standingBasis === "density" ? `${p.density} people / m²` : "Estimate · area unknown") : undefined} />
              <Row k="Total passengers" v={p.totalPassengers} />
              <Row k="Overall load" v={<Lvl l={p.overallLevel} />} />
            </dl>
            {(p.error || areaMissing) && <p className="mt-4 text-sm text-high">{p.error ?? "Enter the standing area or mark it unknown."}</p>}
            <button type="submit" disabled={!canSubmit} className="mt-6 h-14 w-full rounded-xl bg-signal font-semibold text-ink transition-opacity hover:opacity-90 disabled:opacity-40">Send update</button>
            <Link to="/bus/$busId" params={{ busId: id }} className="mt-4 flex items-center justify-center gap-1 text-sm text-ink-muted hover:text-ink-foreground">Open passenger view <ArrowUpRight className="size-4" /></Link>
          </aside>
        </form>
      </div>
    </div>
  );
}

function Field({ label, hint, value, onChange, max }: { label: string; hint: string; value: string; onChange: (v: string) => void; max?: number | undefined }) {
  const step = (d: number) => { let n = Math.max(0, (Number(value) || 0) + d); if (max != null) n = Math.min(max, n); onChange(String(n)); };
  return (
    <div className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
      <div><p className="font-medium">{label}</p><p className="text-sm text-ink-muted">{hint}</p></div>
      <div className="flex items-center gap-2">
        <button type="button" aria-label={`Decrease ${label}`} onClick={() => step(-1)} className="grid size-12 place-items-center rounded-xl border border-ink-line hover:border-signal"><Minus className="size-5" /></button>
        <input aria-label={label} type="number" inputMode="numeric" value={value} onChange={(e) => onChange(e.target.value)} className="tnum h-12 w-24 rounded-xl border border-ink-line bg-transparent text-center text-2xl outline-none focus:border-signal" />
        <button type="button" aria-label={`Increase ${label}`} onClick={() => step(1)} className="grid size-12 place-items-center rounded-xl border border-ink-line hover:border-signal"><Plus className="size-5" /></button>
      </div>
    </div>
  );
}

function Row({ k, v, sub }: { k: string; v: React.ReactNode; sub?: string | undefined }) {
  return (
    <div className="flex items-center justify-between gap-3 py-3.5">
      <dt className="text-sm text-ink-muted">{k}{sub && <span className="block text-xs">{sub}</span>}</dt>
      <dd className="tnum text-xl">{v ?? "—"}</dd>
    </div>
  );
}

function Lvl({ l }: { l: keyof typeof LEVEL_META }) {
  return <span className={cn(LEVEL_META[l].cls, "font-sans text-base font-semibold text-lvl")}>{LEVEL_META[l].label}</span>;
}
