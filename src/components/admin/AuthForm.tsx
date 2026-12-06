import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, ArrowRight, Eye, EyeOff, LoaderCircle, LockKeyhole, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { authErrorMessage, loginSchema, resetPasswordSchema } from "@/lib/admin/rules";
import { getAdminIdentity } from "@/lib/admin/admin.functions";
import { usePasswordRecovery } from "@/hooks/password-recovery";
import { GoogleSignInButton } from "./GoogleSignInButton";
import { startGoogleLogin } from "@/lib/admin/google-auth";

export function AuthForm({ reset = false }: { reset?: boolean }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const recovering = usePasswordRecovery();
  const navigate = useNavigate();
  const validateIdentity = useServerFn(getAdminIdentity);
  async function googleLogin() {
    setMessage("");
    setSuccess(false);
    setBusy(true);
    try {
      const url = await startGoogleLogin(window.location.origin);
      window.location.assign(url);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Não foi possível iniciar o login Google.",
      );
      setBusy(false);
    }
  }
  async function submit(event: FormEvent) {
    event.preventDefault();
    setMessage("");
    setSuccess(false);
    const parsed =
      reset && recovering
        ? resetPasswordSchema.safeParse({ password, confirmation })
        : reset
          ? loginSchema.pick({ email: true }).safeParse({ email })
          : loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setMessage(parsed.error.issues[0]?.message ?? "Verifique os campos.");
      return;
    }
    setBusy(true);
    try {
      if (reset && recovering) {
        const { error } = await supabase.auth.updateUser({ password });
        if (error) {
          setMessage(authErrorMessage(error));
          return;
        }
        await supabase.auth.signOut();
        setSuccess(true);
        setMessage("Senha atualizada. Entre novamente com sua nova senha.");
        setPassword("");
        setConfirmation("");
      } else if (reset) {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${window.location.origin}/admin/reset-password`,
        });
        if (error) {
          setMessage(authErrorMessage(error));
          return;
        }
        setSuccess(true);
        setMessage(
          "Se este e-mail estiver cadastrado, você receberá as instruções de recuperação.",
        );
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) {
          setMessage(authErrorMessage(error));
          return;
        }
        const identity = await validateIdentity();
        if (!identity) {
          await supabase.auth.signOut();
          setMessage("Seu usuário não possui acesso administrativo ativo.");
          return;
        }
        await navigate({ to: "/admin/dashboard" });
      }
    } catch {
      setMessage("Não foi possível validar sua sessão. Tente novamente.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="grid min-h-dvh place-items-center bg-background px-5 py-10">
      <div className="w-full max-w-sm">
        <img
          src="/assets/brand/logo-primary.svg"
          alt="Garimpo Pop"
          width="620"
          height="260"
          className="mx-auto mb-10 w-48"
        />
        <div className="mb-5 flex size-11 items-center justify-center rounded-lg bg-accent text-accent-foreground">
          <LockKeyhole className="size-5" />
        </div>
        <p className="mb-2 text-xs font-semibold uppercase text-secondary">Administração</p>
        <h1 className="text-3xl text-primary">
          {reset
            ? recovering
              ? "Crie sua nova senha"
              : "Recupere seu acesso"
            : "Bem-vindo de volta"}
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {reset
            ? recovering
              ? "Defina uma nova senha para sua conta."
              : "Receba as instruções no e-mail da sua conta."
            : "Entre na sua conta Garimpo Pop."}
        </p>
        {!reset && (
          <div className="mt-7">
            <GoogleSignInButton disabled={busy} onClick={() => void googleLogin()} />
            <div className="mt-5 flex items-center gap-3 text-xs text-muted-foreground">
              <span className="h-px flex-1 bg-border" />
              <span>ou entre com e-mail</span>
              <span className="h-px flex-1 bg-border" />
            </div>
          </div>
        )}
        <form onSubmit={submit} className="mt-7 space-y-5">
          {!(reset && recovering) && (
            <div>
              <label htmlFor="admin-email" className="mb-2 block text-sm font-medium">
                E-mail
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 size-4 text-muted-foreground" />
                <Input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="h-11 bg-card pl-10"
                  disabled={busy}
                />
              </div>
            </div>
          )}
          {(!reset || recovering) && (
            <div>
              <label htmlFor="admin-password" className="mb-2 block text-sm font-medium">
                {recovering ? "Nova senha" : "Senha"}
              </label>
              <div className="relative">
                <Input
                  id="admin-password"
                  type={visible ? "text" : "password"}
                  autoComplete={recovering ? "new-password" : "current-password"}
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="h-11 bg-card pr-12"
                  disabled={busy}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  title={visible ? "Ocultar senha" : "Mostrar senha"}
                  aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
                  onClick={() => setVisible(!visible)}
                  className="absolute right-1 top-1"
                >
                  {visible ? <EyeOff /> : <Eye />}
                </Button>
              </div>
            </div>
          )}
          {reset && recovering && (
            <div>
              <label htmlFor="admin-confirmation" className="mb-2 block text-sm font-medium">
                Confirme a nova senha
              </label>
              <Input
                id="admin-confirmation"
                type="password"
                autoComplete="new-password"
                required
                value={confirmation}
                onChange={(event) => setConfirmation(event.target.value)}
                className="h-11 bg-card"
                disabled={busy}
              />
            </div>
          )}
          {message && (
            <p
              role={success ? "status" : "alert"}
              className={success ? "text-sm text-secondary" : "text-sm text-destructive"}
            >
              {message}
            </p>
          )}
          <Button
            type="submit"
            disabled={busy}
            className="h-11 w-full font-semibold"
            variant="secondary"
          >
            {busy ? <LoaderCircle className="animate-spin motion-reduce:animate-none" /> : null}
            {reset ? (recovering ? "Salvar nova senha" : "Enviar instruções") : "Entrar no painel"}
            {!busy && <ArrowRight />}
          </Button>
        </form>
        <div className="mt-5 text-center">
          <Button asChild variant="link">
            <Link to={reset ? "/admin/login" : "/admin/reset-password"}>
              {reset ? "Voltar para o login" : "Esqueci minha senha"}
            </Link>
          </Button>
        </div>
        <div className="mt-10 border-t border-border pt-5">
          <Button asChild variant="ghost" className="w-full text-muted-foreground">
            <Link to="/">
              <ArrowLeft />
              Voltar ao Garimpo Pop
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
