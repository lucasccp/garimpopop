import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { z } from "zod";
import { campaignDetailsSchema } from "./rules";

export const createCampaignMutation = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(campaignDetailsSchema)
  .handler(async ({ context, data }) => {
    const { data: inserted, error } = await context.supabase
      .from("marketing_campaigns")
      .insert({
        name: data.name,
        platform: data.platform,
        ...(data.objective === undefined ? {} : { objective: data.objective }),
        budget: data.budget,
        actual_spend: data.actual_spend,
        start_date: data.start_date,
        end_date: data.end_date ?? null,
        status: data.status,
        ...(data.utm_campaign === undefined ? {} : { utm_campaign: data.utm_campaign }),
      })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return inserted;
  });

export const updateCampaignMutation = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(campaignDetailsSchema.safeExtend({ id: z.uuid() }))
  .handler(async ({ context, data }) => {
    const { data: updated, error } = await context.supabase
      .from("marketing_campaigns")
      .update({
        name: data.name,
        platform: data.platform,
        ...(data.objective === undefined ? {} : { objective: data.objective }),
        budget: data.budget,
        actual_spend: data.actual_spend,
        start_date: data.start_date,
        end_date: data.end_date ?? null,
        status: data.status,
        ...(data.utm_campaign === undefined ? {} : { utm_campaign: data.utm_campaign }),
        updated_at: new Date().toISOString(),
      })
      .eq("id", data.id)
      .select()
      .maybeSingle();
    if (error) throw new Error(error.message);
    return updated;
  });
