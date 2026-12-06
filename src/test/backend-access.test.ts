import { describe, expect, it } from "vitest";

const url = import.meta.env["VITE_SUPABASE_URL"];
const key = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
const tables = [
  "admin_profiles",
  "user_roles",
  "whatsapp_groups",
  "group_member_snapshots",
  "marketplaces",
  "featured_offers",
  "showcase_products",
  "social_proof_events",
  "landing_page_settings",
  "analytics_events",
  "marketing_campaigns",
  "audit_logs",
];

describe.skipIf(!url || !key)("Connected backend: real anonymous access", () => {
  for (const table of tables) {
    it(`denies anonymous reads of ${table}`, async () => {
      const response = await fetch(`${url}/rest/v1/${table}?select=id&limit=1`, {
        headers: { apikey: key },
      });
      expect([401, 403]).toContain(response.status);
    });
  }
  it("does not expose privileged role checks through public RPC", async () => {
    const response = await fetch(`${url}/rest/v1/rpc/has_active_role`, {
      method: "POST",
      headers: { apikey: key, "Content-Type": "application/json" },
      body: JSON.stringify({ _user_id: "00000000-0000-0000-0000-000000000000", _role: "admin" }),
    });
    expect(response.status).toBe(404);
  });
});
