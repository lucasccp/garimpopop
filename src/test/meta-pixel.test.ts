import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";

let consent: string | null = "granted";
let changed: () => void = () => {};
vi.mock("@/lib/consent", () => ({
  readChoice: () => consent,
  onConsentChange: (listener: () => void) => {
    changed = listener;
    return () => {};
  },
}));

const group = "https://chat.whatsapp.com/BPSlQm1FJwnBUWepRuD0QZ?s=cl&p=a&iam=2";

beforeEach(() => {
  vi.resetModules();
  consent = "granted";
  document.querySelectorAll('script[src*="fbevents.js"]').forEach((script) => script.remove());
  const browser = { location: { hostname: "garimpopop.lovable.app", pathname: "/" } };
  Object.assign(browser, { self: browser, top: browser });
  vi.stubGlobal("window", browser);
});
afterEach(() => vi.unstubAllGlobals());

async function setup() {
  const pixel = await import("@/lib/meta-pixel");
  pixel.mountMetaPixel();
  return pixel;
}
function events(name: string) {
  return window.fbq?.queue.filter((args) => args[0] === "trackSingle" && args[2] === name) ?? [];
}
function click(): Event {
  return { isTrusted: true } as Event;
}

describe("Meta Pixel", () => {
  it("uses exactly the confirmed ID with automatic configuration off", async () => {
    const { META_PIXEL_ID } = await setup();
    expect(META_PIXEL_ID).toBe("2987530111639752");
    expect(window.fbq?.queue).toContainEqual(["init", "2987530111639752", {}, { agent: "lovable" }]);
    expect(window.fbq?.queue).toContainEqual(["set", "autoConfig", false, "2987530111639752"]);
  });
  it("sends one PageView and zero Leads at load and remount", async () => {
    const { mountMetaPixel } = await setup();
    mountMetaPixel();
    expect(events("PageView")).toHaveLength(1);
    expect(events("Lead")).toHaveLength(0);
    expect(document.querySelectorAll('script[src*="fbevents.js"]')).toHaveLength(1);
  });
  it("sends one Lead per voluntary group click even if the handler repeats", async () => {
    const { trackMetaGroupClick } = await setup();
    const event = click();
    trackMetaGroupClick(event, group, group);
    trackMetaGroupClick(event, group, group);
    expect(events("Lead")).toHaveLength(1);
    trackMetaGroupClick(click(), group, group);
    expect(events("Lead")).toHaveLength(2);
  });
  it("does not report other destinations or synthetic clicks", async () => {
    const { trackMetaGroupClick } = await setup();
    trackMetaGroupClick(click(), "https://instagram.com/", group);
    trackMetaGroupClick(new Event("click"), group, group);
    expect(events("Lead")).toHaveLength(0);
  });
  it("does not load when advertising is explicitly denied", async () => {
    consent = "denied";
    await setup();
    expect(window.fbq).toBeUndefined();
    expect(document.querySelector('script[src*="fbevents.js"]')).toBeNull();
  });
  it("loads by default when consent is not explicitly denied", async () => {
    consent = null;
    await setup();
    expect(window.fbq).toBeDefined();
    expect(document.querySelector('script[src*="fbevents.js"]')).not.toBeNull();
  });
  it("withdrawal revokes immediately and does not replay blocked clicks", async () => {
    const { trackMetaGroupClick } = await setup();
    consent = "denied";
    changed();
    trackMetaGroupClick(click(), group, group);
    expect(window.fbq?.queue).toContainEqual(["consent", "revoke"]);
    consent = "granted";
    changed();
    expect(events("Lead")).toHaveLength(1);
    expect(events("PageView")).toHaveLength(1);
  });
  it("allows preview domains and localhost, and blocks iframes and administrative pages", async () => {
    const { isPixelContextAllowed } = await setup();
    expect(isPixelContextAllowed("id-preview--ab5124b0.lovable.app", "/", false)).toBe(true);
    expect(isPixelContextAllowed("localhost", "/", false)).toBe(true);
    expect(isPixelContextAllowed("garimpopop.lovable.app", "/", true)).toBe(false);
    expect(isPixelContextAllowed("garimpopop.lovable.app", "/admin/login", false)).toBe(false);
  });
});