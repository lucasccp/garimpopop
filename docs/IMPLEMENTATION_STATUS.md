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

## Fase 1 — Landing page: concluída (aguardando aprovação)
- [x] 14 blocos da página implementados (ver `LANDING_PAGE_SPEC.md`)
- [x] Configuração central em `src/config/landing.ts`; regras em `src/lib/landing-rules.ts`; analytics desacoplado
- [x] Estados sem link, sem ofertas, sem vagas e sem eventos tratados
- [x] Páginas legais em rascunho (`/privacidade`, `/termos`, `/afiliados`)
- [x] Pré-visualização de estados em `/dev/estados` (somente desenvolvimento)
- Detalhes, testes e pendências: `PHASE_01_CHECKPOINT.md`

## Fase 2 — não iniciada (aguarda aprovação)
