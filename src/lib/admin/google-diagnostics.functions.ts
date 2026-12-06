import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { googleDiagnosticSchema } from "./google-diagnostics";

export const diagnoseGoogleLogin = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(googleDiagnosticSchema)
  .handler(async ({ context, data }) => {
    const { diagnoseForAdministrator } = await import("./google-diagnostics.server");
    return diagnoseForAdministrator(context.supabase, context.userId, data.message);
  });
