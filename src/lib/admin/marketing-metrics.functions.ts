import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { z } from "zod";
import { landingSources } from "@/lib/landing-metrics";

const id = z.uuid();
const slug = z
  .string()
  .regex(/^[a-zA-Z0-9_-]{1,64}$/)
  .nullable();
const eventSchema = z.object({
  id,
  event: z.enum(["page_view", "whatsapp_invite_click"]),
  source: z.enum(landingSources).nullable(),
});

export const marketingMetricsAvailable = createServerFn({ method: "GET" }).handler(async () => {
  const { landingMetricsEnabled } = await import("./marketing-metrics.server");
  return landingMetricsEnabled();
});

export const recordLandingMetric = createServerFn({ method: "POST" })
  .validator(eventSchema)
  .handler(async ({ data }) => {
    const { landingMetricsEnabled } = await import("./marketing-metrics.server");
    if (!landingMetricsEnabled()) return;
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    await supabaseAdmin
      .from("analytics_events")
      .upsert(
        { id: data.id, event_name: data.event, utm_source: data.source },
        { onConflict: "id", ignoreDuplicates: true },
      );
  });

export const getMarketingMetrics = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(z.object({ days: z.union([z.literal(7), z.literal(30)]) }))
  .handler(async ({ context, data }) => {
    const { readAdminIdentity } = await import("./repository.server");
    const { landingMetricsEnabled, readMetaMetrics } = await import("./marketing-metrics.server");
    const identity = await readAdminIdentity(context.supabase, context.userId);
    if (identity?.role !== "admin") return { authorized: false as const };

    const until = new Date().toISOString().slice(0, 10);
    const since = new Date(Date.parse(until) - (data.days - 1) * 86400000)
      .toISOString()
      .slice(0, 10);
    async function readLanding() {
      if (!landingMetricsEnabled()) return null;
      const count = (event: "page_view" | "whatsapp_invite_click") =>
        context.supabase
          .from("analytics_events")
          .select("id", { count: "exact", head: true })
          .eq("event_name", event)
          .gte("occurred_at", `${since}T00:00:00Z`);
      const [views, clicks, ...sources] = await Promise.all([
        count("page_view"),
        count("whatsapp_invite_click"),
        ...landingSources.map((source) => count("page_view").eq("utm_source", source)),
      ]);
      if (views.error || clicks.error || views.count === null || clicks.count === null) return null;
      const sourceTotals = sources.some((row) => row.error)
        ? null
        : sources.map((row, index) => ({ source: landingSources[index]!, count: row.count ?? 0 }));
      return { views: views.count, clicks: clicks.count, sourceTotals };
    }

    const [meta, landing] = await Promise.all([readMetaMetrics(since, until), readLanding()]);
    return { authorized: true as const, meta, landing, since, until };
  });
