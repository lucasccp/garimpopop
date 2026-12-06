import { landingConfig } from "@/config/landing";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppCTA } from "./WhatsAppCTA";

export function ProductShowcase() {
  const showcase = landingConfig.productShowcase;
  if (!showcase.visible || showcase.items.length === 0) return null;

  return (
    <section aria-labelledby="showcase-title" className="bg-background py-9 md:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="showcase-title"
          eyebrow="Um gostinho dos achadinhos"
          title="O que o Popinho garimpou?"
          subtitle="De casa a tecnologia, boas descobertas para o seu dia a dia."
        />
        <p className="mt-3 text-xs text-muted-foreground">
          Exemplos ilustrativos — não são ofertas disponíveis.
        </p>
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {showcase.items.map((product, index) => (
            <li key={product.id}>
              <Reveal delay={index * 50} className="h-full">
                <article className="h-full overflow-hidden rounded-lg border border-border bg-surface transition-shadow hover:shadow-soft">
                  <img
                    src={product.imageUrl}
                    alt={`Imagem ilustrativa de ${product.name}`}
                    width={627}
                    height={627}
                    loading="lazy"
                    decoding="async"
                    className="aspect-square w-full object-cover"
                  />
                  <div className="p-3 sm:p-5">
                    <h3 className="text-base leading-snug text-primary sm:text-lg">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-xs text-muted-foreground sm:text-sm">
                      {product.category}
                    </p>
                    <p className="mt-3 text-xs font-medium text-secondary">Exemplo ilustrativo</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex justify-center sm:mt-8">
          <WhatsAppCTA
            source="featured_offers"
            label={landingConfig.copy.cta.offers}
            block
            className="sm:w-auto"
          />
        </div>
      </div>
    </section>
  );
}
