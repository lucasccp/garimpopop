import { supabase } from "@/integrations/supabase/client";

export const GOOGLE_CALLBACK_PATH = "/admin/google-callback";

export async function startGoogleLogin(origin: string) {
  // Provider configuration belongs to the external Supabase project, not a workspace connector.
  const response = await fetch(`${import.meta.env["VITE_SUPABASE_URL"]}/auth/v1/settings`, {
    headers: { apikey: import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] },
  });
  if (!response.ok) throw new Error("Não foi possível verificar o login Google. Tente novamente.");
  const settings: { external?: { google?: boolean } } = await response.json();
  if (!settings.external?.google) {
    throw new Error("O login Google ainda não foi habilitado pelo administrador.");
  }
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${origin}${GOOGLE_CALLBACK_PATH}`,
      skipBrowserRedirect: true,
    },
  });
  if (error || !data.url)
    throw new Error("Não foi possível iniciar o login Google. Tente novamente.");
  return data.url;
}

export async function finishGoogleLogin(dependencies: {
  getUser: () => Promise<boolean>;
  validateIdentity: () => Promise<{ id: string } | null>;
  signOut: () => Promise<unknown>;
}): Promise<"allowed" | "no_session" | "denied"> {
  if (!(await dependencies.getUser())) return "no_session";
  const identity = await dependencies.validateIdentity();
  if (!identity) {
    await dependencies.signOut();
    return "denied";
  }
  return "allowed";
}
