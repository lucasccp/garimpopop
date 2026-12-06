# Revisão de escopo — Fase 3

Especificação substitutiva recebida em 06/12/2026: gestão de divulgação, aquisição e preparação para Meta Ads. Este documento registra o escopo aprovado para implementação, não funcionalidades já entregues.

## Responsabilidade

Garimpo Pop divulga a comunidade e direciona visitantes aos grupos de WhatsApp. Captura de produtos, gestão de ofertas, links de afiliados e distribuição de promoções pertencem a uma plataforma independente, que não será integrada nesta fase.

## Mudanças previstas

- Retirar Ofertas e Marketplaces da navegação e suas dependências operacionais públicas; preservar a vitrine ilustrativa, imagens e aviso aprovado.
- Reutilizar grupos, snapshots, eventos verificados, configurações publicadas/rascunhos e campanhas.
- Implementar histórico atômico, direcionamento centralizado, CMS, orçamento manual, links UTM e dashboard com dados reais.
- Integrações exibem apenas status/fase: Analytics, Clarity e Pixel na Fase 4; Meta Marketing API na Fase 7.
- Não restaurar automaticamente FAQ ou CTA final independente: editor pode preparar controles, mas o layout aprovado e as seções removidas permanecem preservados até configuração explícita.

## Estruturas comerciais identificadas

`marketplaces`, `featured_offers` e `showcase_products`: zero registros na consulta real. São legadas para o novo escopo, não apagadas. `featured_offers` referencia `marketplaces`; `analytics_events.offer_id` referencia `featured_offers`. A vitrine pública usa a configuração local aprovada, não `showcase_products`.

Dependências existentes: módulos e rotas comerciais, dashboard consultando ofertas, conteúdo consultando `showcase_products`, rota pública com `MarketplaceStrip` e `FeaturedOffers`. Ainda não removidas, pois a implementação operacional aguarda conclusão do pré-checkpoint.

## Restrições

Nenhum DROP, migração destrutiva, dado fictício, outro backend, cobrança, integração externa, anúncio real, publicação ou início da Fase 4. Campos e controles ainda não implementados não podem ser anunciados como disponíveis.

## Divergência técnica do documento

O guia futuro de Meta solicita Supabase Edge Functions. Nesta stack, a proposta deverá utilizar funções/rotas de servidor do TanStack Start; não implementar Edge Functions nesta fase. A decisão final e as permissões externas ficam para a Fase 7.

## Situação

Somente auditoria e documentação realizadas nesta rodada. A Fase 3 não está concluída; pendências e evidências em `PHASE_03_CHECKPOINT.md`.