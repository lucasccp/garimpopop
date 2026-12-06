import { SearchX } from "lucide-react";
import { landingConfig } from "@/config/landing";
import type { Offer } from "@/lib/landing-rules";
import { OfferCard, OfferCardSkeleton } from "./OfferCard";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppCTA } from "./WhatsAppCTA";

interface FeaturedOffersProps {
  status: "loading" | "ready";
  items: Offer[];
  /** Public page: hide the whole section unless real offers are ready. */
  hideWhenEmpty?: boolean;
  demo?: boolean;
  ctaHref?: string;
}

export function FeaturedOffers({
  status,
  items,
  hideWhenEmpty = true,
  demo = false,
  ctaHref,
}: FeaturedOffersProps) {
  const ready = status === "ready" && items.length > 0;
  if (hideWhenEmpty && !ready) return null;

  return (
    <section aria-labelledby="offers-title" className="bg-background py-12 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <SectionHeading
            id="offers-title"
            title="O que o Popinho garimpou?"
            subtitle="Boas oportunidades para comprar melhor e gastar menos."
          />
          {ready && (
            <WhatsAppCTA
              source="featured_offers"
              label={landingConfig.copy.cta.offers}
              className="hidden md:inline-flex"
              {...(ctaHref ? { href: ctaHref } : {})}
            />
          )}
        </div>

        <div className="mt-7 md:mt-10" aria-busy={status === "loading"}>
          {status === "loading" ? (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {Array.from({ length: 4 }, (_, i) => (
                <OfferCardSkeleton key={i} />
              ))}
              <span className="sr-only" role="status">
                Carregando ofertas…
              </span>
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center rounded-2xl border border-dashed border-border bg-surface px-6 py-12 text-center">
              <SearchX aria-hidden className="size-8 text-muted-foreground" />
              <p className="mt-3 font-display font-bold text-primary">Nenhuma oferta no momento</p>
              <p className="mt-1 text-sm text-muted-foreground">
                O Popinho está garimpando. Volte em breve.
              </p>
            </div>
          ) : (
            <ul
              className={
                items.length <= 4
                  ? "grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4"
                  : "grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-3"
              }
            >
              {items.map((offer, i) => (
                <li key={offer.id}>
                  <Reveal delay={i * 60} className="h-full">
                    <OfferCard offer={offer} demo={demo} />
                  </Reveal>
                </li>
              ))}
            </ul>
          )}
        </div>

        {ready && (
          <div className="mt-8 md:hidden">
            <WhatsAppCTA
              source="featured_offers"
              label={landingConfig.copy.cta.offers}
              block
              {...(ctaHref ? { href: ctaHref } : {})}
            />
          </div>
        )}
        <p className="mt-6 text-xs text-muted-foreground">
          Preços e disponibilidade podem mudar a qualquer momento. Confira as condições na loja.
          Alguns links são de afiliados.
        </p>
      </div>
    </section>
  );
}
