# Landing Page Spec — Fase 1.1

Objetivo: converter visitantes (Instagram, Facebook, orgânico) em membros dos grupos de WhatsApp. Sem cadastro, formulário ou login.

## Ordem das seções (`src/routes/index.tsx`)

| #   | Seção                | Fundo    | CTA (`source`)       | Visibilidade pública                                                           |
| --- | -------------------- | -------- | -------------------- | ------------------------------------------------------------------------------ |
| 1   | AnnouncementBar      | floresta | —                    | `visibility.announcementBar`; nota de vagas só com dados reais                 |
| 2   | Header (sticky)      | floresta | `header`             | sempre                                                                         |
| 3   | HeroSection          | marfim   | `hero`               | sempre                                                                         |
| 4   | GroupAvailability    | marfim   | `group_availability` | só com dados reais e atualizados (≤ 24 h)                                      |
| 5   | MarketplaceStrip     | branco   | —                    | somente lojas ativas, efetivamente usadas e com nome/logo oficial configurados |
| 6   | FeaturedOffers       | marfim   | `featured_offers`    | só com `status: "ready"` e ofertas reais                                       |
| 7   | BenefitsGrid (bento) | branco   | —                    | sempre                                                                         |
| 8   | HowItWorks           | marfim   | —                    | sempre                                                                         |
| 9   | CategoriesSection    | floresta | `categories`         | sempre                                                                         |
| 10  | MeetPopinho          | marfim   | `meet_popinho`       | sempre                                                                         |
| 11  | Footer               | floresta | —                    | sempre                                                                         |

Independentes: StickyMobileCTA (< 768 px), quando o CTA do hero sai da tela, e SocialProofToast, somente com eventos reais.

CTAs na página pública: 6 sempre visíveis + 2 condicionais (vagas, ofertas) = até 8.

## Regras de dados

- Link do grupo: aceito só `https://chat.whatsapp.com/...` (ou `wa.me`/`whatsapp.com`). Sem link válido, todos os CTAs viram botão desabilitado "Convite disponível em breve" (cabeçalho: "Em breve").
- Vagas: `available` < 70% · `filling` ≥ 70% · `last_spots` ≥ 90% · `full` sem vagas · `unavailable` sem dados, dados inválidos ou com mais de 24 h. Nada de números aleatórios nem contagem regressiva.
- Ofertas: desconto e preço anterior só aparecem com `previousPriceVerified: true` e preço anterior maior que o atual. Links de oferta usam `rel="sponsored"`.
- Prova social: lista vazia = nada renderizado. Demonstração só em `/dev/estados` (dev), com selo "Demonstração".
- Datas exibidas no fuso America/Sao_Paulo.

## Analytics

`src/lib/analytics.ts` — `track()` emite `cta_click` (com `source`) para listeners registrados via `onAnalyticsEvent()`. Nenhuma integração externa.

## Páginas legais

`/privacidade`, `/termos`, `/afiliados`: rascunhos marcados "Documento em preparação", `noindex`. Precisam de revisão jurídica antes da publicação.

## Refinamento visual — Fase 1.1

- Headline preservada: "Boas escolhas. Melhores preços.".
- Eyebrow: "SEU GRUPO GRATUITO DE OFERTAS".
- Descrição: "Receba ofertas selecionadas, cupons de desconto e achadinhos diretamente no seu WhatsApp. O Popinho garimpa. Você economiza.".
- CTA ativo: "Entrar no grupo gratuito"; microcopy: "100% gratuito. Sem obrigação de compra.". Sem convite válido, estado indisponível preservado.
- Balão do Popinho na região dos pés, sem sobrepor o rosto.
- Mobile: seções de 64 para 48 px (25%); cards de 24 para 18 px (25%); apresentação do Popinho e margens internas mais compactas, mantendo desktop.
- Categorias: dez itens, duas colunas abaixo de 1024 px e cinco a partir de 1024 px.
- Ofertas: uma coluna em celulares estreitos, duas a partir de 420 px; desktop em quatro colunas para até quatro itens e três para cinco/seis itens.
- Marketplaces: `landingConfig.marketplaces` contém `name`, `logo`, `active`, `used`, `order`; filtragem e ordenação em `marketplace-rules.ts`. Nenhuma loja adicionada sem confirmação de uso; nenhuma alegação de parceria.
- CTAs ativos: contraste 5,36:1 (principal) e 8,33:1 (claro); números de etapas em esmeralda, 5,36:1 sobre branco.
- Sticky CTA e reserva de espaço no rodapé preservados. Notificações não interceptam cliques fora do botão de fechar.
- Recortes visuais das poses olá/investigando ocultam fragmentos inferiores; arquivos oficiais não modificados. A pose compras tem recorte no topo já no original; requer novo asset completo.
- Analytics externo, banco, painel, integrações, automações, serviços pagos e publicação não implementados nesta fase.
- A seção de perguntas frequentes foi retirada da página a pedido do usuário (06/12/2026); a transparência sobre links de afiliados segue no rodapé e em `/afiliados`.
- Chamada final mais agressiva a pedido do usuário (06/12/2026): dentro da apresentação do Popinho, fecho com headline de perda ("Não deixe o próximo achadinho passar."), apoio ("As melhores oportunidades podem durar pouco. Entre no grupo e acompanhe os próximos achadinhos do Popinho."), botão de peso ("Entrar agora no grupo grátis") e microcopy de garantia ("Grátis. Sem mensalidade. Sem compromisso."). O sticky mobile passou a "Entrar no grupo grátis agora". A agressividade é de redação: nenhuma vaga, contagem, prazo ou preço inventado (regra coberta por `src/test/landing-copy.test.ts`). Cópias mortas da antiga seção final (`copy.final`, `cta.final`) saíram da configuração.
