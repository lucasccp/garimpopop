# Fase 1 — Checkpoint

Data: 06/12/2026. Status: concluída, aguardando aprovação para a Fase 2.

## Arquivos criados
- `src/config/landing.ts`, `src/lib/landing-rules.ts`, `src/lib/analytics.ts`
- `src/components/landing/*` (20 componentes — ver `COMPONENTS_INVENTORY.md`)
- `src/routes/privacidade.tsx`, `termos.tsx`, `afiliados.tsx`, `dev.estados.tsx`
- `src/test/landing-rules.test.ts`
- `public/assets/mascot/poses/popinho-ola.png`, `popinho-investigando.png`, `popinho-compras.png`
- `public/assets/brand/logo-horizontal.png`, `monogram.png`
- `docs/LANDING_PAGE_SPEC.md`, `docs/COMPONENTS_INVENTORY.md`, `docs/PHASE_01_CHECKPOINT.md`

## Arquivos alterados
- `src/routes/index.tsx` (landing page), `src/routes/__root.tsx` (viewport-fit, script `js`, sem `twitter:site` Lovable)
- `src/styles.css` (cores oklch exatas, reveal, toast, `overflow-x: clip`)
- `docs/IMPLEMENTATION_STATUS.md`, `docs/PROJECT_CONTEXT.md`, `docs/ASSETS_INVENTORY.md`, `AGENTS.md`

## Testes executados
- Vitest: 10/10 (regras de vagas, link do WhatsApp, desconto + rota inicial).
- Typecheck/compilação da plataforma: OK.
- ESLint: 0 erros, 2 avisos (fast refresh, não bloqueantes).
- Playwright nas larguras 320, 375, 390, 768, 1024, 1440: sem rolagem horizontal; CTA do hero dentro da primeira tela em todas; sem link → CTAs desabilitados; sem ofertas → seção oculta; sem vagas → componente oculto; sem eventos → sem toast; FAQ abre por clique; CTA fixo aparece após rolar; páginas legais e `/dev/estados` renderizam; nenhum erro no console.

## Decisões
- Poses individuais enviadas nesta fase foram usadas em Como funciona, Conheça o Popinho e CTA final; o hero usa o Popinho principal.
- A pose "olá" tem um fragmento de outra pose na borda direita: ocultado por CSS (`clip-path`), arquivo original intacto.
- CTA fixo mobile só aparece quando o CTA do hero sai da tela, para não empilhar dois botões.
- Respostas do FAQ "Quem pode enviar mensagens?" e "Quais lojas" são redações genéricas — confirmar.

## Pendências
- Link oficial do grupo, Instagram e e-mail de contato.
- Fonte real dos dados de vagas, ofertas e eventos de prova social (Fase 2).
- Texto jurídico das páginas legais.
- Imagem de compartilhamento social (og:image).
