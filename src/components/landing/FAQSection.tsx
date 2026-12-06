import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { track } from "@/lib/analytics";
import { SectionHeading } from "./SectionHeading";

const faqItems: { q: string; a: string }[] = [
  {
    q: "O grupo é gratuito?",
    a: "Sim. A participação é 100% gratuita, sem mensalidade e sem compromisso.",
  },
  {
    q: "Preciso comprar alguma coisa?",
    a: "Não. Você recebe as ofertas e decide se alguma faz sentido para você. Comprar é sempre opcional.",
  },
  {
    q: "Quais lojas são divulgadas?",
    a: "As ofertas vêm de diferentes lojas e marketplaces, escolhidas pela curadoria do Garimpo Pop. As lojas variam conforme as oportunidades disponíveis em cada momento.",
  },
  {
    q: "Como recebo as ofertas?",
    a: "Depois de entrar no grupo pelo convite, as ofertas chegam como mensagens no seu WhatsApp, com a loja, o preço, as condições e o link de cada uma.",
  },
  {
    q: "Quem pode enviar mensagens?",
    a: "As ofertas são publicadas pela equipe do Garimpo Pop, para manter o grupo organizado e focado no que interessa.",
  },
  {
    q: "Posso sair quando quiser?",
    a: "Sim. Você pode sair do grupo a qualquer momento, direto pelo WhatsApp.",
  },
  {
    q: "Como funcionam os links de afiliados?",
    a: "Algumas ofertas usam links de afiliados. Quando você compra por um desses links, o Garimpo Pop poderá receber uma comissão da loja. Preços, estoque e condições são definidos pelas lojas e podem mudar a qualquer momento.",
  },
];

export function FAQSection() {
  return (
    <section aria-labelledby="faq-title" className="bg-background py-12 md:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading
          id="faq-title"
          eyebrow="Dúvidas"
          title="Perguntas frequentes"
          align="center"
        />
        <Accordion
          type="single"
          collapsible
          className="mt-7 rounded md:mt-10-3xl border border-border bg-surface px-5 shadow-soft sm:px-7"
          onValueChange={(v) => v && track({ name: "faq_open", question: v })}
        >
          {faqItems.map((item) => (
            <AccordionItem key={item.q} value={item.q} className="border-border last:border-b-0">
              <AccordionTrigger className="min-h-14 gap-4 py-5 text-left font-display text-base font-bold text-primary hover:no-underline focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring rounded-md sm:text-lg">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="pr-8 text-base leading-relaxed text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
