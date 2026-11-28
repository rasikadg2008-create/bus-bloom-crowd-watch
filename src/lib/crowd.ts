export type CrowdLevel = "LOW" | "MODERATE" | "HIGH" | "UNKNOWN";
export type BusType = "deluxe" | "mtc";

/** Seat capacity is fixed by bus type — conductors never enter it. */
export const BUS_TYPES: Record<BusType, { seats: number }> = {
  deluxe: { seats: 40 },
  mtc: { seats: 59 },
};

/** Prototype thresholds — tune here; every page reads from this object. */
export const THRESHOLDS = {
  staleAfterMs: 30 * 60 * 1000,
};

export interface BusInput {
  busType: BusType;
  /** Conductor's exact count of free seats. */
  availableSeats?: unknown;
  /** Conductor's read of the standing crowd: LOW, MODERATE or HIGH. */
  standingLevel?: unknown;
}

export interface CrowdResult {
  valid: boolean;
  stale: boolean;
  error?: string;
  seatCapacity: number;
  availableSeats: number | null;
  seatOccupancyPct: number | null;
  standingLevel: CrowdLevel;
  overallLevel: CrowdLevel;
}

const LEVELS: CrowdLevel[] = ["LOW", "MODERATE", "HIGH"];
const blank = (v: unknown) => v === "" || v === null || v === undefined;
const isInt = (n: number) => Number.isFinite(n) && Number.isInteger(n);

export function validateInputs(i: BusInput): string | null {
  if (!BUS_TYPES[i.busType]) return "Unknown bus type.";
  if (blank(i.availableSeats)) return "Seat data missing.";
  const s = Number(i.availableSeats);
  const capacity = BUS_TYPES[i.busType].seats;
  if (!isInt(s) || s < 0) return "Available seats must be a whole number, 0 or more.";
  if (s > capacity) return `Available seats can't be more than the ${capacity} seats on this bus.`;
  if (blank(i.standingLevel) || !LEVELS.includes(i.standingLevel as CrowdLevel)) return "Standing crowd level missing.";
  return null;
}

export function computeCrowd(i: BusInput, lastUpdated?: number | null, now: number = Date.now()): CrowdResult {
  const seatCapacity = BUS_TYPES[i.busType]?.seats ?? 0;
  const empty: CrowdResult = { valid: false, stale: false, seatCapacity, availableSeats: null, seatOccupancyPct: null, standingLevel: "UNKNOWN", overallLevel: "UNKNOWN" };
  const error = validateInputs(i);
  if (error) return { ...empty, error };
  const availableSeats = Number(i.availableSeats);
  const seatOccupancyPct = Math.round(((seatCapacity - availableSeats) / seatCapacity) * 1000) / 10;
  const base = { valid: true, seatCapacity, availableSeats, seatOccupancyPct } as const;
  if (lastUpdated == null || now - lastUpdated > THRESHOLDS.staleAfterMs) {
    return { ...base, stale: true, error: "Data missing or outdated", standingLevel: "UNKNOWN", overallLevel: "UNKNOWN" };
  }
  const standingLevel = i.standingLevel as CrowdLevel;
  return { ...base, stale: false, standingLevel, overallLevel: standingLevel };
}

export const LEVEL_META: Record<CrowdLevel, { cls: string }> = {
  LOW: { cls: "crowd-low" },
  MODERATE: { cls: "crowd-moderate" },
  HIGH: { cls: "crowd-high" },
  UNKNOWN: { cls: "crowd-unknown" },
};
