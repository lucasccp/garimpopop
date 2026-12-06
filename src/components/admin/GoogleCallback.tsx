import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { getAdminIdentity } from "@/lib/admin/admin.functions";
import { finishGoogleLogin } from "@/lib/admin/google-auth";

export function GoogleCallback() {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const validateIdentity = useServerFn(getAdminIdentity);
  useEffect(() => {
    let cancelled = false;
    async function finish() {
      try {
        const query = new URLSearchParams(window.location.search);
        const hash = new URLSearchParams(window.location.hash.slice(1));
        if (query.has("error") || hash.has("error")) {
          window.history.replaceState(null, "", window.location.pathname);
          if (!cancelled)
            setMessage("O login Google não foi concluído. Volte ao login e tente novamente.");
          return;
        }
        const result = await finishGoogleLogin({
          getUser: async () => {
            const { data, error } = await supabase.auth.getUser();
            return !error && Boolean(data.user);
          },
          validateIdentity: () => validateIdentity(),
          signOut: () => supabase.auth.signOut(),
        });
        window.history.replaceState(null, "", window.location.pathname);
        if (cancelled) return;
        if (result === "allowed") await navigate({ to: "/admin/dashboard", replace: true });
        else
          setMessage(
            result === "denied"
              ? "Sua conta Google não possui acesso administrativo ativo."
              : "Não foi possível confirmar sua sessão Google. Entre novamente.",
          );
      } catch {
        if (!cancelled)
          setMessage("Não foi possível validar seu acesso. Volte ao login e tente novamente.");
      }
    }
    void finish();
    return () => {
      cancelled = true;
    };
  }, [navigate, validateIdentity]);
  return (
    <main className="grid min-h-dvh place-items-center bg-background px-5 py-10">
      <div className="w-full max-w-sm text-center">
        <img
          src="/assets/brand/logo-primary.svg"
          alt="Garimpo Pop"
          width="620"
          height="260"
          className="mx-auto mb-8 w-48"
        />
        <h1 className="text-2xl text-primary">
          {message ? "Não foi possível entrar" : "Confirmando seu acesso"}
        </h1>
        {message ? (
          <>
            <p role="alert" className="mt-4 text-sm text-muted-foreground">
              {message}
            </p>
            <Button asChild className="mt-6">
              <Link to="/admin/login">Voltar ao login</Link>
            </Button>
          </>
        ) : (
          <div role="status" aria-label="Confirmando acesso" className="mt-6 flex justify-center">
            <LoaderCircle className="size-6 animate-spin text-secondary motion-reduce:animate-none" />
          </div>
        )}
      </div>
    </main>
  );
}
