export type CrowdLevel = "LOW" | "MODERATE" | "HIGH" | "UNKNOWN";

/** Data older than this is treated as outdated → UNKNOWN. */
export const STALE_AFTER_MS = 30 * 60 * 1000;

export interface CrowdResult {
  level: CrowdLevel;
  occupancy: number | null; // percentage, 0-100
  available: number | null;
  valid: boolean;
  error?: string;
}

export function validateInputs(capacity: unknown, occupied: unknown): string | null {
  const c = Number(capacity);
  const o = Number(occupied);
  if (capacity === "" || capacity === null || capacity === undefined) return "Enter the bus capacity.";
  if (occupied === "" || occupied === null || occupied === undefined) return "Enter the occupied seats.";
  if (!Number.isFinite(c) || !Number.isInteger(c) || c <= 0) return "Capacity must be a whole number above 0.";
  if (!Number.isFinite(o) || !Number.isInteger(o)) return "Occupied seats must be a whole number.";
  if (o < 0) return "Occupied seats cannot be negative.";
  if (o > c) return "Occupied seats cannot exceed capacity.";
  return null;
}

export function classifyPercent(pct: number): CrowdLevel {
  if (pct <= 40) return "LOW";
  if (pct <= 70) return "MODERATE";
  return "HIGH";
}

export function computeCrowd(
  capacity: unknown,
  occupied: unknown,
  lastUpdated?: number | null,
  now: number = Date.now(),
): CrowdResult {
  const error = validateInputs(capacity, occupied);
  if (error) return { level: "UNKNOWN", occupancy: null, available: null, valid: false, error };
  const c = Number(capacity);
  const o = Number(occupied);
  const occupancy = Math.round((o / c) * 1000) / 10;
  const available = c - o;
  if (lastUpdated == null || now - lastUpdated > STALE_AFTER_MS) {
    return { level: "UNKNOWN", occupancy, available, valid: true, error: "Data missing or outdated" };
  }
  return { level: classifyPercent(occupancy), occupancy, available, valid: true };
}

export const LEVEL_META: Record<CrowdLevel, { label: string; hint: string; cls: string }> = {
  LOW: { label: "Low", hint: "Plenty of seats", cls: "crowd-low" },
  MODERATE: { label: "Moderate", hint: "Some seats left", cls: "crowd-moderate" },
  HIGH: { label: "High", hint: "Very crowded", cls: "crowd-high" },
  UNKNOWN: { label: "Unknown", hint: "No recent data", cls: "crowd-unknown" },
};
