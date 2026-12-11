import { Button } from "@/components/ui/button";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight, Clock } from "lucide-react";
import { landingConfig } from "@/config/landing";
import { track, type CtaSource } from "@/lib/analytics";
import { trackMetaGroupClick } from "@/lib/meta-pixel";
import { isValidWhatsAppGroupUrl } from "@/lib/landing-rules";
import { cn } from "@/lib/utils";

const ctaVariants = cva(
  "group/cta inline-flex items-center justify-center gap-2 rounded-full font-sans font-semibold text-center transition-[background-color,box-shadow,transform] duration-200 ease-premium focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100",
  {
    variants: {
      variant: {
        primary:
          "bg-secondary text-secondary-foreground shadow-soft hover:bg-secondary/90 hover:shadow-elevated",
        light: "bg-accent text-accent-foreground hover:bg-surface focus-visible:ring-accent",
      },
      size: {
        sm: "min-h-11 px-4 text-sm",
        md: "min-h-12 px-6 text-base",
        lg: "min-h-14 px-7 text-base sm:px-8 sm:text-lg",
      },
      block: { true: "w-full", false: "" },
    },
    defaultVariants: { variant: "primary", size: "md", block: false },
  },
);

interface WhatsAppCTAProps extends VariantProps<typeof ctaVariants> {
  source: CtaSource;
  label: string;
  className?: string;
  showIcon?: boolean;
  /** Override the configured link (dev previews only). */
  href?: string;
  /** Shorter text for tight spots when the invite link is not configured. */
  unavailableLabel?: string;
}

/** The only CTA used on the page. Destination comes from landingConfig.links.whatsappGroup. */
export function WhatsAppCTA({
  source,
  label,
  variant,
  size,
  block,
  className,
  showIcon = true,
  href,
  unavailableLabel,
}: WhatsAppCTAProps) {
  const url = href ?? landingConfig.links.whatsappGroup;
  const classes = cn(ctaVariants({ variant, size, block }), "h-auto whitespace-normal", className);

  if (!isValidWhatsAppGroupUrl(url)) {
    return (
      <Button
        variant="ghost"
        type="button"
        disabled
        data-cta-source={source}
        data-cta-state="unavailable"
        className={cn(
          classes,
          "cursor-not-allowed opacity-70 disabled:opacity-70 shadow-none active:scale-100",
        )}
      >
        <Clock aria-hidden className="size-4 shrink-0" />
        {unavailableLabel ?? landingConfig.copy.cta.unavailable}
      </Button>
    );
  }

  return (
    <Button asChild variant="ghost" className={classes}>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        data-cta-source={source}
        onClick={(event) => {
          trackMetaGroupClick(event.nativeEvent, url, landingConfig.links.whatsappGroup);
          track({ name: "cta_click", source, hasInviteLink: true });
          if (event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
            event.preventDefault();
            window.open(url, "_blank", "noopener,noreferrer");
          }
        }}
      >
        {label}
        {showIcon && (
          <ArrowRight
            aria-hidden
            className="size-4 shrink-0 transition-transform duration-200 group-hover/cta:translate-x-0.5 motion-reduce:transition-none"
          />
        )}
        <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
      </a>
    </Button>
  );
}
