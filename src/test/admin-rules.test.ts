import { describe, expect, it } from "vitest";
import {
  canAccessModule,
  safeAdminRedirect,
  groupSchema,
  campaignSchema,
  isOfferCurrent,
  offerDiscount,
  moduleIds,
  resetPasswordSchema,
} from "@/lib/admin/rules";

describe("Administrative permissions", () => {
  it("allows active admin role in every module", () => {
    expect(moduleIds.every((module) => canAccessModule("admin", module))).toBe(true);
  });
  it("denies users without an active administrative role", () => {
    expect(moduleIds.some((module) => canAccessModule(null, module))).toBe(false);
  });
  it("allows editors to read operational content", () => {
    expect(
      (["groups", "social-proof", "campaigns", "content", "utm"] as const).every((module) =>
        canAccessModule("editor", module),
      ),
    ).toBe(true);
  });
  it("denies editors users, permissions, private settings, analytics and audit", () => {
    expect(canAccessModule("editor", "users")).toBe(false);
    expect(canAccessModule("editor", "settings")).toBe(false);
    expect(canAccessModule("editor", "audit")).toBe(false);
    expect(canAccessModule("editor", "analytics")).toBe(false);
    expect(canAccessModule("editor", "budget")).toBe(false);
  });
  it("rejects external redirects and login/reset loops", () => {
    expect(safeAdminRedirect("https://attacker.example")).toBe("/admin/dashboard");
    expect(safeAdminRedirect("//attacker.example")).toBe("/admin/dashboard");
    expect(safeAdminRedirect("/admin/login")).toBe("/admin/dashboard");
    expect(safeAdminRedirect("/admin/groups")).toBe("/admin/groups");
    expect(safeAdminRedirect("/admin/offers")).toBe("/admin/dashboard");
    expect(safeAdminRedirect("/admin/marketplaces")).toBe("/admin/dashboard");
  });
});

describe("Future write contracts", () => {
  const group = {
    name: "Grupo",
    invite_url: "https://chat.whatsapp.com/real-invite",
    operational_capacity: 100,
    current_members: 70,
    status: "active",
  };
  it("requires positive operational capacity", () => {
    expect(groupSchema.safeParse({ ...group, operational_capacity: 0 }).success).toBe(false);
    expect(groupSchema.safeParse(group).success).toBe(true);
  });
  it("rejects negative member counts", () => {
    expect(groupSchema.safeParse({ ...group, current_members: -1 }).success).toBe(false);
  });
  it("requires an official HTTPS WhatsApp link", () => {
    expect(
      groupSchema.safeParse({
        ...group,
        invite_url: "https://chat.whatsapp.com.attacker.example/test",
      }).success,
    ).toBe(false);
    expect(
      groupSchema.safeParse({ ...group, invite_url: "http://chat.whatsapp.com/test" }).success,
    ).toBe(false);
  });
  it("only accepts specified group statuses", () => {
    expect(groupSchema.safeParse({ ...group, status: "unknown" }).success).toBe(false);
  });
  it("rejects negative investments", () => {
    expect(
      campaignSchema.safeParse({
        budget: -1,
        actual_spend: 0,
        start_date: "2026-12-06",
        end_date: null,
      }).success,
    ).toBe(false);
  });
  it("rejects campaigns ending before the start", () => {
    expect(
      campaignSchema.safeParse({
        budget: 0,
        actual_spend: 0,
        start_date: "2026-12-06",
        end_date: "2026-12-05",
      }).success,
    ).toBe(false);
  });
  it("requires matching passwords for reset", () => {
    expect(
      resetPasswordSchema.safeParse({
        password: "valid-password",
        confirmation: "different-password",
      }).success,
    ).toBe(false);
    expect(
      resetPasswordSchema.safeParse({ password: "valid-password", confirmation: "valid-password" })
        .success,
    ).toBe(true);
  });
});

describe("Real offer rules", () => {
  const now = Date.parse("2026-12-06T17:00:00Z");
  const offer = {
    status: "active" as const,
    current_price: 100,
    last_verified_at: "2026-12-06T16:00:00Z",
    starts_at: null,
    expires_at: "2026-12-06T18:00:00Z",
  };
  it("rejects expired active offers", () => {
    expect(isOfferCurrent({ ...offer, expires_at: "2026-12-06T17:00:00Z" }, now)).toBe(false);
    expect(isOfferCurrent(offer, now)).toBe(true);
  });
  it("rejects unverified active offers", () => {
    expect(isOfferCurrent({ ...offer, last_verified_at: null }, now)).toBe(false);
  });
  it("rejects nonpositive prices", () => {
    expect(isOfferCurrent({ ...offer, current_price: 0 }, now)).toBe(false);
  });
  it("rejects future offer periods", () => {
    expect(isOfferCurrent({ ...offer, starts_at: "2026-12-07T00:00:00Z" }, now)).toBe(false);
  });
  it("only computes verified discount from a higher previous price", () => {
    expect(
      offerDiscount({ current_price: 100, previous_price: 200, previous_price_verified: true }),
    ).toBe(50);
    expect(
      offerDiscount({ current_price: 100, previous_price: 200, previous_price_verified: false }),
    ).toBe(null);
    expect(
      offerDiscount({ current_price: 100, previous_price: 90, previous_price_verified: true }),
    ).toBe(null);
  });
});
