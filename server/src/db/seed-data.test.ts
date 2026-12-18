// @vitest-environment node

import { describe, expect, it } from "vitest";
import { seedHospitals } from "./seed-data.js";

const REAL_HOSPITAL_NAMES = [
  /aiims/i,
  /all india institute/i,
  /\bmax\b/i,
  /fortis/i,
  /apollo/i,
  /safdarjung/i,
  /ganga\s*ram/i,
  /medanta/i,
  /escorts/i,
  /lok\s*nayak/i,
  /\bLNJP\b/,
  /ram\s*manohar/i,
  /batra/i,
  /moolchand/i,
  /manipal/i,
  /narayana/i,
  /artemis/i,
];

describe("seed hospitals", () => {
  it("uses only synthetic hospital names", () => {
    expect(seedHospitals.length).toBeGreaterThan(0);

    for (const hospital of seedHospitals) {
      for (const pattern of REAL_HOSPITAL_NAMES) {
        expect(hospital.name, `"${hospital.name}" matches ${pattern}`).not.toMatch(pattern);
      }
    }
  });

  it("has unique hospital names", () => {
    const names = seedHospitals.map((hospital) => hospital.name);
    expect(new Set(names).size).toBe(names.length);
  });
});
