import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useBuses, timeAgo } from "@/lib/bus-store";
import { LevelPill, LevelScale } from "@/components/CrowdIndicator";
import { RouteSign } from "@/components/BusRow";
import { LEVEL_META, THRESHOLDS } from "@/lib/crowd";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/bus/$busId")({
  head: () => ({ meta: [
    { title: "Bus crowd status — CrowdFlow" },
    { name: "description", content: "Free seats, standing passengers, standing crowd and overall load for this bus." },
    { property: "og:title", content: "Bus crowd status — CrowdFlow" },
    { property: "og:description", content: "Seats and standing crowd, shown separately." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: BusPage,
});

function BusPage() {
  const { busId } = Route.useParams();
  const { buses, crowd, now, ready } = useBuses();
  const bus = buses.find((b) => b.id === busId);
  if (!bus) return (
    <div className="mx-auto max-w-6xl px-5 py-24 text-center"><h1 className="text-4xl font-bold">Bus not found</h1>
      <Link to="/search" className="mt-4 inline-block text-primary">Back to search</Link></div>
  );
  const c = crowd(bus);
  const unknown = c.overallLevel === "UNKNOWN";
  const dash = (v: number | null) => (unknown || v == null ? "—" : String(v));

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:py-14">
      <Link to="/search" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" />All buses</Link>

      <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-5">
          <RouteSign number={bus.number} size="lg" />
          <div>
            <h1 className="text-3xl font-bold sm:text-4xl">{bus.route}</h1>
            <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
              <span className={cn("size-1.5 rounded-full", unknown ? "bg-unknown" : "bg-low animate-blink")} />
              Data updated {ready ? timeAgo(bus.lastUpdated, now) : "…"}
            </p>
          </div>
        </div>
      </div>

      {/* Overall verdict */}
      <section className={cn(LEVEL_META[c.overallLevel].cls, "mt-10 rounded-3xl bg-ink p-7 text-ink-foreground sm:p-10")}>
        <p className="eyebrow text-ink-muted">Overall bus load</p>
        <div className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-2">
          <span className="font-display text-6xl font-bold text-lvl sm:text-7xl">{LEVEL_META[c.overallLevel].label}</span>
          <span className="tnum text-lg text-ink-muted">{unknown ? "No recent update" : `${c.totalPassengers} passengers on board`}</span>
        </div>
        <LevelScale level={c.overallLevel} className="mt-6 max-w-md" />
        {unknown && <p className="mt-5 max-w-lg text-sm text-ink-muted">No conductor update in the last {THRESHOLDS.staleAfterMs / 60000} minutes, so we show Unknown rather than guess.</p>}
      </section>

      {/* Four separate measurements */}
      <section className="mt-10 grid border-y border-border sm:grid-cols-2 lg:grid-cols-4 lg:divide-x divide-border">
        <Metric n="1" label="Seats available" value={dash(c.availableSeats)} note={unknown ? "Unknown" : `of ${bus.seatCapacity} seats`} />
        <Metric n="2" label="Standing passengers" value={dash(c.standing)} note={unknown ? "Unknown" : "people in the aisle"} />
        <div className="border-b border-border py-7 sm:px-6 lg:border-b-0">
          <p className="eyebrow text-muted-foreground"><span className="text-primary">3</span> · Standing crowd</p>
          <div className="mt-3"><LevelPill level={c.standingLevel} className="px-3 py-1.5 text-base" /></div>
          <p className="mt-3 text-sm text-muted-foreground">
            {unknown ? "Unknown" : c.standingBasis === "density" ? <><span className="tnum text-foreground">{c.density}</span> people per m² of standing space</> : <>Estimate from head-count — standing area not known</>}
          </p>
        </div>
        <Metric n="4" label="Total passengers" value={dash(c.totalPassengers)} note={unknown ? "Unknown" : "seated + standing"} />
      </section>

      {/* Route line */}
      <section className="mt-14">
        <p className="eyebrow text-muted-foreground">Route</p>
        <ol className="mt-6 flex flex-col gap-0 sm:flex-row">
          {bus.stops.map((s, i) => (
            <li key={s} className="relative flex items-center gap-3 pb-6 sm:flex-1 sm:flex-col sm:items-start sm:pb-0">
              <span className={cn("absolute bg-border", i < bus.stops.length - 1 ? "left-[5px] top-3 h-full w-0.5 sm:left-3 sm:top-[5px] sm:h-0.5 sm:w-full" : "hidden")} />
              <span className="relative z-10 size-3 rounded-full border-2 border-primary bg-background" />
              <span className="text-sm font-medium sm:mt-3">{s}</span>
            </li>
          ))}
        </ol>
      </section>

      <p className="mt-14 text-xs text-muted-foreground">Sample data for demonstration. No GPS position is shown. <Link to="/conductor" className="font-medium text-primary">Open conductor console</Link></p>
    </div>
  );
}

function Metric({ n, label, value, note }: { n: string; label: string; value: string; note: string }) {
  return (
    <div className="border-b border-border py-7 sm:px-6 lg:border-b-0">
      <p className="eyebrow text-muted-foreground"><span className="text-primary">{n}</span> · {label}</p>
      <p className="tnum mt-2 text-5xl font-medium">{value}</p>
      <p className="mt-2 text-sm text-muted-foreground">{note}</p>
    </div>
  );
}
