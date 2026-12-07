import { z } from "zod";
import { getGroupAvailability } from "@/lib/landing-rules";
import type { Database } from "@/integrations/supabase/types";

export type CommunityGroup = Pick<
  Database["public"]["Tables"]["whatsapp_groups"]["Row"],
  | "id"
  | "name"
  | "invite_url"
  | "operational_capacity"
  | "current_members"
  | "status"
  | "priority"
  | "members_updated_at"
  | "updated_at"
>;

export function isOfficialGroupInvite(value: string): boolean {
  return /^https:\/\/chat\.whatsapp\.com\/[A-Za-z0-9_-]+(?:\?[^#\s]*)?$/.test(value);
}

export const groupSettingsSchema = z.object({
  name: z.string().trim().min(2).max(120),
  invite_url: z
    .string()
    .trim()
    .refine(isOfficialGroupInvite, "Use um convite de grupo do WhatsApp."),
  operational_capacity: z.number().int().positive().max(2147483647),
  priority: z.number().int().min(-2147483648).max(2147483647),
  status: z.enum(["standby", "active", "paused", "full", "archived"]),
});

export const groupChangeSchema = z.discriminatedUnion("operation", [
  z.object({
    operation: z.literal("create"),
    settings: groupSettingsSchema.omit({ status: true }),
  }),
  z.object({
    operation: z.literal("edit"),
    id: z.uuid(),
    updatedAt: z.iso.datetime({ offset: true }),
    settings: groupSettingsSchema,
  }),
]);

export function communityAvailability(group: CommunityGroup, now: number) {
  return getGroupAvailability(
    group.status === "active"
      ? {
          capacity: group.operational_capacity,
          members: group.current_members,
          updatedAt: group.members_updated_at,
        }
      : null,
    now,
  );
}

export function preferredCommunityGroup(groups: readonly CommunityGroup[], now: number) {
  return (
    groups
      .filter((group) => {
        if (!group.invite_url || !isOfficialGroupInvite(group.invite_url)) return false;
        const availability = communityAvailability(group, now);
        return availability.spotsLeft > 0;
      })
      .sort((a, b) => b.priority - a.priority || a.id.localeCompare(b.id))[0] ?? null
  );
}
