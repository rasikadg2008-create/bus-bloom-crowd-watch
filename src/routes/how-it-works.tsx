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
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground">The conductor reports two things: the exact number of free seats and how crowded the standing area is. CrowdFlow turns them into answers a passenger can read in a second.</p>

      <ol className="mt-14 divide-y divide-border border-y border-border">
        {[
          ["Conductor update", "The exact number of available seats and one of three standing-crowd levels: Low, Moderate or High."],
          ["Timestamp", `Every update is time-stamped. Anything older than ${T.staleAfterMs / 60000} minutes shows as Unknown.`],
          ["Calculation", "Available seats are shown as reported; the standing crowd level is the conductor's direct read."],
          ["Passenger view", "Each measurement is shown on its own, plus one overall load."],
        ].map(([t, d], i) => (
          <li key={t} className="grid grid-cols-[3rem_1fr] gap-4 py-6"><span className="tnum text-sm text-primary">0{i + 1}</span><div><h2 className="text-xl font-semibold">{t}</h2><p className="mt-1 text-muted-foreground">{d}</p></div></li>
        ))}
      </ol>

      <h2 className="mt-20 text-3xl font-bold">The report</h2>
      <div className="mt-6 space-y-3 tnum text-sm sm:text-base">
        <p className="rounded-xl bg-secondary px-5 py-4">seats available — counted exactly by the conductor</p>
        <p className="rounded-xl bg-secondary px-5 py-4">standing crowd — Low, Moderate or High, chosen by the conductor</p>
      </div>

      <h2 className="mt-20 text-3xl font-bold">Standing crowd levels</h2>
      <table className="mt-6 w-full text-left text-sm">
        <thead><tr className="border-b border-foreground"><th className="py-3 font-medium">Level</th><th className="py-3 font-medium">What it means</th></tr></thead>
        <tbody className="divide-y divide-border">
          <tr><td className="py-4"><LevelPill level="LOW" /></td><td>Plenty of room to stand and move.</td></tr>
          <tr><td className="py-4"><LevelPill level="MODERATE" /></td><td>Comfortable, but the aisle is filling up.</td></tr>
          <tr><td className="py-4"><LevelPill level="HIGH" /></td><td>Standing area is packed.</td></tr>
          <tr><td className="py-4"><LevelPill level="UNKNOWN" /></td><td className="font-sans">Missing or older than {T.staleAfterMs / 60000} min</td></tr>
        </tbody>
      </table>

      <h2 className="mt-20 text-3xl font-bold">Overall load</h2>
      <p className="mt-3 max-w-2xl text-muted-foreground">The standing crowd level reported by the conductor. If either input is missing or older than {T.staleAfterMs / 60000} minutes, the overall load shows as Unknown.</p>
    </div>
  );
}
