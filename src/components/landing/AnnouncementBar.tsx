import { Sparkles } from "lucide-react";

interface AnnouncementBarProps {
  message: string;
  /** Real availability note (e.g. derived from verified group data). Omit when unknown. */
  availabilityNote?: string;
}

export function AnnouncementBar({ message, availabilityNote }: AnnouncementBarProps) {
  return (
    <div className="border-b border-primary-foreground/10 bg-primary text-primary-foreground">
      <p className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-2 text-center text-xs font-medium sm:text-sm">
        <Sparkles aria-hidden className="size-3.5 shrink-0 text-accent" />
        <span>{message}</span>
        {availabilityNote && (
          <>
            <span aria-hidden className="text-accent">
              ·
            </span>
            <span className="text-accent">{availabilityNote}</span>
          </>
        )}
      </p>
    </div>
  );
}
