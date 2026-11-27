import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Users, Gauge, Clock, Armchair, MapPin } from "lucide-react";
import { useBuses, timeAgo } from "@/lib/bus-store";
import { CrowdBadge, CrowdRing, CrowdMeter } from "@/components/CrowdIndicator";
import { LEVEL_META } from "@/lib/crowd";

export const Route = createFileRoute("/bus/$busId")({
  head: () => ({ meta: [
    { title: "Bus Crowd Dashboard — CrowdFlow" },
    { name: "description", content: "Live demo crowd status, seats and occupancy for this bus." },
    { property: "og:title", content: "Bus Crowd Dashboard — CrowdFlow" },
    { property: "og:description", content: "Crowd status, seats available and occupancy." },
  ] }),
  component: BusPage,
});

function BusPage() {
  const { busId } = Route.useParams();
  const { buses, crowd, now, ready } = useBuses();
  const bus = buses.find((b) => b.id === busId);
  if (!bus) return (
    <div className="py-20 text-center"><h1 className="text-3xl font-bold">Bus not found</h1>
      <Link to="/search" className="mt-4 inline-block text-primary">← Back to search</Link></div>
  );
  const c = crowd(bus);
  const unknown = c.level === "UNKNOWN";
  const stats = [
    { icon: Armchair, label: "Seats available", value: unknown ? "Unknown" : `${c.available}` },
    { icon: Gauge, label: "Estimated occupancy", value: unknown ? "Unknown" : `${c.occupancy}%` },
    { icon: Users, label: "Capacity", value: bus.capacity ?? "—" },
    { icon: Clock, label: "Last updated", value: ready ? timeAgo(bus.lastUpdated, now) : "…" },
  ];
  return (
    <div className="py-10">
      <Link to="/search" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" />Back to search</Link>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="glass rounded-3xl p-6 lg:col-span-2 animate-fade-up">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Bus number</p>
              <h1 className="font-display text-5xl font-extrabold">{bus.number}</h1>
              <p className="mt-1 text-muted-foreground">{bus.route}</p>
            </div>
            <CrowdBadge level={c.level} className="text-sm" />
          </div>
          <div className="mt-6 flex flex-col items-center gap-8 sm:flex-row">
            <CrowdRing level={c.level} occupancy={c.occupancy} />
            <div className="grid w-full grid-cols-2 gap-3">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl bg-secondary p-4">
                  <s.icon className="size-5 text-primary" />
                  <div className="mt-2 font-display text-2xl font-bold">{s.value}</div>
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6"><CrowdMeter level={c.level} occupancy={c.occupancy} /></div>
          {unknown && <p className="mt-4 rounded-2xl bg-secondary p-3 text-sm text-muted-foreground">No recent conductor update (older than 30 min or missing), so the crowd level is shown as Unknown instead of a guess.</p>}
        </div>
        <div className="glass rounded-3xl p-6 animate-fade-up">
          <h2 className="font-semibold">Route stops</h2>
          <ol className="mt-4 space-y-4">
            {bus.stops.map((s) => (<li key={s} className="flex items-center gap-3"><MapPin className="size-4 text-accent" />{s}</li>))}
          </ol>
          <div className={`${LEVEL_META[c.level].cls} mt-6 rounded-2xl border border-lvl bg-lvl-soft p-4`}>
            <p className="font-semibold text-lvl">{LEVEL_META[c.level].label}</p>
            <p className="text-sm text-muted-foreground">{LEVEL_META[c.level].hint}</p>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">Demo data. No GPS location shown.</p>
          <Link to="/conductor" className="mt-4 inline-block text-sm font-semibold text-primary">Update as conductor →</Link>
        </div>
      </div>
    </div>
  );
}
