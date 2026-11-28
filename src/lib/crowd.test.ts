import { describe, it, expect } from "vitest";
import { computeCrowd, BUS_TYPES } from "./crowd";
import type { BusType, CrowdLevel } from "./crowd";
const now = 1_000_000_000;
const run = (busType: BusType, availableSeats: unknown, standingLevel: unknown, t: number | null = now) =>
  computeCrowd({ busType, availableSeats, standingLevel }, t, now);

describe("crowd logic", () => {
  it("deluxe bus has 40 fixed seats", () => expect(BUS_TYPES.deluxe.seats).toBe(40));
  it("normal MTC bus has 59 fixed seats", () => expect(BUS_TYPES.mtc.seats).toBe(59));
  it("reports the conductor's exact seat count", () => expect(run("deluxe", 12, "LOW").availableSeats).toBe(12));
  it("standing level passes through to overall", () => {
    const levels: CrowdLevel[] = ["LOW", "MODERATE", "HIGH"];
    for (const l of levels) { const r = run("deluxe", 10, l); expect(r.standingLevel).toBe(l); expect(r.overallLevel).toBe(l); }
  });
  it("rejects seats above capacity", () => expect(run("deluxe", 41, "LOW").valid).toBe(false));
  it("rejects negative or fractional seats", () => { expect(run("deluxe", -1, "LOW").valid).toBe(false); expect(run("deluxe", 2.5, "LOW").valid).toBe(false); });
  it("rejects an invalid crowd level", () => expect(run("deluxe", 10, "PACKED").valid).toBe(false));
  it("missing seat data is invalid", () => expect(run("deluxe", "", "LOW").valid).toBe(false));
  it("missing crowd level is invalid", () => expect(run("deluxe", 10, "").valid).toBe(false));
  it("outdated data is UNKNOWN", () => { const r = run("mtc", 10, "HIGH", now - 31 * 60000); expect(r.overallLevel).toBe("UNKNOWN"); expect(r.availableSeats).toBe(10); });
});
