# Implementation Status

## Fase 0 — Preparação do projeto: aprovada (com ressalvas não bloqueantes)

- [x] Assets oficiais organizados em `public/assets/` (ver `ASSETS_INVENTORY.md`)
- [x] Favicon oficial aplicado (`public/favicon.png`); favicon padrão removido
- [x] Design tokens Modern Premium em `src/styles.css`
- [x] Fontes Manrope (700, 800) e Inter (400, 500, 600) carregadas via Google Fonts em `src/routes/__root.tsx`
- [x] Título, descrição e idioma `pt-BR` definidos
- [x] Documentação criada em `docs/`

## Decisões

- Destino dos assets: `public/assets/` conforme pedido (servidos como arquivos estáticos).
- Logo branco mantido como `logo-white.png` (original recebido em PNG).
- Folha de poses mantida inteira em `mascot/poses/poses-sheet.png` (sem recorte para preservar qualidade).
- Cores convertidas de HEX para oklch nos tokens (equivalência anotada em comentário).
- Raio base 14 px; sombras com tom floresta em baixa opacidade.

## Pendências

- Assets faltantes listados em `ASSETS_INVENTORY.md`.

## Fase 1 — Landing page: aprovação técnica e visual preliminar recebida

- [x] 14 blocos da página implementados (ver `LANDING_PAGE_SPEC.md`)
- [x] Configuração central em `src/config/landing.ts`; regras em `src/lib/landing-rules.ts`; analytics desacoplado
- [x] Estados sem link, sem ofertas, sem vagas e sem eventos tratados
- [x] Páginas legais em rascunho (`/privacidade`, `/termos`, `/afiliados`)
- [x] Pré-visualização de estados em `/dev/estados` (somente desenvolvimento)
- Detalhes, testes e pendências: `PHASE_01_CHECKPOINT.md`

## Fase 1.1 — Refinamento visual e conversão: entregue para aprovação

- [x] Textos do topo ajustados; headline e identidade preservadas.
- [x] Espaçamentos mobile reduzidos em cerca de 20–30%; CTA principal na primeira tela.
- [x] Categorias em duas colunas até 1023 px e cinco a partir de 1024 px; nova ordem das seções.
- [x] MarketplaceStrip preparado, oculto sem lojas confirmadas e logos oficiais.
- [x] Grades de quatro e seis ofertas preparadas; público permanece sem ofertas fictícias.
- [x] Resíduos das poses de apresentação/investigação ocultados apenas na exibição; originais intactos.
- [x] Pose de compras afastada das bordas do painel e substituída pela nova versão oficial `pose_compras-2.png`, recebida em 06/12/2026; sem reconstrução ou edição do PNG.
- [x] Pose oficial com celular recebida, organizada e catalogada como reserva, sem alterar outras seções.
- [x] Contraste, foco, toque, rodapé e notificações validados.
- [x] 16 testes aprovados; seis larguras solicitadas + 753 px; compilação da plataforma OK.
- [x] Dois avisos da landing corrigidos; seis avisos preexistentes da biblioteca UI mantidos sem suprimir regras.
- [x] Lojas utilizadas confirmadas pelo usuário e registradas: Mercado Livre, Amazon e Shopee.
- [x] Pesquisa de fontes oficiais de logos e orientações de marca realizada a pedido.
- [x] Logos mantidos ocultos por decisão do usuário; três lojas configuradas com `used: true`, `active: false` e logo vazio. Nenhum download ou ativação.
- [x] Seção de perguntas frequentes retirada da página a pedido do usuário (06/12/2026); o componente e o evento de analytics correspondente foram removidos.
- Checkpoint e limitações: `PHASE_01_1_CHECKPOINT.md`.

## Fase 2 — não iniciada (aguarda aprovação explícita)
