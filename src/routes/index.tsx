import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowRight, Search } from "lucide-react";
import { BusIllustration } from "@/components/BusIllustration";
import { BusRow } from "@/components/BusRow";
import { useBuses } from "@/lib/bus-store";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "CrowdFlow — Know the crowd before you board" },
    { name: "description", content: "Public transport crowd intelligence: see free seats and standing crowd for your bus before it arrives." },
    { property: "og:title", content: "CrowdFlow — Know the crowd before you board" },
    { property: "og:description", content: "See free seats and standing crowd for your bus before it arrives." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Home,
});

function Home() {
  const { buses } = useBuses();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const go = (e: FormEvent) => { e.preventDefault(); navigate({ to: "/search", search: { q, mode: /^\d/.test(q.trim()) ? "number" : "route" } }); };

  return (
    <div>
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl px-5 pb-10 pt-16 sm:pt-24">
          <p className="eyebrow animate-fade-up text-signal">Public transport crowd intelligence</p>
          <h1 className="mt-5 max-w-4xl animate-fade-up font-display text-[2.9rem] font-bold leading-[0.95] sm:text-7xl lg:text-[5.5rem]">
            Know the crowd before you board.
          </h1>
          <p className="mt-6 max-w-xl animate-fade-up text-lg text-ink-muted [animation-delay:80ms]">
            Conductors report seats and standing passengers. CrowdFlow tells you how many seats are free and how packed the aisle is — as two separate answers.
          </p>
          <form onSubmit={go} className="mt-10 flex max-w-xl animate-fade-up items-center gap-2 rounded-full bg-ink-foreground p-1.5 pl-5 [animation-delay:160ms]">
            <Search className="size-5 shrink-0 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Bus number or stop — try 45 or Airport" className="h-11 min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground" aria-label="Search bus or route" />
            <button className="h-11 shrink-0 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90">Search</button>
          </form>
          <div className="mt-14 sm:mt-20"><BusIllustration /></div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-primary">Live board · sample data</p>
            <h2 className="mt-3 text-4xl font-bold sm:text-5xl">Buses right now</h2>
          </div>
          <Link to="/search" className="flex items-center gap-1 text-sm font-medium text-primary">All routes <ArrowRight className="size-4" /></Link>
        </div>
        <div className="mt-8 border-t border-foreground">{buses.map((b) => <BusRow key={b.id} bus={b} />)}</div>
      </section>

      <section className="border-t border-border bg-secondary/50">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow text-primary">The concept</p>
            <h2 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">A full bus isn't always a crowded bus.</h2>
            <p className="mt-5 text-muted-foreground">Most apps say “full” the moment the last seat goes. But a bus with every seat taken can still have a calm, open aisle. CrowdFlow measures both.</p>
          </div>
          <ol className="divide-y divide-border border-y border-border">
            {[
              ["01", "Seats", "Seat capacity minus occupied seats. A simple count of where you can sit."],
              ["02", "Standing crowd", "Standing passengers per square metre of floor space. When floor area isn't known, we show a clearly labelled estimate instead."],
              ["03", "Overall load", "Seats and aisle combined. Empty seats never hide a packed aisle — and full seats alone never mean “High”."],
            ].map(([n, t, d]) => (
              <li key={n} className="grid grid-cols-[3rem_1fr] gap-4 py-6">
                <span className="tnum text-sm text-primary">{n}</span>
                <div><h3 className="text-xl font-semibold">{t}</h3><p className="mt-1.5 text-muted-foreground">{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
