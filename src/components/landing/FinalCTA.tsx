import { landingConfig } from "@/config/landing";
import { BrandTagMark } from "./BrandTagMark";
import { Reveal } from "./Reveal";
import { WhatsAppCTA } from "./WhatsAppCTA";

export function FinalCTA() {
  const c = landingConfig.copy.final;
  return (
    <section aria-labelledby="final-title" className="bg-background px-4 pb-12 sm:px-8 md:pb-24">
      <Reveal className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[2rem] bg-primary px-6 pb-6 pt-9 text-primary-foreground sm:px-12 md:grid md:grid-cols-[minmax(0,1fr)_300px] md:items-end md:gap-8 md:py-0 lg:px-16">
          <BrandTagMark className="absolute -left-10 -top-10 w-64 -rotate-12 text-primary-foreground/[0.05]" />
          <div className="relative md:py-16">
            <h2
              id="final-title"
              className="text-3xl leading-[1.08] text-primary-foreground sm:text-4xl lg:text-5xl"
            >
              {c.headline}
            </h2>
            <p className="mt-4 font-display text-lg font-bold text-accent sm:text-xl">
              {c.signature}
            </p>
            <div className="mt-6 md:mt-8">
              <WhatsAppCTA
                source="final_cta"
                label={landingConfig.copy.cta.final}
                variant="light"
                size="lg"
                block
                className="sm:w-auto"
              />
            </div>
            <p className="mt-3 text-sm text-primary-foreground/75">
              {landingConfig.copy.hero.microcopy}
            </p>
          </div>
          <img
            src="/assets/mascot/poses/popinho-compras-2.png"
            alt="Popinho correndo feliz com uma sacola de compras"
            width={512}
            height={512}
            loading="lazy"
            decoding="async"
            className="relative mx-auto mt-6 h-auto w-full max-w-[240px] md:my-6 md:max-w-[280px]"
          />
        </div>
      </Reveal>
    </section>
  );
}
