import { createFileRoute, Link } from "@tanstack/react-router";
import { FlowSteps } from "@/components/FlowSteps";
import { Legend } from "@/components/CrowdIndicator";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({ meta: [
    { title: "How It Works — CrowdFlow" },
    { name: "description", content: "From conductor update to passenger screen: how CrowdFlow calculates crowd levels." },
    { property: "og:title", content: "How It Works — CrowdFlow" },
    { property: "og:description", content: "Conductor update → server → crowd status → passenger." },
  ] }),
  component: How,
});

function How() {
  return (
    <div className="py-12 space-y-12">
      <div>
        <h1 className="text-3xl font-extrabold sm:text-5xl">How <span className="text-gradient">CrowdFlow</span> works</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">A simple loop that turns a conductor's seat count into a crowd level riders can trust.</p>
      </div>
      <FlowSteps />
      <div className="glass rounded-3xl p-6">
        <h2 className="text-xl font-bold">The calculation</h2>
        <pre className="mt-4 overflow-x-auto rounded-2xl bg-secondary p-4 text-sm">{`occupancy %     = occupied ÷ capacity × 100
available seats = capacity − occupied

0 – 40%     → LOW
40 – 70%    → MODERATE
above 70%   → HIGH
invalid / missing / older than 30 min → UNKNOWN`}</pre>
      </div>
      <Legend />
      <div className="flex flex-wrap gap-3">
        <Button asChild className="rounded-full bg-gradient-brand"><Link to="/conductor">Try the conductor panel</Link></Button>
        <Button asChild variant="outline" className="rounded-full bg-transparent"><Link to="/search">Find a bus</Link></Button>
      </div>
    </div>
  );
}
