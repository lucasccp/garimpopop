import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { groupChangeSchema, preferredCommunityGroup } from "./community";

export const getCommunityGroups = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { readAdminIdentity } = await import("./repository.server");
    const identity = await readAdminIdentity(context.supabase, context.userId);
    if (!identity) return { authorized: false as const };

    const { data, error } = await context.supabase
      .from("whatsapp_groups")
      .select(
        "id,name,invite_url,operational_capacity,current_members,status,priority,members_updated_at,updated_at",
      )
      .order("priority", { ascending: false })
      .order("id");
    if (error) throw new Error("Não foi possível consultar os grupos.");
    const now = Date.now();
    const groups = data.map((group) => ({
      ...group,
      invite_url: identity.role === "admin" ? group.invite_url : null,
    }));
    return {
      authorized: true as const,
      canEdit: identity.role === "admin",
      groups,
      now,
      preferredId: preferredCommunityGroup(data, now)?.id ?? null,
    };
  });

export const changeCommunityGroup = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(groupChangeSchema)
  .handler(async ({ context, data }) => {
    const { readAdminIdentity } = await import("./repository.server");
    const identity = await readAdminIdentity(context.supabase, context.userId);
    if (identity?.role !== "admin") throw new Error("Acesso administrativo necessário.");

    if (data.operation === "create") {
      const { error } = await context.supabase.from("whatsapp_groups").insert({
        ...data.settings,
        status: "standby",
        members_updated_at: "1970-01-01T00:00:00.000Z",
      });
      if (error) throw new Error("Não foi possível cadastrar o grupo.");
      return { saved: true };
    }

    const { data: saved, error } = await context.supabase
      .from("whatsapp_groups")
      .update(data.settings)
      .eq("id", data.id)
      .eq("updated_at", data.updatedAt)
      .select("id")
      .maybeSingle();
    if (error) throw new Error("Não foi possível atualizar o grupo.");
    return { saved: Boolean(saved) };
  });
