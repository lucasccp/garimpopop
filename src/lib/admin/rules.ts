import { z } from "zod";
import {
  getDiscountPercent,
  getGroupAvailability,
  isValidWhatsAppGroupUrl,
} from "@/lib/landing-rules";
import type { Database } from "@/integrations/supabase/types";
import type { AuthError } from "@supabase/supabase-js";

export type AdminRole = Database["public"]["Enums"]["app_role"];
export const moduleIds = [
  "dashboard",
  "groups",
  "social-proof",
  "campaigns",
  "analytics",
  "content",
  "settings",
  "users",
  "audit",
  "utm",
  "budget",
] as const;
export type AdminModule = (typeof moduleIds)[number];
const editorModules: readonly AdminModule[] = [
  "dashboard",
  "groups",
  "social-proof",
  "campaigns",
  "content",
  "utm",
];
export function canAccessModule(role: AdminRole | null, module: AdminModule): boolean {
  return role === "admin" || (role === "editor" && editorModules.includes(module));
}
export function safeAdminRedirect(value: unknown): string {
  if (typeof value !== "string") return "/admin/dashboard";
  return moduleIds.some((id) => value === `/admin/${id}`) ? value : "/admin/dashboard";
}
export const loginSchema = z.object({
  email: z.email("Informe um e-mail válido.").trim(),
  password: z.string().min(1, "Informe sua senha."),
});
export const resetPasswordSchema = z
  .object({ password: z.string().min(8, "Use pelo menos 8 caracteres."), confirmation: z.string() })
  .refine((data) => data.password === data.confirmation, {
    message: "As senhas precisam ser iguais.",
    path: ["confirmation"],
  });
export const groupSchema = z.object({
  name: z.string().trim().min(2),
  invite_url: z
    .string()
    .refine(isValidWhatsAppGroupUrl, "Use um convite oficial HTTPS do WhatsApp."),
  operational_capacity: z.number().int().positive(),
  current_members: z.number().int().nonnegative(),
  status: z.enum(["active", "paused", "full", "standby", "archived"]),
});
export function groupAvailability(
  group: Database["public"]["Tables"]["whatsapp_groups"]["Row"],
  now: number,
) {
  if (group.status !== "active") return getGroupAvailability(null, now);
  return getGroupAvailability(
    {
      capacity: group.operational_capacity,
      members: group.current_members,
      updatedAt: group.members_updated_at,
    },
    now,
  );
}
export function isOfferCurrent(
  offer: Pick<
    Database["public"]["Tables"]["featured_offers"]["Row"],
    "status" | "current_price" | "last_verified_at" | "starts_at" | "expires_at"
  >,
  now: number,
): boolean {
  const verified = offer.last_verified_at ? Date.parse(offer.last_verified_at) : NaN;
  return (
    offer.status === "active" &&
    offer.current_price > 0 &&
    Number.isFinite(verified) &&
    verified <= now &&
    (!offer.starts_at || Date.parse(offer.starts_at) <= now) &&
    (!offer.expires_at || Date.parse(offer.expires_at) > now)
  );
}
export function offerDiscount(
  offer: Pick<
    Database["public"]["Tables"]["featured_offers"]["Row"],
    "current_price" | "previous_price" | "previous_price_verified"
  >,
) {
  return getDiscountPercent({
    price: offer.current_price,
    previousPriceVerified: offer.previous_price_verified,
    ...(offer.previous_price === null ? {} : { previousPrice: offer.previous_price }),
  });
}
export const campaignSchema = z
  .object({
    budget: z
      .number("Informe um orçamento válido.")
      .nonnegative("O orçamento não pode ser negativo.")
      .max(999999999999.99, "O orçamento excede o valor permitido.")
      .multipleOf(0.01, "Use até duas casas decimais."),
    actual_spend: z
      .number("Informe um gasto válido.")
      .nonnegative("O gasto não pode ser negativo.")
      .max(999999999999.99, "O gasto excede o valor permitido.")
      .multipleOf(0.01, "Use até duas casas decimais."),
    start_date: z.iso.date("Informe a data de início."),
    end_date: z.iso.date().nullish(),
  })
  .refine((data) => !data.end_date || data.end_date >= data.start_date, {
    message: "O término não pode ser anterior ao início.",
    path: ["end_date"],
  });
export const campaignDetailsSchema = campaignSchema.safeExtend({
  name: z.string().trim().min(2, "Informe o nome da campanha."),
  platform: z.string().trim().min(1, "Informe a plataforma."),
  objective: z.string().optional(),
  status: z.enum(["draft", "active", "paused", "completed", "archived"]),
  utm_campaign: z.string().optional(),
});
export function authErrorMessage(error: Pick<AuthError, "code">): string {
  if (error.code === "invalid_credentials") return "E-mail ou senha incorretos.";
  if (error.code === "email_not_confirmed") return "Confirme seu e-mail antes de entrar.";
  if (error.code === "over_email_send_rate_limit")
    return "O limite de envio de e-mails foi atingido. Aguarde a liberação antes de solicitar outro link. Se já abriu o convite nesta aba, acesse novamente a página de recuperação para definir sua senha.";
  if (error.code === "over_request_rate_limit")
    return "Muitas tentativas. Aguarde um pouco antes de tentar novamente.";
  if (error.code === "same_password") return "Escolha uma senha diferente da anterior.";
  return "Não foi possível concluir. Verifique sua conexão e tente novamente.";
}
export function adminHead(title: string, description: string) {
  const fullTitle = `${title} — Administração Garimpo Pop`;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  };
}
