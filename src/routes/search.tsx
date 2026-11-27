import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import { BusRow } from "@/components/BusRow";
import { useBuses, searchBuses } from "@/lib/bus-store";
import { cn } from "@/lib/utils";

type Mode = "number" | "route";
export const Route = createFileRoute("/search")({
  validateSearch: (s: Record<string, unknown>): { q?: string; mode?: Mode } => ({
    ...(typeof s["q"] === "string" && s["q"] ? { q: s["q"] } : {}),
    ...(s["mode"] === "route" || s["mode"] === "number" ? { mode: s["mode"] } : {}),
  }),
  head: () => ({ meta: [
    { title: "Find a bus — CrowdFlow" },
    { name: "description", content: "Search sample buses by number, route or stop and compare seats and standing crowd." },
    { property: "og:title", content: "Find a bus — CrowdFlow" },
    { property: "og:description", content: "Search buses by number, route or stop." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: SearchPage,
});

function SearchPage() {
  const { buses } = useBuses();
  const sp = Route.useSearch();
  const navigate = useNavigate({ from: "/search" });
  const [mode, setMode] = useState<Mode>(sp.mode ?? "number");
  const [q, setQ] = useState(sp.q ?? "");
  useEffect(() => { setQ(sp.q ?? ""); if (sp.mode) setMode(sp.mode); }, [sp.q, sp.mode]);
  const active = sp.q?.trim() ?? "";
  const results = active ? searchBuses(buses, active, sp.mode ?? "number") : buses;
  const onSubmit = (e: FormEvent) => { e.preventDefault(); navigate({ search: q.trim() ? { q, mode } : {} }); };

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
      <p className="eyebrow text-primary">Find a bus</p>
      <h1 className="mt-3 text-5xl font-bold sm:text-6xl">Where are you headed?</h1>
      <form onSubmit={onSubmit} className="mt-10">
        <div className="flex gap-6 border-b border-border">
          {(["number", "route"] as const).map((m) => (
            <button type="button" key={m} onClick={() => setMode(m)} className={cn("-mb-px border-b-2 pb-3 text-sm transition-colors", mode === m ? "border-primary font-semibold text-foreground" : "border-transparent text-muted-foreground hover:text-foreground")}>
              {m === "number" ? "Bus number" : "Route or stop"}
            </button>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-3 border-b-2 border-foreground pb-3">
          <Search className="size-6 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" placeholder={mode === "number" ? "e.g. 21A" : "e.g. Airport Road"} className="min-w-0 flex-1 bg-transparent font-display text-2xl outline-none placeholder:text-muted-foreground/60 sm:text-3xl" />
          <button className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-ink-foreground">Search</button>
        </div>
      </form>

      <p className="mt-10 text-sm text-muted-foreground">
        {active ? `${results.length} result${results.length === 1 ? "" : "s"} for “${active}”` : `All ${buses.length} sample buses`}
      </p>
      {results.length === 0 ? (
        <div className="mt-6 border-t border-foreground py-16 text-center animate-fade-up">
          <h2 className="text-3xl font-bold">Bus not found</h2>
          <p className="mt-2 text-muted-foreground">No sample bus matches “{active}”. Check the number or try a stop name.</p>
          <button className="mt-6 text-sm font-semibold text-primary" onClick={() => navigate({ search: {} })}>Show all buses</button>
        </div>
      ) : (
        <div className="mt-4 border-t border-foreground">{results.map((b) => <BusRow key={b.id} bus={b} />)}</div>
      )}
    </div>
  );
}
