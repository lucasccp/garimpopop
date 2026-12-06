import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/landing/LegalPage";

export const Route = createFileRoute("/termos")({
  head: () => ({
    meta: [
      { title: "Termos de uso — Garimpo Pop" },
      {
        name: "description",
        content: "Regras de uso do site e da comunidade Garimpo Pop. Documento em revisão.",
      },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Termos de uso — Garimpo Pop" },
      {
        property: "og:description",
        content: "Regras de uso do site e da comunidade Garimpo Pop. Documento em revisão.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <LegalPage title="Termos de uso">
      <p>Esta página vai descrever as regras de uso do site e da comunidade Garimpo Pop.</p>
      <h2>Tópicos a serem revisados</h2>
      <p>
        Participação no grupo, regras de convivência, responsabilidade sobre preços e condições das
        lojas, e alterações destes termos.
      </p>
    </LegalPage>
  );
}
