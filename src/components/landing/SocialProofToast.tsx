import { useEffect, useState } from "react";
import { UserRoundPlus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SocialProofEvent } from "@/config/landing";
import { cn } from "@/lib/utils";

interface SocialProofToastProps {
  /** Real events only. Empty list renders nothing. */
  events: SocialProofEvent[];
  displayMs?: number;
  gapMs?: number;
  /** Shows an explicit "Demonstração" badge. Use only in development previews. */
  demo?: boolean;
  /** Mobile offset above the sticky CTA. */
  aboveStickyCta?: boolean;
}

function relativeTime(iso: string, now: number): string | null {
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return null;
  const min = Math.max(0, Math.round((now - t) / 60000));
  if (min < 1) return "agora mesmo";
  if (min < 60) return `há ${min} min`;
  const h = Math.round(min / 60);
  return h < 24 ? `há ${h} h` : null;
}

export function SocialProofToast({
  events,
  displayMs = 5000,
  gapMs = 9000,
  demo = false,
  aboveStickyCta = true,
}: SocialProofToastProps) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    if (events.length === 0 || dismissed) return;
    let timer: ReturnType<typeof setTimeout>;
    let i = 0;
    const show = () => {
      setIndex(i % events.length);
      setNow(Date.now());
      setOpen(true);
      timer = setTimeout(hide, displayMs);
    };
    const hide = () => {
      setOpen(false);
      i += 1;
      timer = setTimeout(show, gapMs);
    };
    timer = setTimeout(show, 2500);
    return () => clearTimeout(timer);
  }, [events, displayMs, gapMs, dismissed]);

  const event = events[index];
  if (events.length === 0 || dismissed || !event) return null;
  const when = now !== null ? relativeTime(event.at, now) : null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "pointer-events-none fixed left-4 z-50 w-[calc(100vw-2rem)] max-w-sm md:bottom-6 md:left-6",
        aboveStickyCta ? "bottom-[calc(5.5rem+env(safe-area-inset-bottom))]" : "bottom-4",
      )}
    >
      <div
        data-open={open}
        className="toast-motion flex items-center gap-3 rounded-2xl border border-border bg-surface p-3 pr-2 shadow-elevated"
        aria-hidden={!open}
      >
        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent/50 text-primary">
          <UserRoundPlus aria-hidden className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-foreground">{event.message}</p>
          <p className="text-xs text-muted-foreground">
            {when}
            {demo && (
              <span className="ml-1.5 rounded bg-foreground px-1.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wide text-background">
                Demonstração
              </span>
            )}
          </p>
        </div>
        <Button
          variant="ghost"
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Fechar notificação"
          tabIndex={open ? 0 : -1}
          className="pointer-events-auto inline-flex size-11 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
        >
          <X aria-hidden className="size-4" />
        </Button>
      </div>
    </div>
  );
}
