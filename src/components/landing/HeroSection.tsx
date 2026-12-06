import { BadgeCheck, Check } from "lucide-react";
import { landingConfig } from "@/config/landing";
import { BrandTagMark } from "./BrandTagMark";
import { WhatsAppCTA } from "./WhatsAppCTA";

const trust = ["Gratuito", "Ofertas selecionadas", "Saia quando quiser"];

export function HeroSection() {
  const hero = landingConfig.copy.hero;
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-background">
      <BrandTagMark className="absolute -left-16 top-24 hidden w-56 rotate-[-18deg] text-accent/25 lg:block" />
      <div className="mx-auto grid max-w-6xl gap-4 px-5 pb-7 pt-4 sm:px-8 sm:pt-8 md:grid-cols-[1.3fr_0.7fr] md:items-center md:gap-5 lg:pb-20 lg:pt-12">
        <div className="relative z-10 min-w-0">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-secondary/25 bg-surface px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-normal text-secondary sm:text-xs">
            <span aria-hidden className="size-1.5 rounded-full bg-secondary" />
            {hero.eyebrow}
          </p>
          <h1
            id="hero-title"
            className="text-[2.2rem] leading-[1.02] min-[375px]:text-[2.6rem] text-primary sm:text-5xl lg:text-[4.5rem]"
          >
            <span className="block">{hero.headlineLines[0]}</span>
            <span className="block text-secondary">{hero.headlineLines[1]}</span>
          </h1>
          <p className="mt-3 max-w-xl sm:mt-4 text-[0.95rem] min-[375px]:text-base leading-relaxed text-foreground/80 sm:text-lg">
            {hero.description}
          </p>
          <div
            id="hero-cta"
            className="mt-5 flex flex-col sm:mt-6 gap-3 sm:flex-row sm:items-center"
          >
            <WhatsAppCTA source="hero" label={hero.cta} size="lg" block className="sm:w-auto" />
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
            <BadgeCheck aria-hidden className="size-4 shrink-0 text-secondary" />
            {hero.microcopy}
          </p>
          <ul
            className="mt-4 flex flex-wrap sm:mt-5 gap-x-4 gap-y-1.5 text-sm text-foreground/80"
            aria-label="Por que participar"
          >
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check aria-hidden className="size-4 text-secondary" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[180px] sm:max-w-[260px] md:max-w-[340px] lg:max-w-[440px]">
          <div
            aria-hidden
            className="absolute inset-x-[6%] bottom-[4%] top-[12%] rounded-[45%] bg-accent/45"
          />
          <div
            aria-hidden
            className="absolute inset-x-[16%] bottom-[2%] h-6 rounded-[50%] bg-primary/10 blur-md"
          />
          <img
            src="/assets/mascot/popinho-principal.png"
            alt="Popinho, o guaxinim caçador de ofertas do Garimpo Pop, sorrindo com boné e moletom verdes"
            width={1199}
            height={1312}
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="relative h-auto w-full drop-shadow-[0_18px_24px_color-mix(in_oklab,var(--brand-forest)_18%,transparent)]"
          />
          <p className="absolute -left-2 bottom-[3%] hidden rounded-2xl bg-surface px-4 py-2.5 font-display text-sm font-bold text-primary shadow-elevated sm:block">
            Garimpei pra você!
          </p>
        </div>
      </div>
    </section>
  );
}
