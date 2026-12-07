import { z } from "zod";

export const utmSchema = z.object({
  url: z.url({ protocol: /^https?$/, error: "Informe uma URL HTTP ou HTTPS válida." }).trim(),
  utm_source: z.string().trim().min(1, "Informe a origem (utm_source)."),
  utm_medium: z.string().trim().min(1, "Informe o meio (utm_medium)."),
  utm_campaign: z.string().trim().min(1, "Informe a campanha (utm_campaign)."),
  utm_term: z.string().trim(),
  utm_content: z.string().trim(),
});

export function buildUtmUrl(values: z.input<typeof utmSchema>): string | null {
  const parsed = utmSchema.safeParse(values);
  if (!parsed.success) return null;

  const { url: destination, ...parameters } = parsed.data;
  const url = new URL(destination);
  if (url.username || url.password) return null;
  for (const [key, value] of Object.entries(parameters)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  return url.toString();
}
