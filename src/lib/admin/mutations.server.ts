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
