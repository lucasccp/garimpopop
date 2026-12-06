# Ambiente — Fase 2

Backend externo oficial: projeto conectado pela integração nativa Supabase, ref `hkqxsozohsgitbobgkhq`, organização `kofvothfiogsjfgoqpqv` (ID da organização não é ID do projeto). O nome formal do projeto na ferramenta de conexão aparece como projeto do proprietário; o nome “Garimpo Pop” foi informado pelo usuário, não revalidado pela Management API.

`.env`, cliente gerado e `supabase/config.toml` apontam ao mesmo ref. `SUPABASE_URL` do servidor corresponde à URL do cliente; variáveis server e browser estão presentes. Auth settings retornou HTTP 200 e autenticação por e-mail está habilitada. Schema não tinha tabelas, usuários ou buckets antes da implementação.

| Variável | Onde usar |
|---|---|
| VITE_SUPABASE_URL | navegador, pública |
| VITE_SUPABASE_PUBLISHABLE_KEY | navegador, pública |
| VITE_SUPABASE_PROJECT_ID | navegador, identificador público |
| SUPABASE_URL | servidor, leitura dentro de handlers/middleware |
| SUPABASE_PUBLISHABLE_KEY | servidor, cliente RLS autenticado |
| SUPABASE_SERVICE_ROLE_KEY | somente servidor, nunca frontend |
| SUPABASE_PROJECT_ID | servidor |

Nenhum valor secreto deve aparecer em docs, logs ou commits. Não duplicar clientes. `src/start.ts` preserva o bearer attacher e proteção CSRF existentes. Runtime server segue TanStack Start e Worker; sem dependências Node para lógica de servidor.

## Cloud e custos

Estado informado pela plataforma: Supabase externo conectado; nenhum backend Cloud ativo disponível nesta conexão. Configuração antiga do Cloud não é usada pelo aplicativo. Não há ferramenta neste contexto para inventariar recursos órfãos de hospedagem do antigo Cloud; nenhuma exclusão realizada. Não ativar Cloud novamente, criar outro banco, compartilhar credenciais ou usar backend do Affiliate Intelligence Lite.

Sem publicação, contratação, API paga, analytics externo, cron, Realtime ou Storage novos. Recursos do plano existente têm limites; não se presume gratuidade ilimitada.

## Verificação

A plataforma executa compilação e TypeScript automaticamente. Testes: `bunx vitest run --maxWorkers=2`. Lint: `bunx eslint .`. Formatação de arquivos gerados Supabase é excluída apenas da regra Prettier; regras semânticas permanecem ativas porque o gerador não segue a formatação do projeto e os arquivos não podem ser editados manualmente.
