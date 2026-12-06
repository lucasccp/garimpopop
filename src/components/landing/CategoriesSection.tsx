import {
  Baby,
  Car,
  Dumbbell,
  Gamepad2,
  Shirt,
  ShoppingBasket,
  Sofa,
  Sparkles,
  Smartphone,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { landingConfig } from "@/config/landing";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppCTA } from "./WhatsAppCTA";

const categories: { icon: LucideIcon; label: string }[] = [
  { icon: Smartphone, label: "Tecnologia" },
  { icon: Sofa, label: "Casa e decoração" },
  { icon: Shirt, label: "Moda" },
  { icon: Sparkles, label: "Beleza" },
  { icon: Car, label: "Automotivo" },
  { icon: Baby, label: "Infantil" },
  { icon: Gamepad2, label: "Games" },
  { icon: Dumbbell, label: "Esportes" },
  { icon: Wrench, label: "Ferramentas" },
  { icon: ShoppingBasket, label: "Mercado" },
];

export function CategoriesSection() {
  return (
    <section
      aria-labelledby="categories-title"
      className="bg-primary py-12 text-primary-foreground md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <SectionHeading
            id="categories-title"
            tone="dark"
            eyebrow="Categorias"
            title="Tem achadinho para todo mundo."
            subtitle="Oportunidades em várias categorias, para quem quer comprar melhor no dia a dia."
          />
        </div>
        <ul className="mt-7 grid grid-cols-2 gap-3 md:mt-10 lg:grid-cols-5">
          {categories.map(({ icon: Icon, label }, i) => (
            <li key={label}>
              <Reveal delay={i * 35} className="h-full">
                <div className="flex h-full min-h-24 flex-col justify-between gap-4 rounded-2xl border border-accent/15 bg-primary-foreground/[0.04] p-4 transition-colors duration-200 hover:border-accent/40 hover:bg-primary-foreground/[0.08] sm:p-5">
                  <Icon aria-hidden className="size-6 text-accent" strokeWidth={1.75} />
                  <span className="text-sm font-medium sm:text-base">{label}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mt-7 flex md:mt-10 justify-center">
          <WhatsAppCTA
            source="categories"
            label={landingConfig.copy.cta.categories}
            variant="light"
            size="lg"
            block
            className="sm:w-auto"
          />
        </div>
      </div>
    </section>
  );
}
