import { describe, it, expect } from "vitest";
import { computeCrowd, classifyPercent } from "./crowd";
const now = 1_000_000_000;
describe("crowd logic", () => {
  it("0-40% is LOW", () => { expect(classifyPercent(40)).toBe("LOW"); expect(classifyPercent(0)).toBe("LOW"); });
  it("above 40 to 70 is MODERATE", () => { expect(classifyPercent(40.1)).toBe("MODERATE"); expect(classifyPercent(70)).toBe("MODERATE"); });
  it("above 70 is HIGH", () => expect(classifyPercent(70.1)).toBe("HIGH"));
  it("computes available and percent", () => {
    const r = computeCrowd(50, 20, now, now);
    expect(r.available).toBe(30); expect(r.occupancy).toBe(40); expect(r.level).toBe("LOW");
  });
  it("rejects occupied > capacity", () => expect(computeCrowd(40, 41, now, now).level).toBe("UNKNOWN"));
  it("rejects negative", () => expect(computeCrowd(40, -1, now, now).valid).toBe(false));
  it("missing data is UNKNOWN", () => expect(computeCrowd("", 10, now, now).level).toBe("UNKNOWN"));
  it("outdated data is UNKNOWN", () => expect(computeCrowd(50, 10, now - 31 * 60000, now).level).toBe("UNKNOWN"));
});
