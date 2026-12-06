import { Link } from "@tanstack/react-router";
import { landingConfig } from "@/config/landing";
import { WhatsAppCTA } from "./WhatsAppCTA";

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-primary shadow-soft">
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:flex sm:justify-between px-3 sm:px-6">
        <Link
          to="/"
          className="-ml-1 min-w-0 rounded-md focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-accent"
          aria-label="Garimpo Pop — página inicial"
        >
          {/* Official horizontal logo: its forest background matches the header. */}
          <img
            src="/assets/brand/logo-horizontal.svg"
            alt="Garimpo Pop"
            width={950}
            height={180}
            className="h-8 w-auto max-w-full object-contain object-left min-[375px]:h-9 sm:h-11"
            fetchPriority="high"
          />
        </Link>
        <WhatsAppCTA
          source="header"
          label={landingConfig.copy.cta.header}
          variant="light"
          size="sm"
          showIcon={false}
          unavailableLabel="Em breve"
          className="shrink-0"
        />
      </div>
    </header>
  );
}
