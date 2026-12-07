# Garimpo Pop — Handoff para Codex (06/12/2026)

Repositório: https://github.com/lucasccp/garimpopop
Branch de trabalho: `codex/retomada-fase-3`
Base inspecionada: `b00d6b4115c8d5326e0cba095fe301679f7161ea`

## Fonte de verdade e estado

Ler, nesta ordem: `AGENTS.md`, `docs/PHASE_03_CHECKPOINT.md`, `docs/SCOPE_REVISION.md`, `docs/SECURITY_MODEL.md`, `docs/PHASE_02_CHECKPOINT.md`, `roadmap.md`, `docs/PROJECT_ROADMAP.md` e o código real.

- Fases 0, 1 e 1.1: implementadas; visual Modern Premium e Popinho devem ser preservados.
- Fase 2: schema, RLS, login por e-mail/senha, rotas administrativas e shell criados; **aceite de segurança pendente**, sobretudo testes reais de login e matriz RLS (admin/editor/inativo/sem perfil).
- Fase 3: **iniciada parcialmente, NÃO concluída**. O checkpoint de pré-validação ainda registra NO-GO para aceite completo. Depois do checkpoint houve commits de UI da Fase 3, que precisam ser reconciliados com a documentação.
- Backend externo indicado nos docs: Supabase ref `hkqxsozohsgitbobgkhq`. **Não criar outro projeto e não divulgar segredos.**
- Operação de afiliados, ofertas, marketplace, preços, cupons e distribuição ocorrem em **outra plataforma**, fora do escopo desta landing.
- Meta Marketing API: fase 7, **não integrar nem criar anúncios agora**. Analytics/Pixel: fase 4, não disparar eventos fictícios.

## Auditoria de código (observações concretas)

1. `src/config/landing.ts` aponta `links.whatsappGroup` para `https://www.scanhubapp.com.br/g/garimpopop`. Trata-se de **link intermediário aprovado no código recente**, não de convite direto `chat.whatsapp.com`. Diferenciar *destino de CTA público* de *convite oficial de grupo cadastrado*. Antes de trocar o URL ou proibir o domínio intermediário, validar seu fluxo e consentimento; não sobrescrever o link por regra antiga. `src/lib/landing-rules.ts` aceita hostnames `chat.whatsapp.com`, `wa.me`, `whatsapp.com`, `scanhubapp.com.br`, enquanto o checkpoint menciona restrição futura — reconciliar deliberadamente e testar.
2. `src/routes/index.tsx` consome `landingConfig` estático; **a landing ainda não consome CMS/grupos do Supabase**. `src/components/landing/WhatsAppCTA.tsx` também usa o link estático. Evitar afirmar que publicar pelo CMS já altera a página pública.
3. `src/lib/admin/mutations.server.ts`: `createUtmLinkMutation` insere em `analytics_events` um evento `cta_click` **ao salvar um link**, o que falsearia métricas e provavelmente falha nas políticas de escrita atuais. Retirar essa associação; links UTM são configurações, não cliques. Usar storage próprio apropriado depois de aprovar mudança de schema, ou oferecer geração/cópia local até lá.
4. `src/components/admin/UtmLinkManager.tsx`: `buildUrl` concatena parâmetros e pode **duplicar UTMs existentes**; a renderização usa `form.getValues()` sem assinatura reativa, podendo não atualizar o preview durante a digitação. Utilizar `URL` e `searchParams.set` com `useWatch`, cobrir com testes.
5. `src/lib/admin/mutations.server.ts`: CMS `saveLandingSettingsMutation` e `publishLandingSettingsMutation` fazem `upsert` por chave, sequencial, sem transação; `is_public` não implementa adequadamente *draft* separado de *published*. Interrupção pode resultar em publicação parcial; valores publicados ainda não alimentam a landing. Projetar mecanismo atômico com rollback/versionamento mínimo e leitura pública segura. **Não alterar DB sem procedimento autorizado.**
6. `src/components/admin/CmsPageEditor.tsx` usa valores default locais, estado `draft/published` apenas em memória, e oferece prévia parcial; status visual não comprova estado persistido.
7. `src/components/admin/BudgetManager.tsx`: formulário contém `Input type=number` sem conversão explícita para number sob Zod `z.number()`; validar coerção, campos obrigatórios e callback. Possível botão `Form onSubmit` mal conectado: testar em navegador real. Lista atual diz “Em memória” mas mutation tenta persistir em Supabase; alinhar UX. Campo budget de campanha não equivale a **teto mensal efetivo** ou cobrança Meta.
8. `src/lib/admin/repository.server.ts`: rótulo “Investimento em campanhas” usa soma de **budget**, enquanto gasto real é separado; deixar claro no dashboard. `utm` consulta `analytics_events`, herança indevida da associação acima.
9. `src/components/admin/AdminModulePage.tsx` só oferece interfaces específicas para `budget`, `utm`, `content`; grupos e prova social ainda são telas de consulta, sem CRUD. Navegação contém módulos comerciais legados em `src/routes/_authenticated/admin/`; não fazer exclusões destrutivas de DB.
10. `AGENTS.md` tem um bloco Lovable: **não editar `supabase/migrations` ou `drizzle/` por fora** enquanto a integração gerenciada estiver ativa. Para mudanças de schema, produzir SQL revisável em documento/PR e confirmar caminho seguro de aplicação, sem tocar nos diretórios gerenciados ou executar migrations remotamente sem autorização.
11. Raiz possui arquivo `.env` versionado e repositório GitHub **público**; não reproduzir valores. Auditar se só contém publishable/public keys ou se contém segredos. Adicionar `.env` ao `.gitignore` e oferecer exemplo sem segredos. Se houver credencial privada comprometida, recomendar rotação e limpeza de histórico com procedimento coordenado; **não reescrever histórico Lovable** sem aprovação.
12. Não assumir que o último checkpoint reflete os últimos commits. A versão atual contém `BudgetManager`, `UtmLinkManager`, `CmsPageEditor` e `mutations.server.ts`, não devidamente registrados no checkpoint.

## Objetivo da continuação

Construir apenas **landing de divulgação / aquisição** e painel de marketing, usando a stack real **TanStack Start / React 19 / Tailwind v4 / Supabase** (não reescrever para outra stack).

Prioridade sugerida:

### Lote A — Estabilização sem alterar banco
- Auditar segurança de `.env` sem imprimir secrets; corrigir tracking falso de UTM; corrigir geração reativa e idempotente de URLs.
- Validar flows reais e invariantes do link público intermediário; preservar conversão atual.
- Revisar formulários de campanhas e CMS; corrigir estados enganadores. Onde não houver backend completo, identificar “indisponível” em vez de simular sucesso.
- Refatorar navegação comercial legada com cuidado, sem alterar identidade visual.
- Adicionar testes e documentação atualizada.

### Lote B — Comunidade
- CRUD protegido de grupos WhatsApp, atualização atômica de membros e snapshots, seleção determinística e CTA público seguro, seguindo checagem real de status/freshness/limites.
- Não substituir automaticamente o redirecionador ScanHub por convites individuais sem validação e autorização.
- Prova social apenas eventos reais, verificados e recentes.

### Lote C — CMS e marketing
- CMS com versionamento mínimo e publicação atômica, leitura pública segura, fallback institucional e sem preços/ofertas.
- Campanhas manuais, orçamento planejado R$100/mês, gastos reais separados, links UTMs persistidos corretamente (não eventos).
- Dashboard com indicadores reais e indisponibilidade honesta para analytics ainda não implementado.

### Lote D — QA e documentação
- Testar `bunx vitest run --maxWorkers=2`, `bun run lint`, `bun run build`, fluxos admin e larguras 320/375/390/768/1024/1440.
- Testar RLS com sessões próprias em **ambiente controlado**, sem contas fictícias no DB de produção; sem pedir credenciais no chat.
- Atualizar `docs/PHASE_03_CHECKPOINT.md`, `docs/IMPLEMENTATION_STATUS.md` e `roadmap.md` com evidências do que realmente passou.
- Não publicar, não contratar serviços, não criar anúncios, não ligar Meta API/Pixel/GA4/Clarity e não fazer merge automático.

## Regras para execução Codex

1. Começar pelo Lote A em branch `codex/retomada-fase-3`. Inspecionar todos os arquivos e diferenças antes de editar.
2. Alterações pequenas, testes por etapa, commits descritivos, abrir PR para revisão; deixar `main` intacta.
3. Respeitar `AGENTS.md` e os arquivos gerados, especialmente restrições de migrations.
4. Não acessar nem compartilhar senhas ou tokens, não rodar ações remotas no Supabase de produção, não reescrever histórico.
5. Quando faltarem dados externos para provar um critério, reportar **GO condicionado** e oferecer teste manual seguro ao titular, sem paralisar correções locais independentes.
6. Entrega de cada lote: resumo, arquivos alterados, validações reais, pendências, riscos e próximo passo.

## Comando inicial recomendado para Codex

> Leia `AGENTS.md` e `docs/CODEX_HANDOFF_PHASE3.md`. Audite o HEAD atual frente ao checkpoint da Fase 3 e implemente **somente o Lote A**, sem alterar schema remoto, arquivos de migrations gerenciadas ou URL de convite. Antes de editar, liste achados com evidências por arquivo. Faça correções pequenas com testes; atualize documentos; crie PR em vez de merge. Nunca publique nem crie anúncios.
