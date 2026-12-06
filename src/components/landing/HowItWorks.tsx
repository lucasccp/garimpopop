import { MessageCircle, Search, UserPlus, type LucideIcon } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const steps: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: UserPlus,
    title: "Entre gratuitamente no grupo.",
    text: "Um toque no convite e pronto. Sem cadastro e sem formulário.",
  },
  {
    icon: Search,
    title: "O Popinho garimpa as oportunidades.",
    text: "Ele procura ofertas, cupons e achadinhos que valem a pena.",
  },
  {
    icon: MessageCircle,
    title: "Receba as ofertas diretamente no WhatsApp.",
    text: "Com loja, preço, condições e link de cada oferta.",
  },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="bg-background py-12 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 md:gap-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div>
          <SectionHeading
            id="how-title"
            eyebrow="Como funciona"
            title="Economizar nunca foi tão simples."
          />
          <ol className="mt-7 grid md:mt-10 gap-4 md:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title}>
                <Reveal delay={i * 80} className="h-full">
                  <div className="flex h-full flex-col rounded-3xl border border-border bg-surface p-[1.125rem] md:p-6 shadow-soft">
                    <div className="flex items-center justify-between">
                      <span
                        className="font-display text-4xl font-extrabold text-secondary"
                        aria-hidden
                      >
                        0{i + 1}
                      </span>
                      <Icon aria-hidden className="size-6 text-secondary" strokeWidth={1.75} />
                    </div>
                    <h3 className="mt-4 text-lg md:mt-5 leading-snug text-primary">
                      <span className="sr-only">Passo {i + 1}: </span>
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
        <Reveal className="mx-auto hidden w-full max-w-[340px] lg:block">
          <img
            src="/assets/mascot/poses/popinho-investigando.png"
            alt="Popinho investigando ofertas com uma lupa"
            width={512}
            height={512}
            loading="lazy"
            decoding="async"
            style={{ clipPath: "inset(0 0 3% 0)" }}
            className="h-auto w-full"
          />
        </Reveal>
      </div>
    </section>
  );
}
