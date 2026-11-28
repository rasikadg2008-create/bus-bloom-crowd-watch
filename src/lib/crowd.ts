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
  /** % of the conductor's "people who can stand" estimate that is in use. */
  standLowMaxPct: 40,
  standModerateMaxPct: 70,
  /** Fallback head-count estimate when standing room is unknown. */
  countLowMax: 10,
  countModerateMax: 25,
  /** Seat occupancy % above which seats alone push overall load to Moderate. */
  seatsModerateAbovePct: 70,
};

export interface BusInput {
  busType: BusType;
  boarded: unknown; // tickets issued (boardings)
  alighted: unknown; // passengers got down
  standingCapacity?: unknown; // approx. people who can stand, from conductor
}

export interface CrowdResult {
  valid: boolean;
  stale: boolean;
  error?: string;
  seatCapacity: number;
  occupiedSeats: number | null;
  availableSeats: number | null;
  seatOccupancyPct: number | null;
  standing: number | null;
  totalPassengers: number | null;
  standingCapacity: number | null;
  standingFillPct: number | null;
  standingBasis: "capacity" | "estimate" | null;
  standingLevel: CrowdLevel;
  overallLevel: CrowdLevel;
}

const blank = (v: unknown) => v === "" || v === null || v === undefined;
const isInt = (n: number) => Number.isFinite(n) && Number.isInteger(n);

export function validateInputs(i: BusInput): string | null {
  if (!BUS_TYPES[i.busType]) return "Unknown bus type.";
  if (blank(i.boarded) || blank(i.alighted)) return "Ticket data missing.";
  const b = Number(i.boarded), a = Number(i.alighted);
  if (!isInt(b) || b < 0 || !isInt(a) || a < 0) return "Ticket counts must be whole numbers, 0 or more.";
  if (a > b) return "More passengers got down than boarded.";
  if (!blank(i.standingCapacity)) {
    const s = Number(i.standingCapacity);
    if (!isInt(s) || s < 0) return "Standing room must be a whole number, 0 or more.";
  }
  return null;
}

export function classifyPct(p: number): CrowdLevel {
  if (p <= THRESHOLDS.standLowMaxPct) return "LOW";
  if (p <= THRESHOLDS.standModerateMaxPct) return "MODERATE";
  return "HIGH";
}
export function classifyStandingCount(n: number): CrowdLevel {
  if (n <= THRESHOLDS.countLowMax) return "LOW";
  if (n <= THRESHOLDS.countModerateMax) return "MODERATE";
  return "HIGH";
}

const RANK: Record<CrowdLevel, number> = { UNKNOWN: -1, LOW: 0, MODERATE: 1, HIGH: 2 };

export function computeCrowd(i: BusInput, lastUpdated?: number | null, now: number = Date.now()): CrowdResult {
  const seatCapacity = BUS_TYPES[i.busType]?.seats ?? 0;
  const empty: CrowdResult = { valid: false, stale: false, seatCapacity, occupiedSeats: null, availableSeats: null, seatOccupancyPct: null, standing: null, totalPassengers: null, standingCapacity: null, standingFillPct: null, standingBasis: null, standingLevel: "UNKNOWN", overallLevel: "UNKNOWN" };
  const error = validateInputs(i);
  if (error) return { ...empty, error };
  const onBoard = Number(i.boarded) - Number(i.alighted);
  // Passengers take seats first; everyone beyond the seats stands.
  const occupiedSeats = Math.min(onBoard, seatCapacity);
  const standing = onBoard - occupiedSeats;
  const standingCapacity = blank(i.standingCapacity) ? null : Number(i.standingCapacity);
  const standingFillPct = standingCapacity == null ? null : standingCapacity === 0 ? (standing > 0 ? 100 : 0) : Math.round((standing / standingCapacity) * 100);
  const seatOccupancyPct = Math.round((occupiedSeats / seatCapacity) * 1000) / 10;
  const base = { valid: true, seatCapacity, occupiedSeats, availableSeats: seatCapacity - occupiedSeats, seatOccupancyPct, standing, totalPassengers: onBoard, standingCapacity, standingFillPct, standingBasis: standingCapacity == null ? "estimate" : "capacity" } as const;
  if (lastUpdated == null || now - lastUpdated > THRESHOLDS.staleAfterMs) {
    return { ...base, stale: true, error: "Data missing or outdated", standingLevel: "UNKNOWN", overallLevel: "UNKNOWN" };
  }
  const standingLevel = standingFillPct != null ? classifyPct(standingFillPct) : classifyStandingCount(standing);
  // Seats alone never make a bus "High".
  const seatLevel: CrowdLevel = seatOccupancyPct > THRESHOLDS.seatsModerateAbovePct ? "MODERATE" : "LOW";
  const overallLevel = RANK[standingLevel] >= RANK[seatLevel] ? standingLevel : seatLevel;
  return { ...base, stale: false, standingLevel, overallLevel };
}

export const LEVEL_META: Record<CrowdLevel, { cls: string }> = {
  LOW: { cls: "crowd-low" },
  MODERATE: { cls: "crowd-moderate" },
  HIGH: { cls: "crowd-high" },
  UNKNOWN: { cls: "crowd-unknown" },
};
