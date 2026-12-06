# Painel administrativo — Fase 2

## Revisão para a Fase 3

O documento substitutivo autoriza navegação de comunidade, marketing, personalização, integrações e administração, com retirada dos módulos comerciais. Ainda não aplicada: pré-checkpoint autenticado e de permissões permanece incompleto. As rotas e funcionalidades abaixo descrevem a implementação existente, não o CMS ou os CRUDs futuros. Detalhes em `SCOPE_REVISION.md` e `PHASE_03_CHECKPOINT.md`.

## Rotas

Públicas: `/admin/login`, `/admin/reset-password`; `/auth` redireciona ao login administrativo. Privadas: `/admin` redireciona a `/admin/dashboard`; `/admin/dashboard`, `/admin/groups`, `/admin/offers`, `/admin/marketplaces`, `/admin/social-proof`, `/admin/campaigns`, `/admin/analytics`, `/admin/content`, `/admin/settings`, `/admin/users`, `/admin/audit`.

Editor vê dashboard, operação, campanhas e conteúdo da vitrine. Configurações privadas, usuários, auditoria e analytics são exclusivas de admin. Tentativa de acesso não autorizado retorna estado de acesso negado, sem leitura da tabela restrita. Login valida perfil ativo depois da senha; logout remove cache privado. Mensagens em português; sem cadastro público.

Sidebar reutilizável com logo oficial, agrupamento, página ativa, recolher, menu mobile, identificação e logout. Header com breadcrumb e conta. Estados de carregamento, erro, vazio e toasts. Botões usam biblioteca existente e tokens oficiais. Sem novas cores, assets ou fontes.

Dashboard tem 11 KPIs: visitantes, cliques CTA, cliques convite, taxa convite, grupos ativos, membros atuais, vagas, entradas confirmadas, ofertas ativas, investimento, custo por membro. Não calculáveis = traço. Contagens zero somente após consulta real. Ocupação só com dados atualizados e leitura completa (limite de 100; acima disso o total derivado fica indisponível). Ofertas filtradas por verificação/vigência. Sem gráficos simulados. Evolução e resumos preparados como estados vazios, sem CRUD.

Módulos consultam no máximo 20 registros recentes; contagem via count exact. Tabelas privadas não são ligadas à landing. `content` consulta showcase_products para editor; configurações comerciais privadas ficam em settings para admin. Outros textos/visibilidades/SEO permanecem em `src/config/landing.ts` nesta fase.

Camadas enxutas em `src/lib/admin`: regras e contratos Zod, módulos, queries, funções servidor e repository server-only. Componentes em `src/components/admin`; sessão/recovery em hooks. Tipos do banco são gerados.

## Conflitos preservados

O pedido menciona FAQ e CTA final em lista histórica, mas ambos já haviam sido removidos pelo usuário e o layout está congelado: **não foram restaurados**. Campo role foi separado de admin_profiles por segurança: 12 tabelas no total, incluindo as 11 de domínio. Nenhum marketplace ou produto ilustrativo foi inserido no banco; assets e configuração pública permanecem intactos. Sem integrações com Affiliate Intelligence Lite, analytics ou WhatsApp.

## Validação pendente

Administrador real cadastrado, ativo, com e-mail confirmado e senha definida. A navegação autenticada, sidebar mobile, dashboard, loading/erro e logout não puderam ser verificados pelo agente porque a plataforma não emite sessão do Supabase externo. Não se apresentaram mocks como prova de funcionamento. Validação de banco/roles com sessões apropriadas depende de ambiente controlado já existente, sem dados fictícios no banco oficial.
