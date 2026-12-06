import { describe, expect, it } from "vitest";
import { landingConfig } from "@/config/landing";

describe("authorized illustrative showcase", () => {
  it("keeps simulated products separate from real prices and purchase destinations", () => {
    expect(landingConfig.productShowcase.visible).toBe(true);
    expect(landingConfig.productShowcase.items.map((item) => item.name)).toEqual([
      "Air Fryer",
      "Fone Bluetooth",
      "Parafusadeira",
      "Robô aspirador",
    ]);
    expect(landingConfig.featuredOffers.items).toEqual([]);
    for (const product of landingConfig.productShowcase.items) {
      expect(product).not.toHaveProperty("price");
      expect(product).not.toHaveProperty("url");
      expect(product).not.toHaveProperty("updatedAt");
      expect(product.imageUrl).toMatch(/^\/__l5e\/assets-v1\//);
    }
  });
});
