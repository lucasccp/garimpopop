import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/landing/LegalPage";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: "Política de privacidade — Garimpo Pop" },
      {
        name: "description",
        content: "Como o Garimpo Pop trata dados pessoais. Documento em revisão.",
      },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Política de privacidade — Garimpo Pop" },
      {
        property: "og:description",
        content: "Como o Garimpo Pop trata dados pessoais. Documento em revisão.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <LegalPage title="Política de privacidade">
      <p>Esta página vai explicar como o Garimpo Pop trata dados pessoais, em linguagem simples.</p>
      <h2>Tópicos a serem revisados</h2>
      <p>
        Quais dados são coletados, para que são usados, com quem são compartilhados, por quanto
        tempo são guardados e como exercer seus direitos.
      </p>
    </LegalPage>
  );
}
