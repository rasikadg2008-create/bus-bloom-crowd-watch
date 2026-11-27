import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Minus, Plus, Send, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useBuses } from "@/lib/bus-store";
import { computeCrowd } from "@/lib/crowd";
import { CrowdBadge, CrowdMeter } from "@/components/CrowdIndicator";
import { BusCard } from "@/components/BusCard";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/conductor")({
  head: () => ({ meta: [
    { title: "Conductor Dashboard — CrowdFlow" },
    { name: "description", content: "Demo control panel for conductors to update bus occupancy." },
    { property: "og:title", content: "Conductor Dashboard — CrowdFlow" },
    { property: "og:description", content: "Update bus capacity and occupied seats." },
  ] }),
  component: Conductor,
});

function Conductor() {
  const { buses, update, reset, ready } = useBuses();
  const [id, setId] = useState(buses[0]?.id ?? "");
  const bus = buses.find((b) => b.id === id);
  const [cap, setCap] = useState("");
  const [occ, setOcc] = useState("");

  useEffect(() => { if (bus) { setCap(String(bus.capacity ?? "")); setOcc(String(bus.occupied ?? "")); } }, [id, ready]); // eslint-disable-line react-hooks/exhaustive-deps

  const preview = computeCrowd(cap, occ, Date.now());
  const step = (d: number) => { const c = Number(cap) || 0; setOcc(String(Math.min(c, Math.max(0, (Number(occ) || 0) + d)))); };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!preview.valid || !bus) { toast.error(preview.error ?? "Invalid input"); return; }
    update(bus.id, Number(cap), Number(occ));
    toast.success(`Bus ${bus.number} updated · ${preview.available} seats free`);
  };

  return (
    <div className="py-10">
      <span className="rounded-full glass px-3 py-1 text-xs text-muted-foreground">Demo control panel</span>
      <h1 className="mt-4 text-3xl font-extrabold sm:text-5xl">Conductor <span className="text-gradient">dashboard</span></h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        <form onSubmit={submit} className="glass rounded-3xl p-6 lg:col-span-3 space-y-5">
          <div>
            <Label>Select bus</Label>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {buses.map((b) => (
                <button type="button" key={b.id} onClick={() => setId(b.id)} className={cn("rounded-2xl border p-3 text-left transition-colors", id === b.id ? "border-primary bg-secondary" : "border-border hover:border-primary/50")}>
                  <div className="font-display text-xl font-bold">{b.number}</div>
                  <div className="truncate text-xs text-muted-foreground">{b.route}</div>
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><Label htmlFor="cap">Total capacity</Label><Input id="cap" type="number" min={1} value={cap} onChange={(e) => setCap(e.target.value)} className="mt-2 h-12 rounded-2xl" /></div>
            <div>
              <Label htmlFor="occ">Occupied seats</Label>
              <div className="mt-2 flex gap-2">
                <Button type="button" variant="secondary" className="h-12 rounded-2xl" onClick={() => step(-1)} aria-label="Decrease"><Minus /></Button>
                <Input id="occ" type="number" min={0} value={occ} onChange={(e) => setOcc(e.target.value)} className="h-12 rounded-2xl text-center" />
                <Button type="button" variant="secondary" className="h-12 rounded-2xl" onClick={() => step(1)} aria-label="Increase"><Plus /></Button>
              </div>
            </div>
          </div>
          <div className="rounded-2xl bg-secondary p-4 space-y-3">
            <div className="flex items-center justify-between"><span className="text-sm text-muted-foreground">Live preview</span><CrowdBadge level={preview.level} /></div>
            <CrowdMeter level={preview.level} occupancy={preview.occupancy} />
            <div className="text-sm">Available seats: <b>{preview.available ?? "—"}</b></div>
            {preview.error && <p className="text-sm text-destructive">{preview.error}</p>}
          </div>
          <div className="flex flex-wrap gap-3">
            <Button type="submit" size="lg" disabled={!preview.valid} className="rounded-full bg-gradient-brand px-7"><Send />Submit crowd info</Button>
            <Button type="button" variant="outline" className="rounded-full bg-transparent" onClick={() => { reset(); toast("Demo data reset"); }}><RotateCcw />Reset demo</Button>
          </div>
        </form>
        <div className="lg:col-span-2 space-y-3">
          <p className="text-sm text-muted-foreground">Passenger view (updates instantly):</p>
          {bus && <BusCard bus={bus} />}
          <Link to="/bus/$busId" params={{ busId: id }} className="block text-sm font-semibold text-primary">Open passenger dashboard →</Link>
        </div>
      </div>
    </div>
  );
}
