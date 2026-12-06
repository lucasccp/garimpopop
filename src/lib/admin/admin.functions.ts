import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { z } from "zod";
import { moduleIds } from "./rules";

export const getAdminIdentity = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { readAdminIdentity } = await import("./repository.server");
    return readAdminIdentity(context.supabase, context.userId);
  });
export const getAdminModule = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ module: z.enum(moduleIds) }))
  .handler(async ({ context, data }) => {
    const { readAdminModule } = await import("./repository.server");
    return readAdminModule(context.supabase, context.userId, data.module);
  });
