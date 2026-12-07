import { describe, expect, it } from "vitest";
import { landingConfig } from "@/config/landing";
import {
  getDiscountPercent,
  getGroupAvailability,
  isValidWhatsAppGroupUrl,
} from "@/lib/landing-rules";

const NOW = Date.parse("2026-12-06T12:00:00Z");
const fresh = "2026-12-06T11:00:00Z";

describe("group availability", () => {
  it("is unavailable without real data", () => {
    expect(getGroupAvailability(null, NOW).status).toBe("unavailable");
  });
  it("is unavailable when data is older than 24h", () => {
    expect(
      getGroupAvailability({ capacity: 100, members: 10, updatedAt: "2026-12-05T11:00:00Z" }, NOW)
        .status,
    ).toBe("unavailable");
  });
  it("is unavailable for invalid capacity", () => {
    expect(getGroupAvailability({ capacity: 0, members: 0, updatedAt: fresh }, NOW).status).toBe(
      "unavailable",
    );
  });
  it("computes states from occupancy", () => {
    expect(getGroupAvailability({ capacity: 100, members: 50, updatedAt: fresh }, NOW).status).toBe(
      "available",
    );
    expect(getGroupAvailability({ capacity: 100, members: 70, updatedAt: fresh }, NOW).status).toBe(
      "filling",
    );
    expect(getGroupAvailability({ capacity: 100, members: 90, updatedAt: fresh }, NOW).status).toBe(
      "last_spots",
    );
    const full = getGroupAvailability({ capacity: 100, members: 120, updatedAt: fresh }, NOW);
    expect(full.status).toBe("full");
    expect(full.spotsLeft).toBe(0);
  });
});

describe("whatsapp link", () => {
  it("accepts the approved public ScanHub destination", () => {
    expect(landingConfig.links.whatsappGroup).toBe("https://www.scanhubapp.com.br/g/garimpopop");
    expect(isValidWhatsAppGroupUrl(landingConfig.links.whatsappGroup)).toBe(true);
  });

  it("rejects empty or non-WhatsApp links", () => {
    expect(isValidWhatsAppGroupUrl("")).toBe(false);
    expect(isValidWhatsAppGroupUrl("https://example.com/x")).toBe(false);
    expect(isValidWhatsAppGroupUrl("http://chat.whatsapp.com/abc")).toBe(false);
  });
  it("accepts a WhatsApp group invite", () => {
    expect(isValidWhatsAppGroupUrl("https://chat.whatsapp.com/AbC123")).toBe(true);
  });
});

describe("discount", () => {
  it("hides discount without a verified previous price", () => {
    expect(
      getDiscountPercent({ price: 80, previousPrice: 100, previousPriceVerified: false }),
    ).toBeNull();
    expect(getDiscountPercent({ price: 80, previousPriceVerified: true })).toBeNull();
  });
  it("hides discount when previous price is not higher", () => {
    expect(
      getDiscountPercent({ price: 100, previousPrice: 100, previousPriceVerified: true }),
    ).toBeNull();
  });
  it("computes rounded discount", () => {
    expect(getDiscountPercent({ price: 75, previousPrice: 100, previousPriceVerified: true })).toBe(
      25,
    );
  });
});
