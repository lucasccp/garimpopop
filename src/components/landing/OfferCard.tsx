import { ExternalLink, Package } from "lucide-react";
import { formatBRL, formatDateTime, getDiscountPercent, type Offer } from "@/lib/landing-rules";

export function OfferCard({ offer, demo = false }: { offer: Offer; demo?: boolean }) {
  const discount = getDiscountPercent(offer);
  const updated = formatDateTime(offer.updatedAt);
  const showPrevious =
    offer.previousPriceVerified && offer.previousPrice !== undefined && discount !== null;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-soft transition-[box-shadow,transform] duration-300 ease-premium hover:-translate-y-0.5 hover:shadow-elevated motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="relative aspect-square bg-muted">
        {offer.imageUrl ? (
          <img
            src={offer.imageUrl}
            alt={offer.imageAlt ?? offer.name}
            width={400}
            height={400}
            loading="lazy"
            decoding="async"
            className="size-full object-contain p-2 sm:p-4"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-muted-foreground">
            <Package aria-hidden className="size-10" />
            <span className="sr-only">Sem imagem</span>
          </div>
        )}
        {discount !== null && (
          <span className="absolute left-3 top-3 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
            -{discount}%
          </span>
        )}
        {demo && (
          <span className="absolute right-3 top-3 rounded-full bg-foreground px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wide text-background">
            Demonstração
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-5">
        <p className="text-xs font-semibold uppercase tracking-normal text-secondary">
          {offer.marketplace}
        </p>
        <h3 className="line-clamp-2 text-sm leading-snug sm:text-base text-primary">
          {offer.name}
        </h3>
        <div className="mt-auto pt-2">
          {showPrevious && (
            <p className="text-sm text-muted-foreground">
              <span className="sr-only">Preço anterior: </span>
              <s>{formatBRL(offer.previousPrice ?? 0)}</s>
            </p>
          )}
          <p className="font-display text-lg font-extrabold sm:text-2xl text-primary">
            <span className="sr-only">Preço atual: </span>
            {formatBRL(offer.price)}
          </p>
          {updated && (
            <p className="mt-1 text-xs text-muted-foreground">Preço verificado em {updated}</p>
          )}
        </div>
        {offer.url && (
          <a
            href={offer.url}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="mt-3 inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-border text-sm font-semibold text-primary transition-colors hover:bg-muted focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
          >
            Ver oferta <ExternalLink aria-hidden className="size-3.5" />
            <span className="sr-only">(link de afiliado, abre em nova aba)</span>
          </a>
        )}
      </div>
    </article>
  );
}

export function OfferCardSkeleton() {
  return (
    <div aria-hidden className="overflow-hidden rounded-lg border border-border bg-surface">
      <div className="aspect-square animate-pulse bg-muted motion-reduce:animate-none" />
      <div className="space-y-3 p-5">
        <div className="h-3 w-1/3 animate-pulse rounded bg-muted motion-reduce:animate-none" />
        <div className="h-4 w-5/6 animate-pulse rounded bg-muted motion-reduce:animate-none" />
        <div className="h-6 w-1/2 animate-pulse rounded bg-muted motion-reduce:animate-none" />
      </div>
    </div>
  );
}
