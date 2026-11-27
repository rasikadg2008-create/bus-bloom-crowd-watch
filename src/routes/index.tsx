import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, Radio, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BusIllustration } from "@/components/BusIllustration";
import { BusCard } from "@/components/BusCard";
import { Legend } from "@/components/CrowdIndicator";
import { FlowSteps } from "@/components/FlowSteps";
import { useBuses } from "@/lib/bus-store";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "CrowdFlow — Know the crowd before you board" },
    { name: "description", content: "Check live crowd levels of buses before boarding. A hackathon demo prototype." },
    { property: "og:title", content: "CrowdFlow — Know the crowd before you board" },
    { property: "og:description", content: "Check bus crowd levels before boarding. Demo prototype." },
  ] }),
  component: Home,
});

function Home() {
  const { buses } = useBuses();
  return (
    <div>
      <section className="grid items-center gap-10 py-14 md:grid-cols-2 md:py-24">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground crowd-low"><span className="size-2 rounded-full bg-lvl animate-pulse-ring" />Live crowd status · Demo</span>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-6xl">Know the crowd <span className="text-gradient">before you board.</span></h1>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">Conductors share seat counts. CrowdFlow turns them into a clear crowd level so you can pick a comfortable ride.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full bg-gradient-brand shadow-glow h-12 px-7 text-base"><Link to="/search"><Search />Find Your Bus</Link></Button>
            <Button asChild size="lg" variant="outline" className="rounded-full h-12 px-7 text-base bg-transparent"><Link to="/conductor">Conductor panel</Link></Button>
          </div>
          <div className="mt-8 flex gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-2"><Radio className="size-4 text-primary" />Instant updates</span>
            <span className="flex items-center gap-2"><ShieldCheck className="size-4 text-accent" />No fake data</span>
          </div>
        </div>
        <BusIllustration />
      </section>

      <section className="py-10">
        <h2 className="text-2xl font-bold sm:text-3xl">Crowd levels at a glance</h2>
        <p className="mt-2 mb-6 text-muted-foreground">Four clear states. If data is missing or older than 30 minutes, we say Unknown — never guess.</p>
        <Legend />
      </section>

      <section className="py-10">
        <div className="flex items-end justify-between mb-6">
          <div><h2 className="text-2xl font-bold sm:text-3xl">Sample buses</h2><p className="mt-2 text-muted-foreground">Tap a bus to open its dashboard.</p></div>
          <Link to="/search" className="text-sm font-semibold text-primary hover:underline">See all →</Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">{buses.map((b) => <BusCard key={b.id} bus={b} />)}</div>
      </section>

      <section className="py-10">
        <h2 className="text-2xl font-bold sm:text-3xl mb-6">How CrowdFlow works</h2>
        <FlowSteps />
      </section>
    </div>
  );
}
