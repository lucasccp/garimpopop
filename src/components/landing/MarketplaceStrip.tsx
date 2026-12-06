import { landingConfig } from "@/config/landing";
import { getActiveMarketplaces } from "@/lib/marketplace-rules";

export function MarketplaceStrip() {
  const marketplaces = getActiveMarketplaces(landingConfig.marketplaces);
  if (marketplaces.length === 0) return null;

  return (
    <section
      aria-labelledby="marketplaces-title"
      className="border-y border-border bg-surface py-6 sm:py-8"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2
          id="marketplaces-title"
          className="text-center text-sm font-semibold text-muted-foreground"
        >
          Achadinhos nas lojas que você conhece
        </h2>
        <ul className="mt-5 grid grid-cols-2 items-center gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {marketplaces.map((marketplace) => (
            <li key={marketplace.name} className="flex min-w-0 items-center justify-center">
              <img
                src={marketplace.logo}
                alt={marketplace.name}
                width={160}
                height={48}
                loading="lazy"
                decoding="async"
                className="h-12 w-full max-w-40 object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
