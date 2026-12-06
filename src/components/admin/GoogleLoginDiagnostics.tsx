import { useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { LoaderCircle, ScanSearch, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { diagnoseGoogleLogin } from "@/lib/admin/google-diagnostics.functions";
import {
  googleDiagnosticSchema,
  type GoogleDiagnosticResult,
} from "@/lib/admin/google-diagnostics";

export function GoogleLoginDiagnostics() {
  const diagnose = useServerFn(diagnoseGoogleLogin);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<GoogleDiagnosticResult | null>(null);
  const inFlight = useRef(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const parsed = googleDiagnosticSchema.safeParse({ message });
    if (!parsed.success) {
      setResult({ analysis: "", error: parsed.error.issues[0]?.message ?? "Revise a mensagem." });
      return;
    }
    inFlight.current = true;
    setPending(true);
    setResult(null);
    try {
      setResult(await diagnose({ data: parsed.data }));
    } catch {
      setResult({
        analysis: "",
        error:
          "Não foi possível receber a análise. Confira sua sessão e conexão; a solicitação pode ter sido processada. Não reenvie automaticamente.",
      });
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }

  return (
    <section aria-labelledby="google-diagnostic-title" className="mt-8 border-t border-border pt-8">
      <div className="mb-5 flex items-center gap-3">
        <ScanSearch className="size-6 shrink-0 text-secondary" aria-hidden="true" />
        <h2 id="google-diagnostic-title" className="text-xl text-primary">
          Diagnóstico do login Google
        </h2>
      </div>
      <form onSubmit={submit} className="max-w-3xl space-y-4">
        <label htmlFor="google-login-error" className="block text-sm font-medium">
          Mensagem de erro
        </label>
        <Textarea
          id="google-login-error"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          disabled={pending}
          maxLength={4000}
          rows={5}
          placeholder="Ex.: Erro 400: redirect_uri_mismatch"
          aria-describedby="google-error-privacy"
          className="resize-y"
        />
        <p
          id="google-error-privacy"
          className="flex items-start gap-2 text-xs text-muted-foreground"
        >
          <ShieldCheck className="size-4 shrink-0" aria-hidden="true" />
          Não envie senhas, segredos, tokens ou códigos de autorização. A mensagem será enviada à IA
          e consumirá créditos do workspace.
        </p>
        <Button type="submit" disabled={pending || !message.trim()}>
          {pending ? (
            <LoaderCircle className="animate-spin motion-reduce:animate-none" />
          ) : (
            <ScanSearch />
          )}
          {pending ? "Analisando erro…" : "Analisar erro com IA"}
        </Button>
      </form>
      <div aria-live="polite" aria-busy={pending} className="mt-5 max-w-3xl">
        {pending && (
          <p role="status" className="text-sm text-muted-foreground">
            Preparando as causas prováveis e os passos de correção…
          </p>
        )}
        {result?.error && (
          <p role="alert" className="mb-4 text-sm text-destructive">
            {result.error}
          </p>
        )}
        {result?.analysis && (
          <div className="rounded-lg border border-border bg-card p-5">
            <h3 className="mb-3 font-display text-lg font-bold text-primary">
              {result.error ? "Análise parcial" : "Análise do erro"}
            </h3>
            <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">
              {result.analysis}
            </p>
            <p className="mt-5 border-t border-border pt-3 text-xs text-muted-foreground">
              Orientação gerada por IA. Confirme as configurações nos painéis oficiais; nenhuma
              alteração foi realizada.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
