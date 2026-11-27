import { Link } from "@tanstack/react-router";
import { Bus as BusIcon, Clock, Users, ArrowRight } from "lucide-react";
import { useBuses, timeAgo, type Bus } from "@/lib/bus-store";
import { CrowdBadge, CrowdMeter } from "./CrowdIndicator";

export function BusCard({ bus }: { bus: Bus }) {
  const { crowd, now } = useBuses();
  const c = crowd(bus);
  return (
    <Link to="/bus/$busId" params={{ busId: bus.id }} className="group glass lift block rounded-3xl p-5 animate-fade-up">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="grid size-12 place-items-center rounded-2xl bg-gradient-brand text-primary-foreground"><BusIcon className="size-6" /></div>
          <div>
            <div className="font-display text-2xl font-bold">{bus.number}</div>
            <div className="text-sm text-muted-foreground">{bus.route}</div>
          </div>
        </div>
        <CrowdBadge level={c.level} />
      </div>
      <div className="mt-5"><CrowdMeter level={c.level} occupancy={c.occupancy} /></div>
      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="flex items-center gap-1.5"><Users className="size-4 text-primary" />{c.level === "UNKNOWN" ? "Seats unknown" : `${c.available} seats free`}</span>
        <span className="flex items-center gap-1.5 text-muted-foreground"><Clock className="size-4" />{timeAgo(bus.lastUpdated, now)}</span>
      </div>
      <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-primary">View dashboard <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></div>
    </Link>
  );
}
