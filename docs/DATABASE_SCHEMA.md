# Modelo de dados — Fase 2

Backend oficial externo: `hkqxsozohsgitbobgkhq`. Schema inicialmente vazio, sem usuários Auth nem buckets Storage. Não se utilizam dados do antigo Cloud ou de outro aplicativo.

## Pré-checkpoint da Fase 3

Schema real revisado em 06/12/2026: 12 tabelas com RLS e grants privados preservados, constraints/FKs validadas no catálogo; quatro migrations existentes (incluindo associação do administrador) revisadas. Conta real ativa com e-mail confirmado e senha definida. Zero registros nas tabelas operacionais/comerciais/configurações/analytics; duas linhas de auditoria. Nenhuma migration ou dado inserido nesta rodada.

`marketplaces`, `featured_offers` e `showcase_products` são legadas para o novo escopo e permanecem intactas; dependências em `SCOPE_REVISION.md`. Convites ainda têm validação legada ampla; hostname exato e novas operações atômicas/CMS/UTM serão implementados somente após liberação do pré-checkpoint.

## Tabelas e contratos

As 11 tabelas do pedido foram criadas, mais `user_roles`, necessária para separar permissões do perfil. Todas são privadas, têm UUID, timestamp com timezone, grants explícitos e RLS.

| Tabela | Campos de domínio | Integridade / índices |
|---|---|---|
| admin_profiles | display_name, is_active | PK referencia Auth; nome 2–120 caracteres; inativo por padrão; **sem role** |
| user_roles | user_id, role | admin/editor; par usuário/papel único; índice user_id |
| whatsapp_groups | name, description, invite_url, operational_capacity, current_members, status, priority, members_updated_at | capacidade > 0; membros ≥ 0; convite oficial HTTPS; status active/paused/full/standby/archived; índice status/prioridade |
| group_member_snapshots | group_id, member_count, recorded_at, source, recorded_by | membros ≥ 0; source manual/authorized_integration; índice grupo/data e autor |
| marketplaces | name, slug, logo_url, website_url, is_active, display_order | slug único; URLs HTTPS; inativo por padrão; índice ativo/ordem |
| featured_offers | marketplace_id, title, description, category, image_url, current_price, previous_price, previous_price_verified, affiliate_url, coupon_code, status, starts_at, expires_at, last_verified_at, display_order | numeric(12,2) em BRL; preços > 0; anterior verificado maior que atual; período válido; URLs HTTPS; status draft/active/expired/archived; índices marketplace/status/período |
| showcase_products | title, category, image_url, is_active, display_order | sem campos de preços, descontos ou afiliados; URL HTTPS ou caminho local; inativo por padrão |
| social_proof_events | group_id, event_type, member_count, occurred_at, source, verification_status, is_visible, created_by | group_join_confirmed/member_count_updated; pending/verified/rejected; somente verificado pode ficar visível; índices grupo/data, visibilidade, autor |
| landing_page_settings | setting_key, setting_value, is_public, updated_by | chave única; JSONB; privado por padrão; índices chave/visibilidade/autor |
| analytics_events | event_name, anonymous_session_id, cta_source, group_id, offer_id, utm_source/medium/campaign/content/term, occurred_at | enum dos cinco eventos previstos; somente leitura por admin; coleta não ativada; índices evento/data, grupo, oferta |
| marketing_campaigns | name, platform, objective, budget, actual_spend, start_date, end_date, status, utm_campaign | numeric(14,2) não negativo; término ≥ início; draft/active/paused/completed/archived; índice status/datas |
| audit_logs | actor_id, action, entity_type, entity_id, metadata | somente leitura admin; índices autor/data e entidade/data |

## Validações e auditoria

Constraints estáticas protegem valores, enums, períodos e relacionamentos. Triggers cuidam de validações temporais: oferta ativa exige verificação não futura, não pode iniciar no futuro nem estar expirada; eventos não podem ultrapassar cinco minutos no futuro. A aplicação reaplica vigência ao consultar ofertas: não há cron ou expiração automática nesta fase.

`set_updated_at` atualiza registros mutáveis. `record_audit_log` registra criação/alteração/exclusão nas tabelas operacionais e de permissões. Metadata contém apenas `source: database_trigger`, sem cópia de payloads, senhas, tokens ou dados pessoais. Actor pode ser nulo nas operações pelo SQL Editor; o registro ainda existe.

Ocupação reutiliza `landing-rules`: dados até 24h, grupo enchendo ≥70%, últimas vagas ≥90%, nenhum convite se cheio; acima da capacidade fica cheio/indisponível para entrada. Não há limite fixo da plataforma. Snapshots não são tratados como novas entradas e cliques não são membros.

## Migrations versionadas

- `20261206170848_84c55752-717b-4f64-9e96-f1c2aa3e3e2c.sql`: modelo, grants, RLS, índices, triggers.
- `20261206170920_dd135983-e504-4db3-bd0b-e542ac4df01e.sql`: helpers em schema privado, RPC invoker e políticas de leitura unificadas.
- `20261206171321_628ab2aa-324b-4f9b-85fe-8bdbe18ecd77.sql`: remove permissões anônimas e grants herdados; restaura apenas operações autorizadas.

Tipos `src/integrations/supabase/types.ts` gerados pelo schema real, nunca editados manualmente. Não foram inseridos dados de demonstração, usuários ou lojas. Não se criaram buckets, integrações, jobs, coleta ou endpoints públicos.
