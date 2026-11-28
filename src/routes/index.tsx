import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, ChevronRight, Bus as BusIcon } from "lucide-react";
import { BusRow } from "@/components/BusRow";
import { LocationMap } from "@/components/LocationMap";
import { useBuses } from "@/lib/bus-store";
import { useSettings } from "@/lib/settings";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "CrowdFlow — Know the crowd before you board" },
    { name: "description", content: "See free seats and standing crowd for your bus before it arrives." },
    { property: "og:title", content: "CrowdFlow — Know the crowd before you board" },
    { property: "og:description", content: "See free seats and standing crowd for your bus before it arrives." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Home,
});

function Home() {
  const { buses } = useBuses();
  const { t } = useSettings();
  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <p className="eyebrow text-primary">Know the crowd before you board</p>
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{t("home.title")}</h1>
      <Link to="/search" search={{}} className="mt-5 flex items-center gap-3 rounded-full border border-border bg-card p-2 shadow-sm">
        <span className="grid size-11 place-items-center rounded-full bg-secondary"><Search className="size-5 text-primary" /></span>
        <span className="font-medium text-muted-foreground">{t("search.placeholder")}</span>
      </Link>
      <p className="eyebrow mt-6 text-muted-foreground">{t("home.quick")}</p>
      <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
        {buses.map((b) => (
          <Link key={b.id} to="/bus/$busId" params={{ busId: b.id }} className="flex shrink-0 items-center gap-2 rounded-xl border border-border bg-card px-3 py-2">
            <BusIcon className="size-4 text-muted-foreground" />
            <div><p className="text-sm font-semibold">{b.number}</p><p className="text-xs text-muted-foreground">{b.route.split(" → ")[1]}</p></div>
          </Link>
        ))}
      </div>
      <LocationMap className="mt-6" />
      <div className="mt-8 flex items-center justify-between">
        <h2 className="text-2xl font-bold">{t("home.nearby")}</h2>
        <Link to="/search" search={{}} className="flex items-center text-sm font-medium text-primary">{t("home.seeAll")}<ChevronRight className="size-4" /></Link>
      </div>
      <div className="mt-3 space-y-3">{buses.map((b) => <BusRow key={b.id} bus={b} />)}</div>
    </div>
  );
}
