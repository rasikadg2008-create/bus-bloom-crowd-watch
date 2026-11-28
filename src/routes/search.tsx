import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Search } from "lucide-react";
import { BusRow } from "@/components/BusRow";
import { useBuses, searchBuses } from "@/lib/bus-store";
import { useSettings } from "@/lib/settings";

export const Route = createFileRoute("/search")({
  validateSearch: (s: Record<string, unknown>): { q?: string } => (typeof s["q"] === "string" && s["q"] ? { q: s["q"] } : {}),
  head: () => ({ meta: [
    { title: "Find a bus — CrowdFlow" },
    { name: "description", content: "Search buses by destination, stop or number and compare seats and standing crowd." },
    { property: "og:title", content: "Find a bus — CrowdFlow" },
    { property: "og:description", content: "Search buses by destination or bus number." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: SearchPage,
});

function SearchPage() {
  const { buses } = useBuses();
  const { t } = useSettings();
  const sp = Route.useSearch();
  const [q, setQ] = useState(sp.q ?? "");
  const results = searchBuses(buses, q);
  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <div className="flex items-center gap-2 rounded-full border border-border bg-card px-2 py-1.5 shadow-sm">
        <Link to="/" aria-label="Back" className="grid size-10 place-items-center rounded-full hover:bg-secondary"><ArrowLeft className="size-5" /></Link>
        <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" placeholder={t("search.placeholder")} className="h-10 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground" />
        <Search className="mr-2 size-5 text-muted-foreground" />
      </div>
      <p className="mt-6 text-sm text-muted-foreground">{q.trim() ? `${results.length} ${t("results")}` : t("allBuses")}</p>
      <div className="mt-3 space-y-3">{results.map((b) => <BusRow key={b.id} bus={b} />)}</div>
      {results.length === 0 && <p className="mt-10 text-center text-muted-foreground">{t("noResults")}</p>}
    </div>
  );
}
