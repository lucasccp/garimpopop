import { createFileRoute, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { landingConfig } from "@/config/landing";
import type { SocialProofEvent } from "@/config/landing";
import { getGroupAvailability, type Offer } from "@/lib/landing-rules";
import { GroupAvailability } from "@/components/landing/GroupAvailability";
import { FeaturedOffers } from "@/components/landing/FeaturedOffers";
import { SocialProofToast } from "@/components/landing/SocialProofToast";
import { WhatsAppCTA } from "@/components/landing/WhatsAppCTA";

/** Development-only preview of component states. Every value here is DEMO data. */
export const Route = createFileRoute("/dev/estados")({
  beforeLoad: () => {
    if (!import.meta.env.DEV) throw notFound();
  },
  head: () => ({
    meta: [
      { title: "Estados dos componentes (demonstração) — Garimpo Pop" },
      {
        name: "description",
        content:
          "Estados de vagas, convites e ofertas do Garimpo Pop, somente para desenvolvimento.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Estados dos componentes (demonstração) — Garimpo Pop" },
      {
        property: "og:description",
        content:
          "Estados de vagas, convites e ofertas do Garimpo Pop, somente para desenvolvimento.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DevStates,
});

const DEMO_LINK = "https://chat.whatsapp.com/DEMONSTRACAO";

function DevStates() {
  // Stable initial demo date keeps server HTML and the first browser render identical.
  const [now, setNow] = useState(Date.parse("2026-12-06T12:00:00Z"));
  useEffect(() => setNow(Date.now()), []);
  const at = new Date(now - 10 * 60000).toISOString();
  const snap = (members: number) =>
    getGroupAvailability({ capacity: 1000, members, updatedAt: at }, now);
  const demoOffers: Offer[] = [1, 2, 3, 4, 5, 6].map((n) => ({
    id: `demo-${n}`,
    name: `Produto de demonstração ${n}`,
    marketplace: "Loja exemplo",
    price: 100 * n - 1,
    ...(n % 2
      ? { previousPrice: 140 * n, previousPriceVerified: true }
      : { previousPriceVerified: false }),
    updatedAt: at,
  }));
  const [toastKey, setToastKey] = useState(0);
  const events: SocialProofEvent[] = [
    { id: "d1", message: "Mais um garimpeiro chegou!", at },
    { id: "d2", message: "Um novo membro entrou no Garimpo Pop.", at },
    { id: "d3", message: "Novos membros entraram recentemente.", at },
  ];

  return (
    <main className="mx-auto max-w-5xl space-y-12 px-5 py-10">
      <div className="rounded-2xl bg-foreground p-4 text-background">
        <h1 className="text-2xl">Modo demonstração</h1>
        <p className="text-sm">
          Página disponível só em desenvolvimento. Todos os números e textos abaixo são fictícios.
        </p>
      </div>
      <section className="space-y-4">
        <h2 className="text-xl text-primary">GroupAvailability</h2>
        <GroupAvailability snapshot={snap(400)} ctaSource="dev_preview" ctaHref={DEMO_LINK} />
        <GroupAvailability snapshot={snap(780)} ctaSource="dev_preview" ctaHref={DEMO_LINK} />
        <GroupAvailability snapshot={snap(950)} ctaSource="dev_preview" ctaHref={DEMO_LINK} />
        <GroupAvailability snapshot={snap(1000)} ctaSource="dev_preview" />
        <GroupAvailability snapshot={getGroupAvailability(null)} showUnavailableState />
      </section>
      <section className="space-y-4">
        <h2 className="text-xl text-primary">WhatsAppCTA</h2>
        <div className="flex flex-wrap gap-3">
          <WhatsAppCTA source="dev_preview" label="Com link (demo)" href={DEMO_LINK} />
          <WhatsAppCTA source="dev_preview" label={landingConfig.copy.hero.cta} href={DEMO_LINK} />
          <WhatsAppCTA
            source="dev_preview"
            label="Convite claro (demo)"
            variant="light"
            href={DEMO_LINK}
          />
          <WhatsAppCTA source="dev_preview" label="Sem link" href="" />
        </div>
      </section>
      <section>
        <h2 className="text-xl text-primary">FeaturedOffers</h2>
        <FeaturedOffers status="loading" items={[]} hideWhenEmpty={false} />
        <FeaturedOffers status="ready" items={[]} hideWhenEmpty={false} />
        <FeaturedOffers
          status="ready"
          items={demoOffers.slice(0, 4)}
          hideWhenEmpty={false}
          demo
          ctaHref={DEMO_LINK}
        />
        <FeaturedOffers
          status="ready"
          items={demoOffers}
          hideWhenEmpty={false}
          demo
          ctaHref={DEMO_LINK}
        />
      </section>
      <section className="space-y-3">
        <h2 className="text-xl text-primary">SocialProofToast</h2>
        <Button
          variant="outline"
          type="button"
          className="min-h-11 rounded-full border border-border px-4 text-sm font-semibold"
          onClick={() => setToastKey((k) => k + 1)}
        >
          Reiniciar demonstração
        </Button>
        <SocialProofToast
          key={toastKey}
          events={events}
          displayMs={4000}
          gapMs={2500}
          demo
          aboveStickyCta={false}
        />
      </section>
    </main>
  );
}
