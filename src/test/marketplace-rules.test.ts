import { describe, expect, it } from "vitest";
import { getActiveMarketplaces, type Marketplace } from "@/lib/marketplace-rules";
import { landingConfig } from "@/config/landing";

const configured: Marketplace = {
  name: "Loja de teste",
  logo: "/test/official-logo.svg",
  active: true,
  used: true,
  order: 2,
};

describe("public marketplace visibility", () => {
  it("configures exactly the three marketplaces the user confirmed as used", () => {
    expect(landingConfig.marketplaces.filter((item) => item.used).map((item) => item.name)).toEqual(
      ["Mercado Livre", "Amazon", "Shopee"],
    );
  });
  it("keeps the section empty without configured marketplaces", () => {
    expect(getActiveMarketplaces([])).toEqual([]);
  });
  it("excludes inactive marketplaces", () => {
    expect(getActiveMarketplaces([{ ...configured, active: false }])).toEqual([]);
  });
  it("excludes marketplaces not actually used", () => {
    expect(getActiveMarketplaces([{ ...configured, used: false }])).toEqual([]);
  });
  it("excludes missing official logos", () => {
    expect(getActiveMarketplaces([{ ...configured, logo: " " }])).toEqual([]);
  });
  it("excludes missing names", () => {
    expect(getActiveMarketplaces([{ ...configured, name: " " }])).toEqual([]);
  });
  it("displays configured, active, used marketplaces in configured order without mutating input", () => {
    const first = { ...configured, name: "Outra loja de teste", order: 1 };
    const items = [configured, first];
    expect(getActiveMarketplaces(items)).toEqual([first, configured]);
    expect(items).toEqual([configured, first]);
  });
});
