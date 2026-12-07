import { z } from "zod";

const numeric = z
  .string()
  .regex(/^\d+(?:\.\d+)?$/)
  .transform(Number)
  .pipe(z.number().nonnegative());
const insight = z.object({
  campaign_id: z.string(),
  campaign_name: z.string(),
  account_currency: z.string().regex(/^[A-Z]{3}$/),
  spend: numeric,
  impressions: numeric,
  inline_link_clicks: numeric.optional(),
});
const responseSchema = z.object({
  data: z.array(insight),
  paging: z
    .object({
      next: z.string().optional(),
      cursors: z.object({ after: z.string().optional() }).optional(),
    })
    .optional(),
});

export async function readMetaMetrics(since: string, until: string) {
  const token = process.env["META_ADS_ACCESS_TOKEN"];
  const account = process.env["META_ADS_ACCOUNT_ID"]?.replace(/^act_/, "");
  const version = process.env["META_GRAPH_API_VERSION"];
  if (!token || !account || !version) return { status: "unconfigured" as const };
  if (!/^\d+$/.test(account) || !/^v\d+\.\d+$/.test(version))
    return { status: "unavailable" as const };

  const url = new URL(`https://graph.facebook.com/${version}/act_${account}/insights`);
  url.search = new URLSearchParams({
    fields: "campaign_id,campaign_name,account_currency,spend,impressions,inline_link_clicks",
    level: "campaign",
    time_range: JSON.stringify({ since, until }),
    limit: "100",
  }).toString();

  const rows: z.infer<typeof insight>[] = [];
  const cursors = new Set<string>();
  const signal = AbortSignal.timeout(10000);
  try {
    for (let page = 0; page < 20; page++) {
      const response = await fetch(url, {
        signal,
        redirect: "error",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) break;
      const parsed = responseSchema.parse(await response.json());
      rows.push(...parsed.data);
      if (!parsed.paging?.next) {
        return {
          status: "ready" as const,
          rows: rows.map(({ inline_link_clicks, ...row }) => {
            const clicks = inline_link_clicks ?? null;
            return {
              ...row,
              clicks,
              ctr: clicks !== null && row.impressions > 0 ? (clicks / row.impressions) * 100 : null,
              cpc: clicks !== null && clicks > 0 ? row.spend / clicks : null,
            };
          }),
        };
      }
      const after = parsed.paging.cursors?.after;
      if (!after || cursors.has(after)) break;
      cursors.add(after);
      url.searchParams.set("after", after);
    }
  } catch {
    // Never return upstream error bodies or include credentials in logs.
  }
  return { status: "unavailable" as const };
}

export function landingMetricsEnabled() {
  return (
    process.env["LANDING_METRICS_ENABLED"] === "true" &&
    Boolean(process.env["SUPABASE_URL"] && process.env["SUPABASE_SERVICE_ROLE_KEY"])
  );
}
