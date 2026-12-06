import { describe, expect, it } from "vitest";
import { landingConfig } from "@/config/landing";

const { meetPopinho } = landingConfig.copy;

/**
 * The closing push is aggressive by wording, not by invented facts:
 * no counts, percentages, prices or time limits may appear there.
 */
describe("final call to action copy", () => {
  it("shows a closing push with a button and a reassurance line", () => {
    expect(meetPopinho.closingHeadline.trim().length).toBeGreaterThan(0);
    expect(meetPopinho.closingSupport.trim().length).toBeGreaterThan(0);
    expect(meetPopinho.closingMicrocopy.trim().length).toBeGreaterThan(0);
    expect(landingConfig.copy.cta.meetPopinho.trim().length).toBeGreaterThan(0);
  });

  it("never states invented scarcity numbers, prices or time limits", () => {
    const copy = [
      meetPopinho.closingHeadline,
      meetPopinho.closingSupport,
      meetPopinho.closingMicrocopy,
      landingConfig.copy.cta.meetPopinho,
      landingConfig.copy.cta.sticky,
    ].join(" ");
    expect(copy).not.toMatch(/\d/);
    expect(copy.toLowerCase()).not.toContain("vagas");
    expect(copy.toLowerCase()).not.toContain("horas");
    expect(copy.toLowerCase()).not.toContain("desconto");
  });
});
