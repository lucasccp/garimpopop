import { useEffect, useState, type ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { RecoveryContext } from "./password-recovery";
export function AdminAuthObserver({ children }: { children: ReactNode }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [recovering, setRecovering] = useState(false);
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY") {
        setRecovering(Boolean(session));
        return;
      }
      // A confirmed invite emits SIGNED_IN, and a reload emits INITIAL_SESSION.
      // Both permit changing only the authenticated user's own password.
      if (event === "INITIAL_SESSION" || event === "SIGNED_IN") {
        setRecovering(Boolean(session));
      }
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      if (event === "SIGNED_OUT") setRecovering(false);
      if (event === "SIGNED_OUT") queryClient.removeQueries({ queryKey: ["admin"] });
      else void queryClient.invalidateQueries({ queryKey: ["admin"] });
      void router.invalidate();
    });
    return () => data.subscription.unsubscribe();
  }, [queryClient, router]);
  return <RecoveryContext.Provider value={recovering}>{children}</RecoveryContext.Provider>;
}
