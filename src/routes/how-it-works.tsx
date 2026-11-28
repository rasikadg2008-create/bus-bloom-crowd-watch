import { createFileRoute } from "@tanstack/react-router";
import { THRESHOLDS } from "@/lib/crowd";
import { LevelPill } from "@/components/CrowdIndicator";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({ meta: [
    { title: "How it works — CrowdFlow" },
    { name: "description", content: "How CrowdFlow measures seats, standing crowd density and overall bus load." },
    { property: "og:title", content: "How it works — CrowdFlow" },
    { property: "og:description", content: "Seats and standing crowd are two different measurements." },
    { property: "og:type", content: "article" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: How,
});

const T = THRESHOLDS;
function How() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-14 sm:py-20">
      <p className="eyebrow text-primary">How it works</p>
      <h1 className="mt-3 text-5xl font-bold leading-[1.02] sm:text-6xl">Seats and standing crowd are two different questions.</h1>
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground">The conductor reports four numbers. CrowdFlow turns them into answers a passenger can read in a second.</p>

      <ol className="mt-14 divide-y divide-border border-y border-border">
        {[
          ["Conductor update", "Seating capacity, occupied seats, standing passengers and — if known — the standing floor area in m²."],
          ["Timestamp", `Every update is time-stamped. Anything older than ${T.staleAfterMs / 60000} minutes shows as Unknown.`],
          ["Calculation", "Seats, standing density and total passengers are calculated separately."],
          ["Passenger view", "Each measurement is shown on its own, plus one overall load."],
        ].map(([t, d], i) => (
          <li key={t} className="grid grid-cols-[3rem_1fr] gap-4 py-6"><span className="tnum text-sm text-primary">0{i + 1}</span><div><h2 className="text-xl font-semibold">{t}</h2><p className="mt-1 text-muted-foreground">{d}</p></div></li>
        ))}
      </ol>

      <h2 className="mt-20 text-3xl font-bold">The formulas</h2>
      <div className="mt-6 space-y-3 tnum text-sm sm:text-base">
        <p className="rounded-xl bg-secondary px-5 py-4">available seats = seating capacity − occupied seats</p>
        <p className="rounded-xl bg-secondary px-5 py-4">total passengers = occupied seats + standing passengers</p>
        <p className="rounded-xl bg-secondary px-5 py-4">standing crowd = standing passengers ÷ conductor’s standing room estimate × 100</p>
      </div>

      <h2 className="mt-20 text-3xl font-bold">Standing crowd levels</h2>
      <p className="mt-2 text-sm text-muted-foreground">Prototype thresholds — adjustable, not an official standard.</p>
      <table className="mt-6 w-full text-left text-sm">
        <thead><tr className="border-b border-foreground"><th className="py-3 font-medium">Level</th><th className="py-3 font-medium">Area known (people / m²)</th><th className="py-3 font-medium">Area unknown (estimate)</th></tr></thead>
        <tbody className="divide-y divide-border tnum">
          <tr><td className="py-4"><LevelPill level="LOW" /></td><td>up to {T.standLowMaxPct}%</td><td>up to {T.countLowMax} standing</td></tr>
          <tr><td className="py-4"><LevelPill level="MODERATE" /></td><td>up to {T.standModerateMaxPct}%</td><td>up to {T.countModerateMax} standing</td></tr>
          <tr><td className="py-4"><LevelPill level="HIGH" /></td><td>above {T.standModerateMaxPct}%</td><td>above {T.countModerateMax} standing</td></tr>
          <tr><td className="py-4"><LevelPill level="UNKNOWN" /></td><td colSpan={2} className="font-sans">Missing, invalid or older than {T.staleAfterMs / 60000} min</td></tr>
        </tbody>
      </table>

      <h2 className="mt-20 text-3xl font-bold">Overall load</h2>
      <p className="mt-3 max-w-2xl text-muted-foreground">The higher of the standing crowd level and the seat level. Seats alone can raise the load to Moderate (above {T.seatsModerateAbovePct}% taken) but never to High — a bus with every seat taken and an empty aisle is not “crowded”.</p>
    </div>
  );
}
