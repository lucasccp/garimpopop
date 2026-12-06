# Segurança — Fase 2

## Fronteiras

- Rotas privadas em `_authenticated`, `ssr: false`: sessão verificada via Supabase Auth; login e recuperação são públicos.
- Todas as leituras do painel passam por `createServerFn` + `requireSupabaseAuth`, bearer gerenciado em `src/start.ts`; repository revalida usuário com `getUser()` e perfil ativo.
- Cliente do servidor é o cliente RLS do usuário, **não service_role**. Não há import de cliente privilegiado nos módulos do painel.
- Papéis vivem em `user_roles`, não no perfil, storage local ou metadata editável. Primeiro admin exige associação manual segura.
- Helpers `private.has_active_role` e `private.has_role` ficam fora da API pública. Apenas o helper necessário às políticas é executável por authenticated. `get_my_admin_role` é SECURITY INVOKER e limitado ao próprio usuário pelas políticas.
- Desativar `admin_profiles.is_active` bloqueia leituras já na próxima chamada, mesmo com token válido. Query cache é removido no logout e identidade é reconsultada na navegação; dados não recebem cache público.
- Schema privado não deve ser adicionado à lista de exposed schemas do Supabase.

## Matriz de acesso

Todas as tabelas têm RLS; visitante não tem grants. Usuário sem perfil ativo e admin/editor inativo não recebem acesso.

| Tabela | Admin ativo | Editor ativo | Anônimo / sem perfil / inativo |
|---|---|---|---|
| admin_profiles | consultar/criar/alterar/excluir | consultar apenas seu perfil ativo | nenhum |
| user_roles | consultar/criar/alterar/excluir | consultar apenas seus papéis ativos | nenhum |
| whatsapp_groups | consultar/criar/alterar/excluir | consultar | nenhum |
| group_member_snapshots | consultar/criar/alterar/excluir | consultar | nenhum |
| marketplaces | consultar/criar/alterar/excluir | consultar | nenhum |
| featured_offers | consultar/criar/alterar/excluir | consultar | nenhum |
| showcase_products | consultar/criar/alterar/excluir | consultar | nenhum |
| social_proof_events | consultar/criar/alterar/excluir | consultar | nenhum |
| landing_page_settings | consultar/criar/alterar/excluir | nenhum | nenhum |
| marketing_campaigns | consultar/criar/alterar/excluir | consultar | nenhum |
| analytics_events | consultar | nenhum | nenhum |
| audit_logs | consultar | nenhum | nenhum |

Políticas de escrita são preparação para Fase 3; não há CRUD de interface nesta fase. Analytics não permite escrita authenticated nem anônima. Audit é produzido por trigger definer com search_path seguro e execute revogado para visitantes/usuários. Nenhuma interface concede papel ou inicia cadastro público.

## Evidências e limites

Linter Supabase após correções: nenhum alerta. Testes HTTP reais bloquearam leitura anônima das 12 tabelas e RPC privado; testes unitários cobrem servidor, roles, inativo e sessão inválida. Isso **não substitui teste RLS com sessões reais** de admin/editor/sem perfil/inativo.

No pré-checkpoint da Fase 3, a conta real possui e-mail confirmado, senha definida, perfil ativo e papel admin. Não se criaram usuários de teste. A plataforma não emite sessões para este Supabase externo. Login/logout e painel com sessão real independente, expiração, alteração de papel em sessão e tentativas de escrita/autoelevação/auditoria continuam pendentes em ambiente controlado. Não declarar aprovação integral de segurança até esses testes.

Não armazenar segredos em settings ou metadata. JSONB e texto genérico não garantem prevenção automática de dados pessoais: os contratos de escrita da Fase 3 deverão usar allowlists e validação. Não ativar analytics ou social proof sem fonte confiável. Storage não configurado nem exposto nesta fase.
