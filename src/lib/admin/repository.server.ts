import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { canAccessModule, groupAvailability, isOfferCurrent, type AdminModule } from "./rules";

export async function readAdminIdentity(client: SupabaseClient<Database>, userId: string) {
  const { data: user, error: userError } = await client.auth.getUser();
  if (userError || user.user?.id !== userId) return null;
  const [{ data: role, error: roleError }, { data: profile, error: profileError }] =
    await Promise.all([
      client.rpc("get_my_admin_role"),
      client
        .from("admin_profiles")
        .select("id, display_name, is_active")
        .eq("id", userId)
        .maybeSingle(),
    ]);
  if (roleError || profileError)
    throw new Error("Não foi possível validar o acesso administrativo.");
  if (!role || !profile?.is_active) return null;
  return { id: profile.id, displayName: profile.display_name, role };
}

export async function readAdminModule(
  client: SupabaseClient<Database>,
  userId: string,
  module: AdminModule,
) {
  const identity = await readAdminIdentity(client, userId);
  if (!identity || !canAccessModule(identity.role, module))
    return { authorized: false as const, identity, rows: [], count: null, metrics: [] };
  const now = Date.now();
  if (module === "dashboard") {
    const [groups, groupCount, offers, offerCount, campaigns, audit] = await Promise.all([
      client
        .from("whatsapp_groups")
        .select("*")
        .eq("status", "active")
        .order("priority", { ascending: false })
        .limit(100),
      client
        .from("whatsapp_groups")
        .select("id", { count: "exact", head: true })
        .eq("status", "active"),
      client
        .from("featured_offers")
        .select("status,current_price,last_verified_at,starts_at,expires_at")
        .eq("status", "active")
        .order("created_at", { ascending: false })
        .limit(100),
      client
        .from("featured_offers")
        .select("id", { count: "exact", head: true })
        .eq("status", "active"),
      client.from("marketing_campaigns").select("id", { count: "exact", head: true }),
      identity.role === "admin"
        ? client
            .from("audit_logs")
            .select("id,action,entity_type,created_at")
            .order("created_at", { ascending: false })
            .limit(6)
        : Promise.resolve({ data: [], error: null }),
    ]);
    if (
      groups.error ||
      groupCount.error ||
      offers.error ||
      offerCount.error ||
      campaigns.error ||
      audit.error
    )
      throw new Error("Não foi possível carregar os indicadores.");
    const snapshots = (groups.data ?? []).map((group) => groupAvailability(group, now));
    const reliableGroups =
      groupCount.count === snapshots.length &&
      snapshots.every((group) => group.status !== "unavailable");
    const validOfferCount =
      offerCount.count === offers.data?.length
        ? (offers.data ?? []).filter((offer) => isOfferCurrent(offer, now)).length
        : null;
    return {
      authorized: true as const,
      identity,
      count: null,
      rows: (audit.data ?? []).map((item) => ({
        id: item.id,
        title: item.entity_type,
        detail: item.action,
        date: item.created_at,
      })),
      metrics: [
        { label: "Visitantes", value: null },
        { label: "Cliques nos CTAs", value: null },
        { label: "Cliques no convite", value: null },
        { label: "Taxa de cliques no convite", value: null },
        { label: "Grupos ativos", value: groupCount.count },
        {
          label: "Membros atuais",
          value: reliableGroups ? snapshots.reduce((sum, group) => sum + group.members, 0) : null,
        },
        {
          label: "Vagas disponíveis",
          value: reliableGroups ? snapshots.reduce((sum, group) => sum + group.spotsLeft, 0) : null,
        },
        { label: "Entradas confirmadas", value: null },
        { label: "Ofertas ativas", value: validOfferCount },
        { label: "Investimento em campanhas", value: null },
        { label: "Custo por membro confirmado", value: null },
      ],
    };
  }
  const table = {
    groups: "whatsapp_groups",
    offers: "featured_offers",
    marketplaces: "marketplaces",
    "social-proof": "social_proof_events",
    campaigns: "marketing_campaigns",
    content: "showcase_products",
    settings: "landing_page_settings",
    users: "admin_profiles",
    audit: "audit_logs",
    analytics: "analytics_events",
  } as const;
  const result = await client
    .from(table[module])
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .limit(20);
  if (result.error) throw new Error("Não foi possível carregar os registros.");
  const rows = (result.data ?? []).map((row) => ({
    id: row.id,
    title:
      "name" in row
        ? row.name
        : "title" in row
          ? row.title
          : "display_name" in row
            ? row.display_name
            : "setting_key" in row
              ? row.setting_key
              : "event_name" in row
                ? row.event_name
                : "event_type" in row
                  ? row.event_type
                  : "entity_type" in row
                    ? row.entity_type
                    : "Registro",
    detail:
      "status" in row
        ? String(row.status)
        : "is_active" in row
          ? row.is_active
            ? "Ativo"
            : "Inativo"
          : "action" in row
            ? row.action
            : "verification_status" in row
              ? String(row.verification_status)
              : "",
    date: row.created_at,
  }));
  return { authorized: true as const, identity, rows, count: result.count, metrics: [] };
}
