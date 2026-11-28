import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { RotateCcw, ArrowUpRight, Ticket, LogOut, Play, Pause } from "lucide-react";
import { useBuses } from "@/lib/bus-store";
import { StatBoxes } from "@/components/BusRow";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/conductor")({
  head: () => ({ meta: [
    { title: "Conductor console — CrowdFlow" },
    { name: "description", content: "Set standing room; seats update automatically from ticket data." },
    { property: "og:title", content: "Conductor console — CrowdFlow" },
    { property: "og:description", content: "Set standing room for your bus." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Conductor,
});

function Conductor() {
  const { buses, board, alight, setStandingCapacity, reset, crowd } = useBuses();
  const [id, setId] = useState(buses[0]?.id ?? "");
  const bus = buses.find((b) => b.id === id);
  const [stand, setStand] = useState("");
  const [auto, setAuto] = useState(false);
  useEffect(() => { if (bus) setStand(bus.standingCapacity == null ? "" : String(bus.standingCapacity)); }, [id]); // eslint-disable-line react-hooks/exhaustive-deps
  // Simulated ticket machine: random boardings and drop-offs at each stop.
  useEffect(() => {
    if (!auto || !bus) return;
    const iv = setInterval(() => { board(bus.id, Math.floor(Math.random() * 5)); alight(bus.id, Math.floor(Math.random() * 5)); }, 3000);
    return () => clearInterval(iv);
  }, [auto, id]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!bus) return null;
  const c = crowd(bus);
  const n = Number(stand);
  const valid = stand.trim() !== "" && Number.isInteger(n) && n >= 0;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Conductor console</h1>
        <button type="button" onClick={() => { reset(); toast("Sample data restored"); }} className="flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-sm text-muted-foreground"><RotateCcw className="size-4" />Reset</button>
      </div>
      <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
        {buses.map((b) => (
          <button type="button" key={b.id} onClick={() => { setId(b.id); setAuto(false); }} className={cn("shrink-0 rounded-xl border px-4 py-2 text-left", id === b.id ? "border-primary bg-secondary" : "border-border")}>
            <span className="font-display font-bold">{b.number}</span><span className="ml-2 text-xs text-muted-foreground">{b.type === "deluxe" ? "Deluxe" : "MTC"}</span>
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-sm text-muted-foreground">Seat capacity (fixed)</p>
          <p className="tnum text-3xl font-semibold">{c.seatCapacity}</p>
          <p className="text-xs text-muted-foreground">{bus.type === "deluxe" ? "Deluxe bus · 40 seats" : "Normal MTC bus · 59 seats"}</p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); if (!valid) return; setStandingCapacity(bus.id, n); toast.success(`Bus ${bus.number} updated`); }} className="rounded-2xl border border-primary bg-card p-4">
          <label htmlFor="stand" className="text-sm font-medium">How many people can stand? (approx.)</label>
          <div className="mt-2 flex gap-2">
            <input id="stand" type="number" min={0} inputMode="numeric" value={stand} onChange={(e) => setStand(e.target.value)} className="tnum h-11 w-24 rounded-xl border border-input bg-background px-3 text-xl outline-none focus:border-primary" />
            <button disabled={!valid} className="h-11 flex-1 rounded-xl bg-primary font-semibold text-primary-foreground disabled:opacity-40">Send</button>
          </div>
          {!valid && <p className="mt-2 text-xs text-high">Enter a whole number, 0 or more.</p>}
        </form>
      </div>

      <div className="mt-3 rounded-2xl border border-border bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-medium">Ticket machine (automatic)</p>
          <button type="button" onClick={() => setAuto(!auto)} className="flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs font-medium">{auto ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}{auto ? "Stop simulation" : "Simulate trip"}</button>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">Boarded {bus.boarded} · Got down {bus.alighted} · On board {bus.boarded - bus.alighted}</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button type="button" onClick={() => board(bus.id, 1)} className="flex items-center justify-center gap-2 rounded-xl border border-border py-3 text-sm"><Ticket className="size-4" />Ticket issued +1</button>
          <button type="button" onClick={() => alight(bus.id, 1)} className="flex items-center justify-center gap-2 rounded-xl border border-border py-3 text-sm"><LogOut className="size-4" />Got down −1</button>
        </div>
      </div>

      <p className="eyebrow mt-6 text-muted-foreground">What passengers see</p>
      <div className="mt-2"><StatBoxes c={c} /></div>
      <Link to="/bus/$busId" params={{ busId: id }} className="mt-4 flex items-center justify-center gap-1 text-sm text-primary">Open passenger view <ArrowUpRight className="size-4" /></Link>
    </div>
  );
}
