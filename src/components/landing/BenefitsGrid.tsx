import {
  BadgeCheck,
  Clock3,
  Gift,
  LayoutGrid,
  MessageCircle,
  TicketPercent,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { BrandTagMark } from "./BrandTagMark";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

interface Benefit {
  icon: LucideIcon;
  title: string;
  text: string;
  className: string;
  tone: "feature" | "plain" | "wide";
}

const benefits: Benefit[] = [
  {
    icon: BadgeCheck,
    title: "Ofertas selecionadas",
    text: "Nada de enxurrada de promoções. O Popinho filtra e envia só o que vale a pena olhar com calma.",
    className: "sm:col-span-2 lg:row-span-2",
    tone: "feature",
  },
  {
    icon: TicketPercent,
    title: "Cupons de desconto",
    text: "Códigos e condições explicados de forma simples.",
    className: "",
    tone: "plain",
  },
  {
    icon: Clock3,
    title: "Economia de tempo",
    text: "Pare de pular de site em site atrás de preço bom.",
    className: "",
    tone: "plain",
  },
  {
    icon: LayoutGrid,
    title: "Diversas categorias",
    text: "De tecnologia a mercado, para todo tipo de compra.",
    className: "",
    tone: "plain",
  },
  {
    icon: Gift,
    title: "Participação gratuita",
    text: "Sem mensalidade, sem cadastro e sem compromisso.",
    className: "",
    tone: "plain",
  },
  {
    icon: MessageCircle,
    title: "Ofertas diretamente no WhatsApp",
    text: "Você recebe tudo no app que já usa todos os dias — com link, loja e condições de cada oferta.",
    className: "sm:col-span-2 lg:col-span-4",
    tone: "wide",
  },
];

export function BenefitsGrid() {
  return (
    <section aria-labelledby="benefits-title" className="bg-surface py-12 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="benefits-title"
          eyebrow="Por que participar"
          title="Você compra. O Popinho garimpa."
        />
        <ul className="mt-7 grid md:mt-10 auto-rows-auto grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => {
            const Icon = b.icon;
            const feature = b.tone === "feature";
            return (
              <li key={b.title} className={b.className}>
                <Reveal delay={i * 50} className="h-full">
                  <div
                    className={cn(
                      "relative flex h-full flex-col overflow-hidden rounded-3xl p-[1.125rem] transition-[transform,box-shadow] duration-300 ease-premium hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-7",
                      feature &&
                        "min-h-48 md:min-h-64 justify-end bg-primary text-primary-foreground",
                      b.tone === "plain" && "border border-border bg-background hover:shadow-soft",
                      b.tone === "wide" &&
                        "border border-secondary/20 bg-accent/30 sm:flex-row sm:items-center sm:gap-6",
                    )}
                  >
                    {feature && (
                      <BrandTagMark className="absolute -right-8 -top-6 w-48 text-primary-foreground/[0.07]" />
                    )}
                    <span
                      className={cn(
                        "mb-4 inline-flex size-12 shrink-0 items-center justify-center rounded-2xl md:mb-6",
                        feature
                          ? "bg-accent text-primary"
                          : "bg-surface text-secondary shadow-soft",
                        b.tone === "wide" && "sm:mb-0",
                      )}
                    >
                      <Icon aria-hidden className="size-6" strokeWidth={1.75} />
                    </span>
                    <div className="relative">
                      <h3
                        className={cn(
                          feature
                            ? "text-2xl text-primary-foreground sm:text-3xl"
                            : "text-lg text-primary",
                        )}
                      >
                        {b.title}
                      </h3>
                      <p
                        className={cn(
                          "mt-2 text-sm leading-relaxed sm:text-base",
                          feature ? "text-primary-foreground/80" : "text-muted-foreground",
                        )}
                      >
                        {b.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
