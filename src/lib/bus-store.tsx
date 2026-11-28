import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { computeCrowd, type BusType, type CrowdResult, type CrowdLevel } from "./crowd";

export interface Bus {
  id: string;
  number: string;
  route: string;
  stops: string[];
  type: BusType;
  /** Conductor's exact count of free seats. */
  availableSeats: number | null;
  /** Conductor's read of the standing crowd. null = unknown. */
  standingLevel: CrowdLevel | null;
  lastUpdated: number | null;
}

const KEY = "crowdflow-demo-buses-v4";
const SEED_OFFSETS: Record<string, number> = { b21g: 2, b570: 4, b121a: 1, b47d: 95 };
const SEED: Bus[] = [
  { id: "b21g", number: "21G", route: "Broadway → Tambaram", stops: ["Broadway", "Central", "Guindy", "Tambaram"], type: "mtc", availableSeats: 12, standingLevel: "MODERATE", lastUpdated: null },
  { id: "b570", number: "570", route: "CMBT → Kelambakkam", stops: ["CMBT", "Vadapalani", "Thiruvanmiyur", "Kelambakkam"], type: "deluxe", availableSeats: 25, standingLevel: "LOW", lastUpdated: null },
  { id: "b121a", number: "121A", route: "CMBT → Manali", stops: ["CMBT", "Perambur", "Madhavaram", "Manali"], type: "mtc", availableSeats: 5, standingLevel: "HIGH", lastUpdated: null },
  { id: "b47d", number: "47D", route: "Anna Nagar → Besant Nagar", stops: ["Anna Nagar", "Egmore", "Mylapore", "Besant Nagar"], type: "deluxe", availableSeats: 30, standingLevel: "LOW", lastUpdated: null },
];

interface Ctx {
  buses: Bus[];
  now: number;
  ready: boolean;
  update: (id: string, v: { availableSeats: number; standingLevel: CrowdLevel }) => void;
  reset: () => void;
  crowd: (b: Bus) => CrowdResult;
}
const BusCtx = createContext<Ctx | null>(null);

function seeded(): Bus[] {
  const t = Date.now();
  return SEED.map((b) => ({ ...b, lastUpdated: t - (SEED_OFFSETS[b.id] ?? 0) * 60000 }));
}

export function BusProvider({ children }: { children: ReactNode }) {
  const [buses, setBuses] = useState<Bus[]>(SEED);
  const [now, setNow] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try { const raw = localStorage.getItem(KEY); setBuses(raw ? (JSON.parse(raw) as Bus[]) : seeded()); } catch { setBuses(seeded()); }
    setNow(Date.now()); setReady(true);
    const tick = setInterval(() => setNow(Date.now()), 15000);
    const onStorage = (e: StorageEvent) => { if (e.key === KEY && e.newValue) setBuses(JSON.parse(e.newValue) as Bus[]); };
    window.addEventListener("storage", onStorage);
    return () => { clearInterval(tick); window.removeEventListener("storage", onStorage); };
  }, []);

  const update = (id: string, v: { availableSeats: number; standingLevel: CrowdLevel }) => {
    const t = Date.now();
    setNow(t);
    setBuses((prev) => {
      const next = prev.map((b) => (b.id === id ? { ...b, ...v, lastUpdated: t } : b));
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  };

  const reset = () => { const s = seeded(); setNow(Date.now()); setBuses(s); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* ignore */ } };

  const value: Ctx = {
    buses, now, ready, update, reset,
    crowd: (b) => ready
      ? computeCrowd({ busType: b.type, availableSeats: b.availableSeats ?? "", standingLevel: b.standingLevel ?? "" }, b.lastUpdated, now)
      : computeCrowd({ busType: b.type, availableSeats: "", standingLevel: "" }),
  };
  return <BusCtx.Provider value={value}>{children}</BusCtx.Provider>;
}

export function useBuses() {
  const c = useContext(BusCtx);
  if (!c) throw new Error("useBuses must be inside BusProvider");
  return c;
}

export function minutesAgo(ts: number | null, now: number): number | null {
  if (!ts || !now) return null;
  return Math.max(0, Math.round((now - ts) / 60000));
}

export function searchBuses(buses: Bus[], q: string) {
  const s = q.trim().toLowerCase();
  if (!s) return buses;
  return buses.filter((b) => b.number.toLowerCase().includes(s) || b.route.toLowerCase().includes(s) || b.stops.some((x) => x.toLowerCase().includes(s)));
}
