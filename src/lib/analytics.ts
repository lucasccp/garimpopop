/**
 * Decoupled analytics. No external integration in Phase 1: events go to
 * registered listeners (and to the console in development). Phase 2 can
 * register Meta Pixel / GA listeners here without touching components.
 */
export type CtaSource =
  | "header"
  | "hero"
  | "group_availability"
  | "featured_offers"
  | "categories"
  | "meet_popinho"
  | "final_cta"
  | "sticky_mobile"
  | "dev_preview";

export type AnalyticsEvent =
  | { name: "cta_click"; source: CtaSource; hasInviteLink: boolean }
  | { name: "faq_open"; question: string };

type Listener = (event: AnalyticsEvent) => void;
const listeners = new Set<Listener>();

export function onAnalyticsEvent(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function track(event: AnalyticsEvent): void {
  if (import.meta.env.DEV) console.debug("[analytics]", event);
  listeners.forEach((l) => {
    try {
      l(event);
    } catch {
      /* a broken listener must never break the CTA */
    }
  });
}
