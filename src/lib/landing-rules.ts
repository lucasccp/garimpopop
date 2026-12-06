/**
 * Pure business rules for the landing page. No React, no browser APIs.
 * Every rule here exists to avoid showing fictitious or stale data as real.
 */

export type GroupStatus = "available" | "filling" | "last_spots" | "full" | "unavailable";

export interface GroupAvailabilityInput {
  /** Operational capacity of the group (max members). */
  capacity: number;
  /** Confirmed members currently in the group. Invite clicks are NOT members. */
  members: number;
  /** ISO 8601 timestamp of when the numbers were last verified. */
  updatedAt: string;
}

export interface GroupAvailabilitySnapshot {
  status: GroupStatus;
  capacity: number;
  members: number;
  spotsLeft: number;
  occupancyPercent: number;
  updatedAt: string | null;
}

/** Occupancy at or above this shows "Grupo enchendo". */
export const FILLING_THRESHOLD = 70;
/** Occupancy at or above this shows "Últimas vagas". */
export const LAST_SPOTS_THRESHOLD = 90;
/** Data older than this is treated as unavailable (manual: hide outdated data). */
export const MAX_DATA_AGE_MS = 24 * 60 * 60 * 1000;

const UNAVAILABLE: GroupAvailabilitySnapshot = {
  status: "unavailable",
  capacity: 0,
  members: 0,
  spotsLeft: 0,
  occupancyPercent: 0,
  updatedAt: null,
};

export function getGroupAvailability(
  input: GroupAvailabilityInput | null | undefined,
  now: number = Date.now(),
): GroupAvailabilitySnapshot {
  if (!input) return UNAVAILABLE;
  const { capacity, members, updatedAt } = input;
  if (!Number.isFinite(capacity) || !Number.isFinite(members)) return UNAVAILABLE;
  if (capacity <= 0 || members < 0) return UNAVAILABLE;
  const updated = Date.parse(updatedAt);
  if (Number.isNaN(updated)) return UNAVAILABLE;
  if (now - updated > MAX_DATA_AGE_MS || updated - now > 5 * 60 * 1000) return UNAVAILABLE;

  const clampedMembers = Math.min(members, capacity);
  const spotsLeft = capacity - clampedMembers;
  const occupancyPercent = Math.round((clampedMembers / capacity) * 100);

  let status: GroupStatus = "available";
  if (spotsLeft <= 0) status = "full";
  else if (occupancyPercent >= LAST_SPOTS_THRESHOLD) status = "last_spots";
  else if (occupancyPercent >= FILLING_THRESHOLD) status = "filling";

  return { status, capacity, members: clampedMembers, spotsLeft, occupancyPercent, updatedAt };
}

/** Only real WhatsApp invite links are accepted; anything else = unavailable CTA. */
export function isValidWhatsAppGroupUrl(url: string | null | undefined): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    if (host === "chat.whatsapp.com") return parsed.pathname.length > 1;
    if (host === "wa.me" || host === "whatsapp.com" || host === "www.whatsapp.com")
      return parsed.pathname.length > 1;
    if (host === "scanhubapp.com.br" || host === "www.scanhubapp.com.br")
      return parsed.pathname.length > 1;
    return false;
  } catch {
    return false;
  }
}

export interface Offer {
  id: string;
  name: string;
  marketplace: string;
  /** Current price in BRL. */
  price: number;
  /** Previous price in BRL — shown only when `previousPriceVerified` is true. */
  previousPrice?: number;
  previousPriceVerified: boolean;
  imageUrl?: string;
  imageAlt?: string;
  url?: string;
  /** ISO 8601 timestamp of last price check. */
  updatedAt: string;
}

/** Discount is shown only for a verified previous price higher than the current one. */
export function getDiscountPercent(
  offer: Pick<Offer, "price" | "previousPrice" | "previousPriceVerified">,
): number | null {
  const { price, previousPrice, previousPriceVerified } = offer;
  if (!previousPriceVerified || previousPrice === undefined) return null;
  if (!(price > 0) || !(previousPrice > price)) return null;
  const pct = Math.round(((previousPrice - price) / previousPrice) * 100);
  return pct >= 1 ? pct : null;
}

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
export const formatBRL = (value: number) => brl.format(value);

const dateTime = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "America/Sao_Paulo",
});
/** Fixed time zone so server and browser render the same text. */
export function formatDateTime(iso: string): string | null {
  const t = Date.parse(iso);
  return Number.isNaN(t) ? null : dateTime.format(t);
}
