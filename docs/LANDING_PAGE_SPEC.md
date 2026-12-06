# Landing Page Spec — Fase 1

Objetivo: converter visitantes (Instagram, Facebook, orgânico) em membros dos grupos de WhatsApp. Sem cadastro, formulário ou login.

## Ordem das seções (`src/routes/index.tsx`)
| # | Seção | Fundo | CTA (`source`) | Visibilidade pública |
|---|---|---|---|---|
| 1 | AnnouncementBar | floresta | — | `visibility.announcementBar`; nota de vagas só com dados reais |
| 2 | Header (sticky) | floresta | `header` | sempre |
| 3 | HeroSection | marfim | `hero` | sempre |
| 4 | GroupAvailability | marfim | `group_availability` | só com dados reais e atualizados (≤ 24 h) |
| 5 | FeaturedOffers | marfim | `featured_offers` | só com `status: "ready"` e ofertas reais |
| 6 | BenefitsGrid (bento) | branco | — | sempre |
| 7 | CategoriesSection | floresta | `categories` | sempre |
| 8 | HowItWorks | marfim | — | sempre |
| 9 | MeetPopinho | floresta | `meet_popinho` | sempre |
| 10 | FAQSection | marfim | — | sempre |
| 11 | FinalCTA (painel floresta) | marfim | `final_cta` | sempre |
| 12 | Footer | floresta | — | sempre |
| 13 | StickyMobileCTA (< 768 px) | marfim translúcido | `sticky_mobile` | aparece quando o CTA do hero sai da tela |
| 14 | SocialProofToast | — | — | só com eventos reais |

CTAs na página pública: 6 sempre visíveis + 2 condicionais (vagas, ofertas) = até 8.

## Regras de dados
- Link do grupo: aceito só `https://chat.whatsapp.com/...` (ou `wa.me`/`whatsapp.com`). Sem link válido, todos os CTAs viram botão desabilitado "Convite disponível em breve" (cabeçalho: "Em breve").
- Vagas: `available` < 70% · `filling` ≥ 70% · `last_spots` ≥ 90% · `full` sem vagas · `unavailable` sem dados, dados inválidos ou com mais de 24 h. Nada de números aleatórios nem contagem regressiva.
- Ofertas: desconto e preço anterior só aparecem com `previousPriceVerified: true` e preço anterior maior que o atual. Links de oferta usam `rel="sponsored"`.
- Prova social: lista vazia = nada renderizado. Demonstração só em `/dev/estados` (dev), com selo "Demonstração".
- Datas exibidas no fuso America/Sao_Paulo.

## Analytics
`src/lib/analytics.ts` — `track()` emite `cta_click` (com `source`) e `faq_open` para listeners registrados via `onAnalyticsEvent()`. Nenhuma integração externa.

## Páginas legais
`/privacidade`, `/termos`, `/afiliados`: rascunhos marcados "Documento em preparação", `noindex`. Precisam de revisão jurídica antes da publicação.
