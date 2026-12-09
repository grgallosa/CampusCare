import { describe, expect, it } from "vitest";
import { LIFECYCLE, LIFE_IDX, MX, RT, TOT, mask, piiOf } from "@/lib/data";

describe("priority matrix", () => {
  it("maps impact x urgency to P1-P4", () => {
    expect(MX[0][0]).toBe(1); // campus-wide + high urgency
    expect(MX[1][1]).toBe(3); // department + medium
    expect(MX[2][2]).toBe(4); // single user + low
  });

  it("gives higher priority a shorter SLA", () => {
    expect(TOT[1]).toBeLessThan(TOT[2]);
    expect(RT[1]).toBeLessThan(RT[4]);
  });
});

describe("lifecycle", () => {
  it("keeps every status index in range", () => {
    for (const status of LIFECYCLE) {
      expect(LIFE_IDX[status]).toBeGreaterThanOrEqual(0);
      expect(LIFE_IDX[status]).toBeLessThan(LIFECYCLE.length);
    }
  });

  it("treats legacy status names as the first step", () => {
    expect(LIFE_IDX.Open).toBe(0);
    expect(LIFE_IDX.Submitted).toBe(0);
  });
});

describe("PII masking", () => {
  it("hides the local part of an email but keeps the domain", () => {
    expect(mask.email("gina.reyes@student.edu")).toBe("g••••••@student.edu");
  });

  it("keeps only the first and last digits of a phone number", () => {
    expect(mask.phone("09171234567")).toBe("09•••••••67");
  });

  it("derives a deterministic masked identity for a ticket", () => {
    const ticket = { id: "CIT-2026-1042", who: "G. Reyes" };
    const first = piiOf(ticket);
    const second = piiOf(ticket);
    expect(first).toEqual(second);
    expect(first.email).toMatch(/@student\.edu$/);
  });
});
