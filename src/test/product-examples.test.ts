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

import { readFileSync } from "node:fs";
describe("separação entre exemplos e ofertas reais", () => {
  it("usa títulos distintos e aviso de imagens ilustrativas", () => {
    const showcase = readFileSync("src/components/landing/ProductShowcase.tsx", "utf8");
    const offers = readFileSync("src/components/landing/FeaturedOffers.tsx", "utf8");
    expect(showcase).toContain("Achadinhos que você pode encontrar por aqui.");
    expect(showcase).toContain(
      "Imagens ilustrativas. As ofertas e condições são divulgadas diretamente no grupo.",
    );
    expect(showcase).not.toMatch(/verificad/i);
    expect(offers).toContain("O que o Popinho garimpou?");
  });
});
