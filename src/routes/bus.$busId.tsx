import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useBuses } from "@/lib/bus-store";
import { useSettings } from "@/lib/settings";
import { LevelScale } from "@/components/CrowdIndicator";
import { RouteSign, StatBoxes, useAgo } from "@/components/BusRow";
import { LocationMap } from "@/components/LocationMap";
import { LEVEL_META } from "@/lib/crowd";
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
  const { buses, crowd } = useBuses();
  const { t } = useSettings();
  const ago = useAgo();
  const bus = buses.find((b) => b.id === busId);
  if (!bus) return <div className="px-5 py-24 text-center"><h1 className="text-3xl font-bold">{t("notFound")}</h1><Link to="/search" search={{}} className="mt-4 inline-block text-primary">{t("allBuses")}</Link></div>;
  const c = crowd(bus);
  const unknown = c.overallLevel === "UNKNOWN";
  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <Link to="/search" search={{}} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground"><ArrowLeft className="size-4" />{t("allBuses")}</Link>
      <div className="mt-5 flex items-center gap-4">
        <RouteSign number={bus.number} size="lg" />
        <div>
          <p className="text-xs font-semibold uppercase text-muted-foreground">{t(`type.${bus.type}`)}</p>
          <h1 className="text-2xl font-bold sm:text-3xl">{bus.route}</h1>
          <p className="text-sm text-muted-foreground">{t("stat.updated")} {ago(bus.lastUpdated)}</p>
        </div>
      </div>
     
     ig /></div>
      <LocationMap className="mt-6" /> <div className="mt-4"><StatBoxes c={c} b
      <p className="eyebrow mt-8 text-muted-foreground">{t("route")}</p>
      <ol className="mt-3 space-y-2">{bus.stops.map((s) => <li key={s} className="flex items-center gap-3"><span className="size-3 rounded-full border-2 border-primary" />{s}</li>)}</ol>
    </div>
  );
}
