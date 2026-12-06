import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";

const campaignSchema = z.object({
  name: z.string().trim().min(2, "Informe o nome da campanha."),
  platform: z.string().trim().min(1, "Informe a plataforma."),
  objective: z.string().optional(),
  budget: z.number().nonnegative("O orçamento não pode ser negativo."),
  actual_spend: z.number().nonnegative("O gasto não pode ser negativo."),
  start_date: z.string().min(1, "Informe a data de início."),
  end_date: z.string().optional().nullable(),
  status: z.enum(["draft", "active", "paused", "completed", "archived"]),
  utm_campaign: z.string().optional(),
});

export const createCampaignMutation = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(campaignSchema)
  .handler(async ({ context, data }) => {
    const { data: inserted, error } = await context.supabase
      .from("marketing_campaigns")
      .insert({
        name: data.name,
        platform: data.platform,
        objective: data.objective,
        budget: data.budget,
        actual_spend: data.actual_spend,
        start_date: data.start_date,
        end_date: data.end_date ?? null,
        status: data.status,
        utm_campaign: data.utm_campaign,
      })
      .select()
      .maybeSingle();
    if (error) throw new Error(error.message);
    return inserted;
  });

export const updateCampaignMutation = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(
    z.object({
      id: z.string(),
      name: z.string().trim().min(2),
      platform: z.string().trim().min(1),
      objective: z.string().optional(),
      budget: z.number().nonnegative(),
      actual_spend: z.number().nonnegative(),
      start_date: z.string().min(1),
      end_date: z.string().optional().nullable(),
      status: z.enum(["draft", "active", "paused", "completed", "archived"]),
      utm_campaign: z.string().optional(),
    })
  )
  .handler(async ({ context, data }) => {
    const { data: updated, error } = await context.supabase
      .from("marketing_campaigns")
      .update({
        name: data.name,
        platform: data.platform,
        objective: data.objective,
        budget: data.budget,
        actual_spend: data.actual_spend,
        start_date: data.start_date,
        end_date: data.end_date ?? null,
        status: data.status,
        utm_campaign: data.utm_campaign,
        updated_at: new Date().toISOString(),
      })
      .eq("id", data.id)
      .select()
      .maybeSingle();
    if (error) throw new Error(error.message);
    return updated;
  });

const landingSettingsSchema = z.object({
  announcement: z.string().trim().min(1, "Informe o texto do anúncio."),
  heroHeadline: z.string().trim().min(2, "Informe o headline principal."),
  heroDescription: z.string().trim().min(1, "Informe a descrição."),
  heroCta: z.string().trim().min(1, "Informe o texto do CTA."),
  ctaHeader: z.string().trim().min(1, "Informe o header do CTA."),
  meetPopinhoTitle: z.string().trim().min(2, "Informe o título da apresentação."),
  meetPopinhoDescription: z.string().trim().min(1, "Informe a descrição."),
});

type LandingSettings = z.infer<typeof landingSettingsSchema>;

function settingsEntries(values: LandingSettings): Array<{ key: string; value: unknown }> {
  return [
    { key: "announcement", value: values.announcement },
    { key: "hero_headline", value: values.heroHeadline },
    { key: "hero_description", value: values.heroDescription },
    { key: "hero_cta", value: values.heroCta },
    { key: "cta_header", value: values.ctaHeader },
    { key: "meet_popinho_title", value: values.meetPopinhoTitle },
    { key: "meet_popinho_description", value: values.meetPopinhoDescription },
  ];
}

export const saveLandingSettingsMutation = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(landingSettingsSchema)
  .handler(async ({ context, data }) => {
    const now = new Date().toISOString();
    const userId = context.userId;
    const entries = settingsEntries(data);

    for (const entry of entries) {
      const { error } = await context.supabase.from("landing_page_settings").upsert(
        {
          setting_key: entry.key,
          setting_value: entry.value,
          is_public: false,
          updated_by: userId,
          updated_at: now,
        },
        { onConflict: "setting_key" }
      );
      if (error) throw new Error(error.message);
    }

    return { saved: true, updatedAt: now };
  });

export const publishLandingSettingsMutation = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(landingSettingsSchema)
  .handler(async ({ context, data }) => {
    const now = new Date().toISOString();
    const userId = context.userId;
    const entries = settingsEntries(data);

    for (const entry of entries) {
      const { error } = await context.supabase.from("landing_page_settings").upsert(
        {
          setting_key: entry.key,
          setting_value: entry.value,
          is_public: true,
          updated_by: userId,
          updated_at: now,
        },
        { onConflict: "setting_key" }
      );
      if (error) throw new Error(error.message);
    }

    return { published: true, updatedAt: now };
  });

const utmLinkSchema = z.object({
  url: z.string().url("Informe uma URL válida."),
  utm_source: z.string().min(1, "Informe a origem (utm_source)."),
  utm_medium: z.string().min(1, "Informe o meio (utm_medium)."),
  utm_campaign: z.string().min(1, "Informe a campanha (utm_campaign)."),
  utm_term: z.string().optional(),
  utm_content: z.string().optional(),
});

export const createUtmLinkMutation = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(utmLinkSchema)
  .handler(async ({ context, data }) => {
    const { error } = await context.supabase.from("analytics_events").insert({
      event_name: "cta_click",
      utm_source: data.utm_source,
      utm_medium: data.utm_medium,
      utm_campaign: data.utm_campaign,
      utm_term: data.utm_term ?? null,
      utm_content: data.utm_content ?? null,
      cta_source: data.url,
      occurred_at: new Date().toISOString(),
    });
    if (error) throw new Error(error.message);
    return { created: true };
  });
