import type { Marketplace } from "@/lib/marketplace-rules";
import type { GroupAvailabilityInput, Offer } from "@/lib/landing-rules";
import { productExamples, type ProductExample } from "./product-examples";

/**
 * Single source of truth for the Garimpo Pop landing page.
 * Empty values mean "not provided yet": the page hides or disables what depends on them.
 * Never put fictitious numbers, links, prices or events here.
 */

export interface SocialProofEvent {
  id: string;
  message: string;
  /** ISO 8601 timestamp of the real event. */
  at: string;
}

export interface LandingConfig {
  links: {
    /** Official WhatsApp group invite (https://chat.whatsapp.com/...). */
    whatsappGroup: string;
    instagram: string;
    contactEmail: string;
  };
  /** Confirmed stores; activate only after an authorized official logo is configured. */
  marketplaces: Marketplace[];
  visibility: {
    announcementBar: boolean;
    groupAvailability: boolean;
    featuredOffers: boolean;
    socialProof: boolean;
    stickyMobileCta: boolean;
  };
  copy: {
    announcement: string;
    hero: {
      eyebrow: string;
      headlineLines: [string, string];
      description: string;
      cta: string;
      microcopy: string;
    };
    cta: {
      header: string;
      availability: string;
      offers: string;
      categories: string;
      meetPopinho: string;
      sticky: string;
      unavailable: string;
    };
    meetPopinho: {
      title: string;
      description: string;
      catchphrase: string;
      /** Closing push shown right before the final CTA. No invented numbers. */
      closingHeadline: string;
      closingSupport: string;
      closingMicrocopy: string;
    };
  };
  /** null = no real data; component stays hidden. */
  groupAvailability: GroupAvailabilityInput | null;
  socialProof: {
    events: SocialProofEvent[];
    displayMs: number;
    gapMs: number;
  };
  featuredOffers: {
    status: "loading" | "ready";
    items: Offer[];
  };
  productShowcase: { visible: boolean; items: ProductExample[] };
}

export const landingConfig: LandingConfig = {
  links: {
    whatsappGroup: "https://chat.whatsapp.com/BPSlQm1FJwnBUWepRuD0QZ?s=cl&p=a&iam=2",
    instagram: "",
    contactEmail: "",
  },
  marketplaces: [
    { name: "Mercado Livre", logo: "", active: false, used: true, order: 1 },
    { name: "Amazon", logo: "", active: false, used: true, order: 2 },
    { name: "Shopee", logo: "", active: false, used: true, order: 3 },
  ],
  visibility: {
    announcementBar: true,
    groupAvailability: true,
    featuredOffers: true,
    socialProof: true,
    stickyMobileCta: true,
  },
  copy: {
    announcement: "Sua comunidade de compras inteligentes.",
    hero: {
      eyebrow: "SEU GRUPO GRATUITO DE OFERTAS",
      headlineLines: ["Boas escolhas.", "Melhores preços."],
      description:
        "Receba ofertas selecionadas, cupons de desconto e achadinhos diretamente no seu WhatsApp. O Popinho garimpa. Você economiza.",
      cta: "Entrar no grupo gratuito",
      microcopy: "100% gratuito. Sem obrigação de compra.",
    },
    cta: {
      header: "Participar grátis",
      availability: "Garantir minha vaga",
      offers: "Quero receber essas ofertas",
      categories: "Quero receber os achadinhos",
      meetPopinho: "Entrar agora no grupo grátis",
      sticky: "Entrar no grupo grátis agora",
      unavailable: "Convite disponível em breve",
    },
    meetPopinho: {
      title: "Prazer, eu sou o Popinho!",
      description:
        "Sou o caçador de ofertas do Garimpo Pop. Minha missão é encontrar boas oportunidades para você comprar melhor e gastar menos. Deixa o garimpo comigo!",
      catchphrase: "Garimpei pra você!",
      closingHeadline: "Não deixe o próximo achadinho passar.",
      closingSupport:
        "As melhores oportunidades podem durar pouco. Entre no grupo e acompanhe os próximos achadinhos do Popinho.",
      closingMicrocopy: "Grátis. Sem mensalidade. Sem compromisso.",
    },
  },
  groupAvailability: null,
  socialProof: {
    events: [],
    displayMs: 5000,
    gapMs: 9000,
  },
  featuredOffers: {
    status: "ready",
    items: [],
  },
  productShowcase: { visible: true, items: productExamples },
};
