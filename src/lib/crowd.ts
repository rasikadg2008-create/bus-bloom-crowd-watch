export type CrowdLevel = "LOW" | "MODERATE" | "HIGH" | "UNKNOWN";

/** Prototype thresholds — tune here; every page reads from this object. */
export const THRESHOLDS = {
  /** Data older than this is outdated → UNKNOWN. */
  staleAfterMs: 30 * 60 * 1000,
  /** Standing density in persons per m² (used only when standing area is known). */
  densityLowMax: 2,
  densityModerateMax: 4,
  /** Fallback estimate by standing head-count when standing area is unknown. */
  countLowMax: 10,
  countModerateMax: 25,
  /** Seat occupancy % above which seats alone push overall load to Moderate. */
  seatsModerateAbovePct: 70,
};
export const STALE_AFTER_MS = THRESHOLDS.staleAfterMs;

export interface BusInput {
  seatCapacity: unknown;
  occupiedSeats: unknown;
  standing: unknown;
  standingArea?: unknown; // m², optional
}

export interface CrowdResult {
  valid: boolean;
  stale: boolean;
  error?: string;
  availableSeats: number | null;
  seatOccupancyPct: number | null;
  standing: number | null;
  totalPassengers: number | null;
  /** persons/m², only when standing area is known and valid */
  density: number | null;
  /** "density" = measured from area, "estimate" = head-count estimate */
  standingBasis: "density" | "estimate" | null;
  standingLevel: CrowdLevel;
  overallLevel: CrowdLevel;
}

const blank = (v: unknown) => v === "" || v === null || v === undefined;
const isInt = (n: number) => Number.isFinite(n) && Number.isInteger(n);

export function validateInputs(i: BusInput): string | null {
  if (blank(i.seatCapacity)) return "Enter the total seating capacity.";
  if (blank(i.occupiedSeats)) return "Enter the occupied seats.";
  if (blank(i.standing)) return "Enter the standing passenger count.";
  const c = Number(i.seatCapacity), o = Number(i.occupiedSeats), s = Number(i.standing);
  if (!isInt(c) || c <= 0) return "Seating capacity must be a whole number above 0.";
  if (!isInt(o)) return "Occupied seats must be a whole number.";
  if (o < 0) return "Occupied seats cannot be negative.";
  if (o > c) return "Occupied seats cannot exceed seating capacity.";
  if (!isInt(s)) return "Standing passengers must be a whole number.";
  if (s < 0) return "Standing passengers cannot be negative.";
  if (!blank(i.standingArea)) {
    const a = Number(i.standingArea);
    if (!Number.isFinite(a) || a <= 0) return "Standing area must be a number above 0, or left empty.";
  }
  return null;
}

export function classifyDensity(d: number): CrowdLevel {
  if (d <= THRESHOLDS.densityLowMax) return "LOW";
  if (d <= THRESHOLDS.densityModerateMax) return "MODERATE";
  return "HIGH";
}

export function classifyStandingCount(n: number): CrowdLevel {
  if (n <= THRESHOLDS.countLowMax) return "LOW";
  if (n <= THRESHOLDS.countModerateMax) return "MODERATE";
  return "HIGH";
}

const RANK: Record<CrowdLevel, number> = { UNKNOWN: -1, LOW: 0, MODERATE: 1, HIGH: 2 };

export function computeCrowd(i: BusInput, lastUpdated?: number | null, now: number = Date.now()): CrowdResult {
  const empty: CrowdResult = { valid: false, stale: false, availableSeats: null, seatOccupancyPct: null, standing: null, totalPassengers: null, density: null, standingBasis: null, standingLevel: "UNKNOWN", overallLevel: "UNKNOWN" };
  const error = validateInputs(i);
  if (error) return { ...empty, error };
  const c = Number(i.seatCapacity), o = Number(i.occupiedSeats), s = Number(i.standing);
  const area = blank(i.standingArea) ? null : Number(i.standingArea);
  const availableSeats = c - o;
  const seatOccupancyPct = Math.round((o / c) * 1000) / 10;
  const totalPassengers = o + s;
  const density = area ? Math.round((s / area) * 100) / 100 : null;
  const standingBasis = area ? "density" : "estimate";
  const base = { valid: true, availableSeats, seatOccupancyPct, standing: s, totalPassengers, density, standingBasis } as const;
  if (lastUpdated == null || now - lastUpdated > THRESHOLDS.staleAfterMs) {
    return { ...base, stale: true, error: "Data missing or outdated", standingLevel: "UNKNOWN", overallLevel: "UNKNOWN" };
  }
  const standingLevel = density != null ? classifyDensity(density) : classifyStandingCount(s);
  // Seats alone never make a bus "High": full seats with empty aisles is at most Moderate.
  const seatLevel: CrowdLevel = seatOccupancyPct > THRESHOLDS.seatsModerateAbovePct ? "MODERATE" : "LOW";
  const overallLevel = RANK[standingLevel] >= RANK[seatLevel] ? standingLevel : seatLevel;
  return { ...base, stale: false, standingLevel, overallLevel };
}

export const LEVEL_META: Record<CrowdLevel, { label: string; hint: string; cls: string }> = {
  LOW: { label: "Low", hint: "Comfortable", cls: "crowd-low" },
  MODERATE: { label: "Moderate", hint: "Getting busy", cls: "crowd-moderate" },
  HIGH: { label: "High", hint: "Very crowded", cls: "crowd-high" },
  UNKNOWN: { label: "Unknown", hint: "No recent data", cls: "crowd-unknown" },
};
