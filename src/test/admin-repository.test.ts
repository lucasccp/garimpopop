import { describe, expect, it, vi } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { readAdminIdentity, readAdminModule } from "@/lib/admin/repository.server";

function clientFor(role: "admin" | "editor" | null, active: boolean, validUser = true) {
  const maybeSingle = vi.fn().mockResolvedValue({
    data: { id: "user-id", display_name: "User", is_active: active },
    error: null,
  });
  const from = vi.fn(() => ({ select: () => ({ eq: () => ({ maybeSingle }) }) }));
  const client = {
    auth: {
      getUser: vi
        .fn()
        .mockResolvedValue({ data: { user: validUser ? { id: "user-id" } : null }, error: null }),
    },
    rpc: vi.fn().mockResolvedValue({ data: role, error: null }),
    from,
  };
  return { client: client as unknown as SupabaseClient<Database>, from };
}
describe("Administrative server repository authorization", () => {
  it("rejects invalid or expired sessions before reading a profile", async () => {
    const { client, from } = clientFor("admin", true, false);
    expect(await readAdminIdentity(client, "user-id")).toBe(null);
    expect(from).not.toHaveBeenCalled();
  });
  it("rejects a user without an administrative role", async () => {
    const { client } = clientFor(null, true);
    expect(await readAdminIdentity(client, "user-id")).toBe(null);
  });
  it("rejects inactive administrators despite a role", async () => {
    const { client } = clientFor("admin", false);
    expect(await readAdminIdentity(client, "user-id")).toBe(null);
  });
  it("accepts active administrators", async () => {
    const { client } = clientFor("admin", true);
    expect((await readAdminIdentity(client, "user-id"))?.role).toBe("admin");
  });
  it("accepts active editors", async () => {
    const { client } = clientFor("editor", true);
    expect((await readAdminIdentity(client, "user-id"))?.role).toBe("editor");
  });
  it("blocks editor access to audit before querying that table", async () => {
    const { client, from } = clientFor("editor", true);
    expect((await readAdminModule(client, "user-id", "audit")).authorized).toBe(false);
    expect(from.mock.calls).toHaveLength(1);
  });
});

it.each(["utm", "budget", "content"] as const)(
  "authorizes module %s without consulting campaign settings or analytics",
  async (module) => {
    const { client, from } = clientFor("admin", true);
    expect(await readAdminModule(client, "user-id", module)).toMatchObject({
      authorized: true,
      rows: [],
    });
    expect(from.mock.calls).toHaveLength(1);
  },
);
