import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async ({ location }) => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) throw redirect({ to: "/admin/login" });
    if (
      !["/admin", "/admin/", "/admin/dashboard", "/admin/analytics"].includes(location.pathname)
    ) {
      throw redirect({ to: "/admin/dashboard", replace: true });
    }
  },
  component: Outlet,
});
