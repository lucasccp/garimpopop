export const landingSources = [
  "meta",
  "google",
  "instagram",
  "facebook",
  "whatsapp",
  "other",
] as const;
export type LandingSource = (typeof landingSources)[number];

export function classifyLandingSource(raw: string | null): LandingSource | null {
  const source = raw?.trim().toLowerCase();
  if (!source) return null;
  return landingSources.find((known) => known === source) ?? "other";
}
