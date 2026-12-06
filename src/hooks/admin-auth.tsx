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
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        setRecovering(true);
        return;
      }
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      if (event === "SIGNED_OUT" || event === "USER_UPDATED") setRecovering(false);
      if (event === "SIGNED_OUT") queryClient.removeQueries({ queryKey: ["admin"] });
      else void queryClient.invalidateQueries({ queryKey: ["admin"] });
      void router.invalidate();
    });
    return () => data.subscription.unsubscribe();
  }, [queryClient, router]);
  return <RecoveryContext.Provider value={recovering}>{children}</RecoveryContext.Provider>;
}
