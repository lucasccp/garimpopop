import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/landing/LegalPage";

export const Route = createFileRoute("/afiliados")({
  head: () => ({
    meta: [
      { title: "Transparência sobre links de afiliados — Garimpo Pop" },
      { name: "description", content: "Como funcionam os links de afiliados do Garimpo Pop." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Transparência sobre links de afiliados — Garimpo Pop" },
      {
        property: "og:description",
        content: "Como funcionam os links de afiliados do Garimpo Pop.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <LegalPage title="Transparência sobre links de afiliados">
      <p>
        Algumas ofertas divulgadas pelo Garimpo Pop usam links de afiliados. Quando você compra por
        um desses links, o Garimpo Pop poderá receber uma comissão da loja.
      </p>
      <p>
        Preços, cupons, estoque e condições são definidos pelas lojas e podem mudar a qualquer
        momento. Confira sempre as condições na página da loja antes de comprar.
      </p>
      <h2>Tópicos a serem revisados</h2>
      <p>Lista de programas de afiliados utilizados e critérios de curadoria das ofertas.</p>
    </LegalPage>
  );
}
