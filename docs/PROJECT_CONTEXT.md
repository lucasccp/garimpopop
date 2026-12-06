# Project Context

O **Garimpo Pop** é uma plataforma de marketing, divulgação e aquisição de participantes para grupos de ofertas no WhatsApp. A operação de afiliados pertence a uma plataforma independente e não será duplicada ou integrada nesta fase.

- Propósito: facilitar o acesso a ofertas selecionadas, com transparência e praticidade.
- Público: pessoas que desejam comprar melhor em diversas categorias (sem nicho específico).
- Idioma: português do Brasil (`lang="pt-BR"`).
- Stack: TanStack Start (React + Vite), Tailwind CSS v4, shadcn/ui, Lucide Icons; Supabase externo oficial `hkqxsozohsgitbobgkhq` para Auth e banco privado do painel.
- Configuração da página: `src/config/landing.ts` (links, textos, visibilidade, vagas, prova social, ofertas).
- Lojas efetivamente utilizadas, confirmadas pelo usuário: Mercado Livre, Amazon e Shopee. Isso não implica parceria oficial. Logos seguem ocultos até autorização de uso e configuração dos arquivos oficiais.

## Hierarquia prevista pelo manual (para a Fase 1)

Headline clara, Popinho, CTA acima da dobra, benefícios, ofertas e CTA fixo no mobile. A seção de perguntas frequentes foi retirada a pedido do usuário. Prova social apenas com entradas confirmadas e capacidade real; ocultar dados desatualizados; cliques no convite não são entradas.

## Fases

- **Fase 0 — Preparação**: assets, design system, documentação.
- **Fase 0**: aprovada.
- **Fase 1 — Landing page**: aprovação técnica e visual preliminar recebida (ver `PHASE_01_CHECKPOINT.md`).
- **Fase 1.1 — Refinamento**: entregue para aprovação, com pendências registradas em `PHASE_01_1_CHECKPOINT.md`.
- **Fase 2**: autorizada no documento enviado; conexão validada e implementação realizada, com validação autenticada e RLS por sessão pendente. Ver `PHASE_02_CHECKPOINT.md`.
- Identidade e layout público aprovados e congelados; configuração pública continua local nesta fase. FAQ e chamada final independente removidos anteriormente não foram restaurados.
- **Fase 3**: especificação substitutiva recebida e pré-checkpoint realizado parcialmente; implementação operacional aguarda validação autenticada e matriz de permissões em ambiente controlado. Novo roadmap em `PROJECT_ROADMAP.md`, escopo em `SCOPE_REVISION.md`, evidências em `PHASE_03_CHECKPOINT.md`. Não iniciou Fase 4.
