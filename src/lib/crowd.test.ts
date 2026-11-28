import { describe, it, expect } from "vitest";
import { computeCrowd, classifyPct, BUS_TYPES } from "./crowd";
import type { BusType } from "./crowd";
const now = 1_000_000_000;
const run = (busType: BusType, boarded: unknown, alighted: unknown, standingCapacity?: unknown, t: number | null = now) =>
  computeCrowd({ busType, boarded, alighted, standingCapacity }, t, now);

describe("crowd logic", () => {
  it("deluxe bus has 40 fixed seats", () => expect(BUS_TYPES.deluxe.seats).toBe(40));
  it("normal MTC bus has 59 fixed seats", () => expect(BUS_TYPES.mtc.seats).toBe(59));
  it("on board = boarded - got down", () => expect(run("deluxe", 50, 20, 20).totalPassengers).toBe(30));
  it("available seats drop as tickets are issued", () => expect(run("deluxe", 30, 0, 20).availableSeats).toBe(10));
  it("passengers beyond seats stand", () => { const r = run("mtc", 80, 0, 30); expect(r.availableSeats).toBe(0); expect(r.standing).toBe(21); });
  it("standing crowd = % of standing room", () => expect(run("deluxe", 50, 0, 20).standingFillPct).toBe(50));
  it("standing % thresholds", () => { expect(classifyPct(40)).toBe("LOW"); expect(classifyPct(70)).toBe("MODERATE"); expect(classifyPct(71)).toBe("HIGH"); });
  it("full seats with an empty aisle is not High", () => { const r = run("deluxe", 40, 0, 20); expect(r.standingLevel).toBe("LOW"); expect(r.overallLevel).toBe("MODERATE"); });
  it("unknown standing room → labelled estimate", () => expect(run("deluxe", 45, 0, "").standingBasis).toBe("estimate"));
  it("rejects more got down than boarded", () => expect(run("deluxe", 5, 6).valid).toBe(false));
  it("outdated data is UNKNOWN", () => expect(run("mtc", 10, 0, 30, now - 31 * 60000).overallLevel).toBe("UNKNOWN"));
});
