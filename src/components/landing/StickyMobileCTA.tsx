import { useEffect, useState } from "react";
import { landingConfig } from "@/config/landing";
import { cn } from "@/lib/utils";
import { WhatsAppCTA } from "./WhatsAppCTA";

/**
 * Mobile-only bar. Appears once the hero CTA leaves the screen (so the two never stack),
 * then stays put — no flashing. The footer reserves matching bottom space.
 */
export function StickyMobileCTA({ watchId = "hero-cta" }: { watchId?: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const target = document.getElementById(watchId);
    if (!target || typeof IntersectionObserver === "undefined") {
      setShow(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry) setShow(!entry.isIntersecting);
    });
    io.observe(target);
    return () => io.disconnect();
  }, [watchId]);

  return (
    <div
      aria-hidden={!show}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 shadow-elevated backdrop-blur-sm transition-[transform,visibility] duration-300 ease-premium motion-reduce:transition-none md:hidden",
        show ? "visible translate-y-0" : "invisible translate-y-full",
      )}
    >
      <WhatsAppCTA source="sticky_mobile" label={landingConfig.copy.cta.sticky} block size="md" />
    </div>
  );
}
