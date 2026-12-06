# Components Inventory

Todos em `src/components/landing/`.

| Componente                    | Função                                                                                       | Props principais                                                                                   |
| ----------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| WhatsAppCTA                   | Único CTA da página; destino vem de `landingConfig.links.whatsappGroup`; dispara `cta_click` | `source`, `label`, `variant` (primary/light), `size`, `block`, `unavailableLabel`, `href` (só dev) |
| AnnouncementBar               | Barra superior                                                                               | `message`, `availabilityNote?`                                                                     |
| Header                        | Cabeçalho sticky com logo horizontal + CTA                                                   | —                                                                                                  |
| HeroSection                   | Headline, descrição, CTA, confiança, Popinho principal                                       | — (textos do config)                                                                               |
| GroupAvailability             | Vagas + barra de progresso, 5 estados                                                        | `snapshot` (de `getGroupAvailability`), `ctaSource?`, `showUnavailableState?`                      |
| SocialProofToast              | Notificação de entrada de membros                                                            | `events`, `displayMs`, `gapMs`, `demo`, `aboveStickyCta`                                           |
| MarketplaceStrip              | Faixa de logos oficiais; oculta sem lojas confirmadas; ordenada pelo config                  | — (`landingConfig.marketplaces`)                                                                   |
| FeaturedOffers                | Seção de ofertas: carregando / vazia / com ofertas; grades para quatro e seis itens          | `status`, `items`, `hideWhenEmpty`, `demo`                                                         |
| OfferCard / OfferCardSkeleton | Card de oferta                                                                               | `offer`, `demo`                                                                                    |
| BenefitsGrid                  | Bento grid de 6 benefícios                                                                   | —                                                                                                  |
| CategoriesSection             | 10 categorias + CTA                                                                          | —                                                                                                  |
| HowItWorks                    | 3 passos + pose "investigando"                                                               | —                                                                                                  |
| MeetPopinho                   | Apresentação do mascote + bordão + CTA                                                       | —                                                                                                  |
| FAQSection                    | Accordion acessível (Radix)                                                                  | —                                                                                                  |
| FinalCTA                      | Painel floresta final + pose "compras"                                                       | —                                                                                                  |
| Footer                        | Logo branco, links legais, contato/Instagram (ou "em breve"), aviso de preços                | —                                                                                                  |
| StickyMobileCTA               | CTA fixo mobile com safe area                                                                | `watchId`                                                                                          |
| LegalPage                     | Moldura das páginas legais em rascunho                                                       | `title`, `children`                                                                                |
| SectionHeading                | Título padrão de seção                                                                       | `eyebrow`, `title`, `subtitle`, `tone`, `align`                                                    |
| Reveal                        | Scroll reveal discreto (respeita reduced motion)                                             | `delay`                                                                                            |
| BrandTagMark                  | Símbolo etiqueta+raio decorativo (path exato do favicon oficial)                             | `className`                                                                                        |

Apoio: `src/config/landing.ts` (configuração), `src/lib/landing-rules.ts` (regras puras), `src/lib/marketplace-rules.ts` (visibilidade/ordem de lojas confirmadas), `src/lib/analytics.ts`, `src/routes/dev.estados.tsx` (pré-visualização de estados, só em desenvolvimento).

Fase 1.1: WhatsAppCTA usa Button da biblioteca existente; variantes e itens do FAQ são privados ao componente (avisos de fast refresh corrigidos). As poses usam apenas recortes de exibição, sem alterar originais.
