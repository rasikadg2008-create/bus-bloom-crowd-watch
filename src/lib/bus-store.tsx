import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { computeCrowd, type CrowdResult } from "./crowd";

export interface Bus {
  id: string;
  number: string;
  route: string;
  stops: string[];
  capacity: number | null;
  occupied: number | null;
  lastUpdated: number | null;
}

const KEY = "crowdflow-demo-buses-v1";
const SEED_OFFSETS: Record<string, number | null> = { b21a: 3, b45: 6, b7c: 95 }; // minutes ago

const SEED: Bus[] = [
  { id: "b21a", number: "21A", route: "Central Station → Tech Park", stops: ["Central Station", "City Mall", "University Gate", "Tech Park"], capacity: 50, occupied: 14, lastUpdated: null },
  { id: "b45", number: "45", route: "Old Town → Airport Road", stops: ["Old Town", "Market Square", "Ring Road", "Airport Road"], capacity: 45, occupied: 39, lastUpdated: null },
  { id: "b7c", number: "7C", route: "Lakeside → College Campus", stops: ["Lakeside", "Hospital Junction", "Library", "College Campus"], capacity: 40, occupied: 22, lastUpdated: null },
];

interface Ctx {
  buses: Bus[];
  now: number;
  ready: boolean;
  update: (id: string, capacity: number, occupied: number) => void;
  reset: () => void;
  crowd: (b: Bus) => CrowdResult;
}
const BusCtx = createContext<Ctx | null>(null);

function seeded(): Bus[] {
  const t = Date.now();
  return SEED.map((b) => {
    const m = SEED_OFFSETS[b.id];
    return { ...b, lastUpdated: m == null ? null : t - m * 60000 };
  });
}

export function BusProvider({ children }: { children: ReactNode }) {
  const [buses, setBuses] = useState<Bus[]>(SEED);
  const [now, setNow] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      setBuses(raw ? (JSON.parse(raw) as Bus[]) : seeded());
    } catch { setBuses(seeded()); }
    setNow(Date.now());
    setReady(true);
    const tick = setInterval(() => setNow(Date.now()), 15000);
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY && e.newValue) setBuses(JSON.parse(e.newValue) as Bus[]);
    };
    window.addEventListener("storage", onStorage);
    return () => { clearInterval(tick); window.removeEventListener("storage", onStorage); };
  }, []);

  const persist = (next: Bus[]) => {
    setBuses(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ }
  };

  const value: Ctx = {
    buses, now, ready,
    update: (id, capacity, occupied) => {
      const t = Date.now();
      setNow(t);
      persist(buses.map((b) => (b.id === id ? { ...b, capacity, occupied, lastUpdated: t } : b)));
    },
    reset: () => { const s = seeded(); setNow(Date.now()); persist(s); },
    crowd: (b) => (ready ? computeCrowd(b.capacity ?? "", b.occupied ?? "", b.lastUpdated, now) : { level: "UNKNOWN", occupancy: null, available: null, valid: false }),
  };
  return <BusCtx.Provider value={value}>{children}</BusCtx.Provider>;
}

export function useBuses() {
  const c = useContext(BusCtx);
  if (!c) throw new Error("useBuses must be inside BusProvider");
  return c;
}

export function timeAgo(ts: number | null, now: number) {
  if (!ts || !now) return "No data";
  const s = Math.max(0, Math.round((now - ts) / 1000));
  if (s < 60) return "Just now";
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  return `${Math.round(m / 60)} h ago`;
}

export function searchBuses(buses: Bus[], q: string, mode: "number" | "route") {
  const s = q.trim().toLowerCase();
  if (!s) return buses;
  return buses.filter((b) =>
    mode === "number"
      ? b.number.toLowerCase().includes(s)
      : b.route.toLowerCase().includes(s) || b.stops.some((x) => x.toLowerCase().includes(s)),
  );
}
