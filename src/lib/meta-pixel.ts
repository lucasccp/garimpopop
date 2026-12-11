import { onConsentChange, readChoice } from "@/lib/consent";

export const META_PIXEL_ID = "2987530111639752";
const PUBLISHED_HOST = "garimpopop.lovable.app";

type Pixel = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: Pixel;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Pixel;
    _fbq?: Pixel;
  }
}

/** An explicit host allowlist permits production, preview and local environments, while blocking embedded and admin traffic. */
export function isPixelContextAllowed(host: string, path: string, embedded: boolean): boolean {
  const isAllowedHost =
    host === "garimpopop.lovable.app" ||
    host === "localhost" ||
    host === "127.0.0.1" ||
    host.endsWith(".lovable.app") ||
    host.endsWith(".lovableproject.com");
  return isAllowedHost && path === "/" && !embedded;
}

let initialized = false;
let pageViewed = false;
let subscribers = 0;
let unsubscribe: (() => void) | undefined;
const clicks = new WeakSet<Event>();

function allowed(): boolean {
  return typeof window !== "undefined" &&
    isPixelContextAllowed(window.location.hostname, window.location.pathname, window.self !== window.top) &&
    readChoice("advertising") !== "denied";
}

function initialize(): void {
  if (!allowed()) return;
  if (!initialized) {
    // Never layer this implementation over an unknown instance.
    if (window.fbq || document.querySelector('script[src*="fbevents.js"]')) return;
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod.apply(fbq, args);
      else fbq.queue.push(args);
    } as Pixel;
    fbq.queue = [];
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    window.fbq = fbq;
    window._fbq = fbq;
    fbq("set", "autoConfig", false, META_PIXEL_ID);
    fbq("init", META_PIXEL_ID, {}, { agent: "lovable" });
    initialized = true;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }
  window.fbq?.("consent", "grant");
  if (!pageViewed) {
    pageViewed = true;
    window.fbq?.("trackSingle", META_PIXEL_ID, "PageView");
  }
}

/** Mount only on the landing; strict rendering and remounts do not duplicate PageView. */
export function mountMetaPixel(): () => void {
  if (typeof window === "undefined") return () => {};
  subscribers += 1;
  if (!unsubscribe) {
    unsubscribe = onConsentChange(() => {
      if (allowed()) initialize();
      else if (initialized) window.fbq?.("consent", "revoke");
    });
  }
  initialize();
  return () => {
    subscribers -= 1;
    if (subscribers === 0) {
      unsubscribe?.();
      unsubscribe = undefined;
      if (initialized) window.fbq?.("consent", "revoke");
    }
  };
}

/** Only the shared, destination-validated group CTA calls this synchronously. */
export function trackMetaGroupClick(event: Event, href: string, groupHref: string): void {
  if (!event.isTrusted || href !== groupHref || clicks.has(event) || !allowed()) return;
  initialize();
  if (!initialized || !allowed()) return;
  clicks.add(event);
  window.fbq?.("trackSingle", META_PIXEL_ID, "Lead");
}