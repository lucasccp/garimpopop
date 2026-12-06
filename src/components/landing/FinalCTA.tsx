import { landingConfig } from "@/config/landing";
import { Reveal } from "./Reveal";
import { WhatsAppCTA } from "./WhatsAppCTA";

export function FinalCTA() {
  const c = landingConfig.copy.final;
  return (
    <section aria-labelledby="final-title" className="bg-background py-10 sm:py-14 lg:py-16">
      <Reveal className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_240px] md:gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0 text-center md:text-left">
            <h2
              id="final-title"
              className="mx-auto max-w-xl text-3xl leading-[1.15] text-primary md:mx-0 sm:text-4xl lg:text-5xl"
            >
              {c.headline}
            </h2>
            <p className="mt-4 font-display text-base font-bold text-secondary sm:text-lg">
              {c.signature}
            </p>
            <div className="mx-auto mt-6 max-w-sm md:mx-0 md:mt-8">
              <WhatsAppCTA
                source="final_cta"
                label={landingConfig.copy.cta.final}
                size="lg"
                block
                className="sm:w-auto"
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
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
            className="mx-auto h-auto w-full max-w-[180px] sm:max-w-[220px] md:max-w-none"
          />
        </div>
      </Reveal>
    </section>
  );
}
