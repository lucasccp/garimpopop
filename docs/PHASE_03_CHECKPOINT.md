# Fase 3 — pré-checkpoint

Data do pré-checkpoint: 06/12/2026. **Pré-checkpoint incompleto.** As seções 1 a 9 registram a rodada inicial. A seção 10 registra a estabilização posterior.

## 1. Resumo executivo e recomendação

A especificação substitutiva foi lida integralmente, assim como os 16 documentos existentes. Foram revisados código de autenticação/leitura administrativa, navegação, configuração pública, quatro migrations e schema real.

**GO condicionado para preparação; NO-GO para declarar o pré-checkpoint integralmente validado ou a Fase 3 concluída.** Nenhuma falha crítica foi demonstrada nos testes disponíveis. O bloqueio é ausência de evidência autenticada e de teste efetivo da matriz de permissões, não a existência de um defeito comprovado. Conforme o requisito de não aprovar uma interface pela aparência, a implementação operacional permanece aguardando a conclusão desse pré-requisito.

## 2. Resultado do pré-checkpoint

| Item | Evidência | Resultado |
|---|---|---|
| Conexão oficial | Consultas reais ao Supabase `hkqxsozohsgitbobgkhq` | Confirmada |
| Conta administrativa | Perfil ativo, papel admin, e-mail confirmado e senha definida | Confirmada por leitura; senha não acessada |
| Sessão real do agente | `lovable auth-session --json --self` recusou emissão para Supabase externo | Indisponível |
| Rotas protegidas | Dashboard em seis larguras e outros dez módulos redirecionaram visitante ao login | Aprovado para acesso anônimo |
| Controle de permissões | Middleware, repository, roles separadas e políticas reais revisados; unitários executados | Revisão aprovada; matriz por sessão pendente |
| RLS e grants | 12 tabelas com RLS, sem SELECT anon; analytics/auditoria sem escrita authenticated | Confirmado por catálogo |
| API pública atual | 13 testes HTTP reais bloqueiam tabelas privadas e RPC privilegiado | Aprovado |
| Integridade | Constraints/FKs consultadas e validadas no catálogo; tabelas operacionais vazias | Confirmada estruturalmente; escritas adversariais não testadas |
| Layout administrativo | Login validado; sidebar/dashboard autenticados não acessíveis ao agente | Parcial |
| Landing preservada | Nenhum arquivo público alterado; seis larguras, assets e vitrine conferidos | Aprovado nos estados atuais |
| Credenciais no frontend | Leituras administrativas usam cliente RLS e importam repository somente no handler; nenhum uso do cliente privilegiado nesses módulos | Revisão de código aprovada; não equivale a auditoria de bundle publicado |

O estado informado pelo editor é `/admin/dashboard`; isso não substitui uma validação independente de sessão, leitura e escrita através do painel.

## 3. Testes e evidências

- `bunx vitest run --maxWorkers=2`: **65/65 testes**, dez arquivos; nenhum reprovado ou ignorado.
- `bun run lint`: **zero erros, seis avisos preexistentes** de fast refresh nos componentes UI.
- Compilação automática da plataforma: **build OK às 17:57:35 UTC**. Não executada compilação ou TypeScript manual separado.
- Playwright: **320/375/390/768/1024/1440 px**, sem rolagem horizontal ou erros de execução na landing e login; Popinho carregado e vitrine ilustrativa presente em todas.
- Onze módulos administrativos bloqueados sem sessão, incluindo dashboard.
- Linter Supabase: **um aviso preexistente**, proteção contra senhas vazadas desativada. Não é evidência isolada de falha crítica. Não alterado; confirmar disponibilidade/custo antes de qualquer ativação.
- Screenshots e resultados em `docs/evidence/phase-03-precheck/`; capturas são do estado público e login, nunca de um painel autenticado simulado.

## 4. Estado real do banco

- Zero registros em grupos, snapshots, marketplaces, ofertas, showcase, prova social, campanhas, configurações e analytics.
- Duas linhas de auditoria; perfil e papel do administrador existente preservados.
- Constraints/FKs existentes marcadas como validadas; grupos com histórico possuem referências RESTRICT.
- Helpers de role em schema privado, sem execução anônima; RPC do próprio papel SECURITY INVOKER; triggers de auditoria sem execução direta por anon/authenticated.
- A validação legada de convites ainda aceita outros hosts WhatsApp. A Fase 3 exige `chat.whatsapp.com` exato: mudança pendente, não anunciar conformidade atual.
- As políticas atuais permitem escrita somente a admin ativo; editor é leitura em módulos operacionais. Rascunhos/configurações privados, sem acesso público direto.

## 5. Funcionalidades e módulos

**Implementados nesta rodada:** nenhum novo recurso operacional. Somente inspeção, testes e documentação.

**Ainda existentes:** os 11 módulos de consulta da Fase 2, incluindo Ofertas e Marketplaces. Não foram removidos ou renomeados nesta rodada.

**Fora do novo escopo:** gestão de ofertas/produtos/marketplaces/cupons/afiliados, catálogo e plataforma de afiliados independente. Tabelas comerciais identificadas como legadas, não apagadas.

**Pendentes após pré-checkpoint:** simplificação do painel; grupos; atualização atômica e histórico; seleção centralizada; disponibilidade real; prova social verificada; CMS com rascunho/prévia/publicação; campanhas manuais; orçamento; links UTM; status/contratos de integrações; camada pública segura; novos indicadores e gráficos.

Direcionamento atual é configuração estática, sem grupo registrado. CMS, campanhas graváveis, orçamento e gerador UTM da Fase 3 **não estão disponíveis**. O orçamento inicial solicitado de R$ 100,00 e as regras numéricas do documento ainda não foram aplicados ao aplicativo.

## 6. Arquivos, migrations e estruturas

- Novos documentos: `SCOPE_REVISION.md`, `PROJECT_ROADMAP.md`, este checkpoint; evidências de navegador.
- Documentos atualizados: contexto, regras, status, setup, segurança, modelo, ERD, especificação administrativa e inventário; roadmap de tarefas atualizado.
- Código, layout, estilos, assets, rotas, clientes e banco: **sem alterações nesta rodada**.
- Migrations executadas nesta rodada: **nenhuma**. Quatro existentes revisadas (modelo, helpers privados, grants, associação do administrador).
- Nenhuma estrutura duplicada, tabela apagada, política ampliada ou dado fictício criado.
- Estruturas previstas para reutilização: `whatsapp_groups`, `group_member_snapshots`, `social_proof_events`, `landing_page_settings`, `marketing_campaigns`, `admin_profiles`, `user_roles`, `audit_logs`.
- Estruturas comerciais legadas: `marketplaces`, `featured_offers`, `showcase_products`; dependências em `SCOPE_REVISION.md`.

## 7. Testes não executados, riscos e limitações

- Login/logout/redefinição e painel com sessão real do titular não validados pelo agente; conta com senha definida confirmada apenas por leitura.
- Matriz real admin ativo/editor/inativo/sem perfil, autoelevação, alteração de auditoria, validações e FKs por tentativas de escrita não executadas.
- Nenhum fluxo CRUD/CMS/campanha/orçamento/UTM/público novo testado: não implementado.
- CTAs com convite ativo e prova social real permanecem sem dados de produção.
- SEO dinâmico, contratos da Meta e demais guias detalhados serão documentados com a implementação; não apresentar proposta como recurso entregue.
- Não foram feitas capturas autenticadas nem inseridos dados para preencher estados vazios.
- O banco permanece privado; esta rodada não expõe convites, rascunhos, perfis, campanhas ou dados financeiros.
- Documentos jurídicos/contatos/URL definitiva continuam pendentes para publicação futura.

## 8. Pendências e critério de liberação

Indicar um ambiente controlado **já existente** e um processo seguro para validar as permissões sem inserir usuários ou registros fictícios no banco oficial. Não enviar senhas, links de sessão, tokens ou códigos no chat. Não foi criado outro backend nem pedido acesso privilegiado do proprietário.

Até haver evidência desses testes, manter o pré-checkpoint incompleto e não afirmar segurança integral. O aviso de senhas vazadas deve ser revisado separadamente; não foi usado como justificativa para inventar uma falha crítica.

## 9. Custos e limites de fase

Nenhum serviço contratado, cobrança, anúncio, conexão externa ou publicação. Recursos utilizados: banco existente, execução de testes e navegador de verificação. **Fase 4 não iniciada.**

## 10. Lote 03A — estabilização

07/12/2026 (UTC). **GO condicionado para revisão de 03A no PR #1.** A aprovação integral do pré-checkpoint continua pendente. O comando `RETOMAR` autorizou apenas correções locais independentes.

O HEAD inicial `1201413` acrescentava sete documentos à base auditada `b00d6b4`. A base já continha os primeiros componentes de orçamento, UTM e CMS. O checkpoint histórico da rodada inicial precede essas mudanças. O commit `308cdc9` contém a implementação do lote.

- **UTM:** `UtmLinkManager.tsx` e `utm.ts` geram e copiam no navegador. A prévia acompanha os campos, a URL preserva parâmetros alheios e fragmento, e parâmetros UTM informados substituem duplicatas. O servidor deixou de gravar `cta_click` no gerador e de consultar `analytics_events` no módulo UTM.
- **Campanhas:** `BudgetManager.tsx`, `rules.ts` e `mutations.server.ts` ligam o formulário à função de criação existente e validam datas e valores na interface e no servidor. A consulta de campanhas substitui a lista vazia fixa. No dashboard, `repository.server.ts` e `AdminModulePage.tsx` mostram orçamento planejado e gasto real em reais. Totais ficam indisponíveis se a consulta devolver apenas parte dos registros.
- **CMS:** `CmsPageEditor.tsx` mostra uma prévia local dos textos e informa que salvar e publicar estão indisponíveis. As funções de gravação sequencial foram retiradas. A página pública segue usando sua configuração estática.
- **Navegação:** os endereços administrativos legados de Ofertas e Marketplaces redirecionam ao dashboard sob o layout autenticado. O menu já omitia os dois módulos. As tabelas e a vitrine pública foram preservadas.
- **Ambiente:** a auditoria do `.env` no HEAD inicial e em suas revisões na branch classificou somente chaves publicáveis do Supabase, URLs e IDs de projeto. O arquivo local foi preservado, seu rastreamento foi retirado e `.env.example` foi adicionado sem valores.

### Validações de 03A

| Verificação | Resultado |
|---|---|
| `bun install --frozen-lockfile` | Dependências instaladas pelo lockfile. |
| `NODE_USE_ENV_PROXY=1 bunx vitest run --maxWorkers=2` | 72/72 testes em 11 arquivos, incluindo 13 verificações reais de acesso anônimo ao Supabase. A primeira execução sem proxy falhou por DNS nesses testes. |
| `bun run lint` e ESLint final | 0 erros, 6 avisos preexistentes de Fast Refresh. |
| `bun run build` | Build Nitro aprovado. |
| `node_modules/.bin/tsc --noEmit` | Aprovado. |
| Chromium com Playwright, Vite em desenvolvimento | Landing em 320, 375, 390, 768, 1024 e 1440 px, com CTA ScanHub, sem rolagem horizontal nem erro de execução. Visitante redirecionado ao login nos cinco caminhos testados: ofertas, marketplaces, orçamento, UTM e conteúdo. O `vite preview` procurava `dist/server/server.js`, enquanto o build produz `.output`. |
| ScanHub | A URL pública preservada retornou HTTP 307 para o domínio HTTPS `chat.whatsapp.com`. O convite individual e a entrada no grupo ficaram fora do teste. |
| `git diff --check` | Aprovado. Nenhuma diferença na configuração pública da landing, nos assets, na árvore de rotas gerada ou nas migrations gerenciadas. |

Os formulários foram testados com componentes renderizados e chamada de campanha simulada. Gravação real de campanhas, painel autenticado e matriz RLS com admin/editor/inativo/sem perfil aguardam sessões apropriadas em ambiente controlado. Esta execução não aplicou migrations, não escreveu no Supabase oficial e não publicou a aplicação.

A revisão ocorre no [PR #1](https://github.com/lucasccp/garimpopop/pull/1). Se surgir uma regressão, corrigir na branch de trabalho antes da aprovação, preservando o histórico e mantendo desativada a gravação indevida de métricas. Antes de abrir 03B, obter aceite do 03A, fechar o pré-checkpoint autenticado e receber autorização explícita.

## 11. Lote 03B — gestão inicial de grupos

07/12/2026 (UTC), HEAD inicial `ed1aae4`, código `f4530d6`. O titular confirmou o login no Codespaces, aprovou 03A e autorizou a retomada de 03B, dispensando a matriz RLS com contas de teste por haver apenas uma conta operacional. A matriz permanece sem execução e as políticas vigentes foram preservadas.

**GO condicionado para revisão da gestão de grupos. NO-GO para aceite integral de 03B.** Em `/admin/groups`, o cadastro usa os campos existentes da tabela e começa em espera, sem observação de ocupação atual. A edição passa pelo cliente RLS e exige admin ativo. O arquivamento preserva os registros e o histórico; edições em cima de uma versão desatualizada pedem recarregamento. A ordenação interna usa prioridade e UUID como desempate. A elegibilidade exige grupo ativo, convite oficial, contagem válida de até 24 h e vagas. A leitura pública e o ScanHub seguem como estavam.

- Implementação em `CommunityGroups.tsx`, `community.functions.ts`, `community.ts`, `queries.ts` e na rota administrativa de grupos. Regressão em `community.test.ts`.
- `NODE_USE_ENV_PROXY=1 node_modules/.bin/vitest run --maxWorkers=2`: 75/75 testes em 12 arquivos, incluindo 13 verificações de acesso anônimo e os casos de seleção de grupos.
- `node_modules/.bin/tsc --noEmit` e `node_modules/.bin/vite build`: aprovados. `node_modules/.bin/eslint .`: 0 erros, 6 avisos preexistentes.
- Escritas autenticadas em produção e teste de navegador autenticado ficaram fora desta execução. Nenhuma migration foi aplicada. A operação atômica está proposta em [PHASE_03B_SNAPSHOTS.md](PHASE_03B_SNAPSHOTS.md) para revisão no Lovable. A proposta SQL ainda precisa ser executada e validada em ambiente controlado.
- Para concluir 03B, integrar a operação de snapshots depois de aplicar e validar o contrato, e definir a leitura segura e a publicação de prova social verificada. A seleção interna ainda não controla a distribuição pública. O [PR #1](https://github.com/lucasccp/garimpopop/pull/1) segue em rascunho. 03C aguarda conclusão, aceite e autorização.
