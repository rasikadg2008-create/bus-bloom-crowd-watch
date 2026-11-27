import { describe, it, expect } from "vitest";
import { computeCrowd, classifyDensity, classifyStandingCount } from "./crowd";
const now = 1_000_000_000;
const run = (seatCapacity: unknown, occupiedSeats: unknown, standing: unknown, standingArea?: unknown, t: number | null = now) =>
  computeCrowd({ seatCapacity, occupiedSeats, standing, standingArea }, t, now);

describe("crowd logic", () => {
  it("available seats = capacity - occupied", () => expect(run(28, 24, 18, 6).availableSeats).toBe(4));
  it("total passengers = occupied + standing", () => expect(run(28, 24, 18, 6).totalPassengers).toBe(42));
  it("density = standing / area", () => { const r = run(28, 24, 18, 6); expect(r.density).toBe(3); expect(r.standingBasis).toBe("density"); });
  it("user example: 4 seats, 18 standing → Moderate standing and overall", () => { const r = run(28, 24, 18, 6); expect(r.standingLevel).toBe("MODERATE"); expect(r.overallLevel).toBe("MODERATE"); });
  it("zero available seats does not mean High", () => { const r = run(30, 30, 0, 8); expect(r.availableSeats).toBe(0); expect(r.standingLevel).toBe("LOW"); expect(r.overallLevel).toBe("MODERATE"); });
  it("full seats with roomy standing area stays Low standing", () => expect(run(30, 30, 10, 8).standingLevel).toBe("LOW"));
  it("density thresholds", () => { expect(classifyDensity(2)).toBe("LOW"); expect(classifyDensity(4)).toBe("MODERATE"); expect(classifyDensity(4.1)).toBe("HIGH"); });
  it("no area → labelled estimate, no density", () => { const r = run(30, 30, 6); expect(r.density).toBeNull(); expect(r.standingBasis).toBe("estimate"); expect(r.standingLevel).toBe("LOW"); });
  it("count estimate thresholds", () => { expect(classifyStandingCount(10)).toBe("LOW"); expect(classifyStandingCount(25)).toBe("MODERATE"); expect(classifyStandingCount(26)).toBe("HIGH"); });
  it("rejects occupied > capacity", () => expect(run(40, 41, 0).valid).toBe(false));
  it("rejects negative standing", () => expect(run(40, 10, -1).valid).toBe(false));
  it("rejects zero standing area", () => expect(run(40, 10, 5, 0).valid).toBe(false));
  it("missing data is UNKNOWN", () => expect(run("", 10, 0).overallLevel).toBe("UNKNOWN"));
  it("outdated data is UNKNOWN", () => expect(run(50, 10, 0, 8, now - 31 * 60000).standingLevel).toBe("UNKNOWN"));
});
