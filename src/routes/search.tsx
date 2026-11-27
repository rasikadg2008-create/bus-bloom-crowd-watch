import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Search, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BusCard } from "@/components/BusCard";
import { useBuses, searchBuses } from "@/lib/bus-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/search")({
  head: () => ({ meta: [
    { title: "Find Your Bus — CrowdFlow" },
    { name: "description", content: "Search demo buses by number or route and see crowd levels." },
    { property: "og:title", content: "Find Your Bus — CrowdFlow" },
    { property: "og:description", content: "Search buses by number or route." },
  ] }),
  component: SearchPage,
});

function SearchPage() {
  const { buses } = useBuses();
  const [mode, setMode] = useState<"number" | "route">("number");
  const [q, setQ] = useState("");
  const [submitted, setSubmitted] = useState<{ q: string; mode: "number" | "route" } | null>(null);
  const results = submitted ? searchBuses(buses, submitted.q, submitted.mode) : buses;

  const onSubmit = (e: FormEvent) => { e.preventDefault(); setSubmitted({ q, mode }); };

  return (
    <div className="py-12">
      <h1 className="text-3xl font-extrabold sm:text-5xl">Find your <span className="text-gradient">bus</span></h1>
      <p className="mt-3 text-muted-foreground">Try “21A”, “45”, or a stop like “Airport”.</p>
      <form onSubmit={onSubmit} className="mt-8 glass rounded-3xl p-4 sm:p-5">
        <div className="mb-4 inline-flex rounded-full bg-secondary p-1">
          {(["number", "route"] as const).map((m) => (
            <button type="button" key={m} onClick={() => setMode(m)} className={cn("rounded-full px-4 py-1.5 text-sm transition-colors", mode === m ? "bg-gradient-brand text-primary-foreground font-semibold" : "text-muted-foreground")}>
              By {m === "number" ? "bus number" : "route"}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={mode === "number" ? "Enter bus number e.g. 21A" : "Enter route or stop e.g. Tech Park"} className="h-12 rounded-2xl text-base" />
          <Button type="submit" size="lg" className="h-12 rounded-2xl bg-gradient-brand px-8"><Search />Search</Button>
        </div>
      </form>

      <div className="mt-8 mb-4 text-sm text-muted-foreground">
        {submitted && submitted.q.trim() ? `${results.length} result${results.length === 1 ? "" : "s"} for “${submitted.q}”` : "Showing all demo buses"}
      </div>
      {results.length === 0 ? (
        <div className="glass rounded-3xl p-10 text-center animate-fade-up">
          <SearchX className="mx-auto size-12 text-muted-foreground" />
          <h2 className="mt-4 text-xl font-bold">Bus not found</h2>
          <p className="mt-1 text-muted-foreground">No demo bus matches “{submitted?.q}”. Check the number or try another route.</p>
          <Button variant="outline" className="mt-5 rounded-full bg-transparent" onClick={() => { setQ(""); setSubmitted(null); }}>Show all buses</Button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-3">{results.map((b) => <BusCard key={b.id} bus={b} />)}</div>
      )}
    </div>
  );
}
