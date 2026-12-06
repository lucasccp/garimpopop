# Prompts completos por fase

## Instruções obrigatórias para todos os prompts
Leia AGENTS.md, docs/SCOPE_REVISION.md, docs/PROJECT_ROADMAP.md, roadmap.md, docs/IMPLEMENTATION_STATUS.md, docs/CODEX_HANDOFF_PHASE3.md e docs/codex/STATE.md. Inspecione HEAD e git status; não confie apenas em checkpoints antigos. Trabalhe na branch autorizada, preserve main e histórico. Não avance fases sem aprovação explícita. Preserve TanStack Start/React/TypeScript/Tailwind/Supabase e identidade aprovada. Não altere migrations gerenciadas ou banco remoto; proponha SQL revisável e peça autorização para qualquer transição de gestão do schema. Não exponha segredos, invente dados, publique, contrate serviços ou crie anúncios. Execute testes reais disponíveis (bunx vitest run --maxWorkers=2, bun run lint, bun run build e typecheck conforme scripts); registre comandos, resultados e bloqueios. Atualize STATE.md, roadmap.md, IMPLEMENTATION_STATUS.md e checkpoint da fase com evidências. Faça commit na branch e atualize PR; não faça merge automático.

## 00 — Identidade visual
**Objetivo:** Auditar assets oficiais, tokens, Manrope/Inter e inventário; não regenerar Popinho ou logos.

**Aceite:** Assets oficiais intactos; tokens centralizados; inventário atualizado.

**Execução:** aplicar instruções obrigatórias acima, verificar dependências e autorização, implementar somente este escopo, entregar checkpoint e parar. Se fase histórica, auditar sem reconstruir. Se bloqueada, documentar sem simular sucesso.

## 01 — Landing page
**Objetivo:** Auditar componentes, CTA centralizado, SSR, acessibilidade, SEO e estados vazios; preservar layout aprovado.

**Aceite:** Seis larguras sem overflow; CTA válido; nenhum dado inventado; testes e build.

**Execução:** aplicar instruções obrigatórias acima, verificar dependências e autorização, implementar somente este escopo, entregar checkpoint e parar. Se fase histórica, auditar sem reconstruir. Se bloqueada, documentar sem simular sucesso.

## 01_1 — Refinamento
**Objetivo:** Preservar layout congelado, vitrine ilustrativa sem preços/links, FAQ e CTA final independente removidos; não reintroduzir seções sem aprovação.

**Aceite:** Comparação visual e regressão; assets e decisões aprovadas preservados.

**Execução:** aplicar instruções obrigatórias acima, verificar dependências e autorização, implementar somente este escopo, entregar checkpoint e parar. Se fase histórica, auditar sem reconstruir. Se bloqueada, documentar sem simular sucesso.

## 02 — Supabase e autenticação
**Objetivo:** Validar backend existente, login/logout/recuperação, perfis ativos e papéis separados, RLS real com admin/editor/inativo/sem perfil em ambiente controlado. Não pedir senha no chat nem criar usuários fictícios em produção.

**Aceite:** Matriz de permissões com evidências; testes de constraints, autoelevação, auditoria e acesso anônimo; bloqueios explicitados.

**Execução:** aplicar instruções obrigatórias acima, verificar dependências e autorização, implementar somente este escopo, entregar checkpoint e parar. Se fase histórica, auditar sem reconstruir. Se bloqueada, documentar sem simular sucesso.

## 03A — Estabilização
**Objetivo:** Ler CODEX_HANDOFF_PHASE3.md e executar Lote A: UTM sem falso clique, URL reativa/idempotente, formulários, estados CMS, auditoria .env, navegação legada. Preservar ScanHub. Não alterar schema remoto.

**Aceite:** Testes de UTM e formulários; nenhum evento falso; nenhuma mudança de destino; build/lint; pré-checkpoint ainda pendente se não validado.

**Execução:** aplicar instruções obrigatórias acima, verificar dependências e autorização, implementar somente este escopo, entregar checkpoint e parar. Se fase histórica, auditar sem reconstruir. Se bloqueada, documentar sem simular sucesso.

## 03B — Comunidade
**Objetivo:** Após aceite do pré-checkpoint e 03A, implementar CRUD de grupos, snapshots atômicos, capacidade, freshness 24h, thresholds 70/90%, seleção determinística, prova social verificada. Diferenciar ScanHub público de convite oficial. Propor SQL revisável se necessário.

**Aceite:** CRUD real e RLS; snapshots consistentes; grupos cheios/pausados e dados vencidos tratados; nenhuma entrada inferida de clique.

**Execução:** aplicar instruções obrigatórias acima, verificar dependências e autorização, implementar somente este escopo, entregar checkpoint e parar. Se fase histórica, auditar sem reconstruir. Se bloqueada, documentar sem simular sucesso.

## 03C — CMS e marketing
**Objetivo:** Após 03B, implementar rascunho/publicação separados e atômicos, leitura pública allowlist, fallback institucional, campanhas e orçamento manual R$100/mês, UTMs separados de analytics, dashboard real e status de integrações. Não integrar ofertas ou marketplaces.

**Aceite:** Rascunho não afeta publicação; rollback/atomicidade testados; gasto real separado de orçamento; links persistidos sem eventos falsos; permissões verificadas.

**Execução:** aplicar instruções obrigatórias acima, verificar dependências e autorização, implementar somente este escopo, entregar checkpoint e parar. Se fase histórica, auditar sem reconstruir. Se bloqueada, documentar sem simular sucesso.

## 03D — Homologação Fase 3
**Objetivo:** Após 03C, executar regressão integral, testes autenticados, auditoria, seis larguras e documentação; reconciliar roadmap e checkpoint com HEAD.

**Aceite:** Todos critérios 03A–C e fase 2 comprovados; evidências; GO explícito antes da fase 4.

**Execução:** aplicar instruções obrigatórias acima, verificar dependências e autorização, implementar somente este escopo, entregar checkpoint e parar. Se fase histórica, auditar sem reconstruir. Se bloqueada, documentar sem simular sucesso.

## 04 — Analytics e conversões
**Objetivo:** Implementar coleta real de page_view, cta_click, whatsapp_invite_click e group_join_confirmed somente com evidência; UTMs, deduplicação, consentimento LGPD, GA4/Clarity/Pixel somente com configuração autorizada. Não ativar Meta Marketing API.

**Aceite:** Eventos reais e consentimento testados; cliques não são membros; dados mínimos, sem PII; métricas indisponíveis quando sem evidência.

**Execução:** aplicar instruções obrigatórias acima, verificar dependências e autorização, implementar somente este escopo, entregar checkpoint e parar. Se fase histórica, auditar sem reconstruir. Se bloqueada, documentar sem simular sucesso.

## 05 — Segurança e homologação
**Objetivo:** Auditar RLS, grants, bundle, segredos, validação de entradas, rate limits, dependências, logs, acessibilidade, recuperação e privacidade. Testar em ambiente controlado.

**Aceite:** Matriz real e regressão; riscos críticos resolvidos; checklist de lançamento e rollback.

**Execução:** aplicar instruções obrigatórias acima, verificar dependências e autorização, implementar somente este escopo, entregar checkpoint e parar. Se fase histórica, auditar sem reconstruir. Se bloqueada, documentar sem simular sucesso.

## 06 — Publicação e crescimento orgânico
**Objetivo:** Preparar deploy, domínio, HTTPS, SEO, OG, contatos e revisão jurídica; validar ScanHub e funil mobile; plano orgânico Instagram/Threads/WhatsApp. Publicar somente após autorização específica.

**Aceite:** Smoke tests e rollback; links reais; consentimento; publicação confirmada pelo titular; nenhum gasto automático.

**Execução:** aplicar instruções obrigatórias acima, verificar dependências e autorização, implementar somente este escopo, entregar checkpoint e parar. Se fase histórica, auditar sem reconstruir. Se bloqueada, documentar sem simular sucesso.

## 07 — Meta Marketing API
**Objetivo:** Pesquisar documentação oficial atual, permissões, elegibilidade, custos e limites; propor integração server-side TanStack Start, tokens privados, modo leitura primeiro, orçamento R$100/mês. Não criar anúncios ou cobrar sem autorização específica.

**Aceite:** Permissões e custos comprovados; sandbox/testes; limites e kill switch; ações de escrita desativadas até aceite.

**Execução:** aplicar instruções obrigatórias acima, verificar dependências e autorização, implementar somente este escopo, entregar checkpoint e parar. Se fase histórica, auditar sem reconstruir. Se bloqueada, documentar sem simular sucesso.

## 08 — Inteligência e otimização
**Objetivo:** Usar métricas reais para recomendações explicáveis de campanhas e canais; separar orgânico/pago, atribuição incerta e custo por membro confirmado; sem serviços pagos ou decisões automáticas sem autorização.

**Aceite:** Recomendações rastreáveis, amostra mínima documentada, ausência de dados tratada, controle humano e testes.

**Execução:** aplicar instruções obrigatórias acima, verificar dependências e autorização, implementar somente este escopo, entregar checkpoint e parar. Se fase histórica, auditar sem reconstruir. Se bloqueada, documentar sem simular sucesso.
