import { z } from "zod";
import type { AdminRole } from "./rules";

export function canDiagnoseGoogleLogin(identity: { role: AdminRole } | null): boolean {
  return identity?.role === "admin";
}

const sensitiveContent =
  /(?:Bearer\s+\S+|eyJ[\w-]+\.[\w-]+\.[\w-]+|GOCSPX-[\w-]+|sk-[\w-]+|sb_secret_[\w-]+|-----BEGIN[^\n]*PRIVATE KEY|(?:client_secret|access_token|refresh_token|id_token|password|senha|authorization|api_key|code)\s*[=:]\s*["']?[^\s&"']+)/i;
export const googleDiagnosticSchema = z.object({
  message: z
    .string()
    .trim()
    .min(5, "Informe a mensagem de erro do login Google.")
    .max(4000, "Use até 4.000 caracteres.")
    .refine(
      (value) => !sensitiveContent.test(value),
      "Remova senhas, segredos, tokens e códigos de autorização antes de enviar.",
    )
    .transform((value) => value.replace(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi, "[e-mail removido]")),
});

export type GoogleDiagnosticResult = {
  analysis: string;
  error: string | null;
};

export function diagnosticFailure(code: string): string {
  if (code === "payment_required")
    return "A análise está indisponível por falta de créditos de IA. O responsável pelo workspace precisa verificar o saldo.";
  if (code === "permission_denied")
    return "O workspace não tem permissão para usar este modelo. O responsável precisa revisar as permissões de IA.";
  if (code === "rate_limited")
    return "O limite de análises foi atingido. Aguarde antes de solicitar outra análise.";
  if (code === "configuration_error" || code === "authentication_error")
    return "A conexão com a IA precisa ser revisada pelo responsável pelo workspace.";
  return "Não foi possível concluir a análise. A solicitação pode ter sido processada; não reenvie automaticamente. Seu texto foi preservado.";
}
