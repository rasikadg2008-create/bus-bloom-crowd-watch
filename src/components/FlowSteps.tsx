import { UserCog, Server, Calculator, Smartphone } from "lucide-react";
const STEPS = [
  { icon: UserCog, t: "Conductor update", d: "Conductor enters capacity and occupied seats on the bus." },
  { icon: Server, t: "Server receives data", d: "The update is timestamped and stored (simulated in this demo)." },
  { icon: Calculator, t: "Crowd status calculated", d: "Occupancy % → Low, Moderate, High, or Unknown if stale." },
  { icon: Smartphone, t: "Passenger sees update", d: "Riders check the crowd level before the bus arrives." },
];
export function FlowSteps() {
  return (
    <div className="grid gap-4 md:grid-cols-4">
      {STEPS.map((s, i) => (
        <div key={s.t} className="relative glass lift rounded-3xl p-6 animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
          <div className="flex items-center justify-between">
            <span className="grid size-12 place-items-center rounded-2xl bg-secondary text-primary"><s.icon className="size-6" /></span>
            <span className="font-display text-4xl font-bold text-muted">0{i + 1}</span>
          </div>
          <h3 className="mt-4 font-semibold text-lg">{s.t}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
          {i < 3 && <div className="hidden md:block absolute top-1/2 -right-3 h-0.5 w-6 bg-gradient-brand" />}
        </div>
      ))}
    </div>
  );
}
