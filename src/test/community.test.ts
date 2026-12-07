import { describe, expect, it } from "vitest";
import {
  groupChangeSchema,
  preferredCommunityGroup,
  type CommunityGroup,
} from "@/lib/admin/community";

const now = Date.parse("2026-12-07T12:00:00Z");
const group: CommunityGroup = {
  id: "1",
  name: "Comunidade",
  invite_url: "https://chat.whatsapp.com/ExampleInvite",
  operational_capacity: 100,
  current_members: 50,
  priority: 1,
  status: "active",
  members_updated_at: "2026-12-07T11:00:00Z",
  updated_at: "2026-12-07T11:00:00Z",
};

describe("community groups", () => {
  it("selects eligible groups by priority and breaks ties consistently", () => {
    const higher = { ...group, id: "3", priority: 2 };
    const tie = { ...higher, id: "2" };
    expect(preferredCommunityGroup([group, higher, tie], now)?.id).toBe("2");
    expect(preferredCommunityGroup([tie, higher, group], now)?.id).toBe("2");
  });

  it("excludes groups full, paused, stale or with invalid invites", () => {
    expect(
      preferredCommunityGroup(
        [
          { ...group, current_members: 100 },
          { ...group, status: "paused" },
          { ...group, members_updated_at: "2026-12-06T11:59:59Z" },
          { ...group, members_updated_at: "1970-01-01T00:00:00Z" },
          { ...group, invite_url: "https://www.scanhubapp.com.br/g/garimpopop" },
          { ...group, invite_url: "https://chat.whatsapp.com.example.com/Fake" },
        ],
        now,
      ),
    ).toBeNull();
  });

  it("requires capacity and an official invite and ignores observation fields in metadata updates", () => {
    const settings = { ...group, current_members: 100 };
    expect(
      groupChangeSchema.safeParse({
        operation: "create",
        settings: { ...settings, operational_capacity: 0 },
      }).success,
    ).toBe(false);
    const parsed = groupChangeSchema.parse({ operation: "create", settings });
    expect(parsed.settings).not.toHaveProperty("current_members");
    expect(parsed.settings).not.toHaveProperty("status");
  });
});
