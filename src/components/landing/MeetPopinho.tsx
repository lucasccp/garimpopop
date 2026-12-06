import { landingConfig } from "@/config/landing";
import { BrandTagMark } from "./BrandTagMark";
import { Reveal } from "./Reveal";
import { WhatsAppCTA } from "./WhatsAppCTA";

export function MeetPopinho() {
  const c = landingConfig.copy.meetPopinho;
  return (
    <section
      aria-labelledby="popinho-title"
      className="relative overflow-hidden bg-primary py-12 text-primary-foreground md:py-24"
    >
      <BrandTagMark className="absolute -right-20 bottom-[-4rem] w-80 rotate-12 text-primary-foreground/[0.05]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-5 sm:px-8 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
        <Reveal className="mx-auto w-full max-w-[220px] md:max-w-[320px]">
          <div className="relative">
            <div aria-hidden className="absolute inset-[8%] rounded-full bg-accent/20" />
            <img
              src="/assets/mascot/poses/popinho-ola.png"
              alt="Popinho acenando, dando boas-vindas"
              width={512}
              height={512}
              loading="lazy"
              decoding="async"
              // Display-only crop hides neighboring fragments; official file remains intact.
              style={{ clipPath: "inset(0 5% 3% 0)" }}
              className="relative h-auto w-full"
            />
          </div>
        </Reveal>
        <Reveal delay={80}>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Popinho · O Caçador de Ofertas
          </p>
          <h2
            id="popinho-title"
            className="text-3xl leading-[1.1] text-primary-foreground sm:text-4xl lg:text-5xl"
          >
            {c.title}
          </h2>
          <p className="mt-4 max-w-xl md:mt-5 text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
            {c.description}
          </p>
          <blockquote className="mt-5 border-l-2 md:mt-7 border-accent pl-5 font-display text-2xl font-extrabold text-accent sm:text-3xl">
            “{c.catchphrase}”
          </blockquote>
          <div className="mt-6 md:mt-8">
            <WhatsAppCTA
              source="meet_popinho"
              label={landingConfig.copy.cta.meetPopinho}
              variant="light"
              size="lg"
              block
              className="sm:w-auto"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
