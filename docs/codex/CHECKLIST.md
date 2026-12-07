# Checklist de execução e aceite

## Antes de cada etapa
- [ ] Ler instruções, escopo e estado; conferir HEAD e branch.
- [ ] Confirmar autorização e aceite da etapa anterior.
- [ ] Identificar riscos, dependências, ambiente e custos; preservar dados e assets.
- [ ] Confirmar que nenhuma alteração remota/destrutiva será executada sem autorização.

## 00 — Identidade visual
- [ ] Assets oficiais intactos
- [ ] tokens centralizados
- [ ] inventário atualizado.
- [ ] Evidências registradas e aprovação do titular antes do avanço.

## 01 — Landing page
- [ ] Seis larguras sem overflow
- [ ] CTA válido
- [ ] nenhum dado inventado
- [ ] testes e build.
- [ ] Evidências registradas e aprovação do titular antes do avanço.

## 01_1 — Refinamento
- [ ] Comparação visual e regressão
- [ ] assets e decisões aprovadas preservados.
- [ ] Evidências registradas e aprovação do titular antes do avanço.

## 02 — Supabase e autenticação
- [ ] Matriz de permissões com evidências
- [ ] testes de constraints, autoelevação, auditoria e acesso anônimo
- [ ] bloqueios explicitados.
- [ ] Evidências registradas e aprovação do titular antes do avanço.

## 03A — Estabilização
- [ ] Testes de UTM e formulários
- [ ] nenhum evento falso
- [ ] nenhuma mudança de destino
- [ ] build/lint
- [ ] pré-checkpoint ainda pendente se não validado.
- [ ] Evidências registradas e aprovação do titular antes do avanço.

## 03B — Comunidade
- [ ] CRUD real e RLS
- [ ] snapshots consistentes
- [ ] grupos cheios/pausados e dados vencidos tratados
- [ ] nenhuma entrada inferida de clique.
- [ ] Evidências registradas e aprovação do titular antes do avanço.

## 03C — CMS e marketing
- [ ] Rascunho não afeta publicação
- [ ] rollback/atomicidade testados
- [ ] gasto real separado de orçamento
- [ ] links persistidos sem eventos falsos
- [ ] permissões verificadas.
- [ ] Evidências registradas e aprovação do titular antes do avanço.

## 03D — Homologação Fase 3
- [ ] Todos critérios 03A–C e fase 2 comprovados
- [ ] evidências
- [ ] GO explícito antes da fase 4.
- [ ] Evidências registradas e aprovação do titular antes do avanço.

## 04 — Analytics e conversões
- [ ] Eventos reais e consentimento testados
- [ ] cliques não são membros
- [ ] dados mínimos, sem PII
- [ ] métricas indisponíveis quando sem evidência.
- [ ] Evidências registradas e aprovação do titular antes do avanço.

## 05 — Segurança e homologação
- [ ] Matriz real e regressão
- [ ] riscos críticos resolvidos
- [ ] checklist de lançamento e rollback.
- [ ] Evidências registradas e aprovação do titular antes do avanço.

## 06 — Publicação e crescimento orgânico
- [ ] Smoke tests e rollback
- [ ] links reais
- [ ] consentimento
- [ ] publicação confirmada pelo titular
- [ ] nenhum gasto automático.
- [ ] Evidências registradas e aprovação do titular antes do avanço.

## 07 — Meta Marketing API
- [ ] Permissões e custos comprovados
- [ ] sandbox/testes
- [ ] limites e kill switch
- [ ] ações de escrita desativadas até aceite.
- [ ] Evidências registradas e aprovação do titular antes do avanço.

## 08 — Inteligência e otimização
- [ ] Recomendações rastreáveis, amostra mínima documentada, ausência de dados tratada, controle humano e testes.
- [ ] Evidências registradas e aprovação do titular antes do avanço.

## Checkpoint padrão (copiar para cada etapa)
- [ ] Resumo e escopo efetivamente entregue.
- [ ] Arquivos e commits; mudanças de schema propostas/aplicadas discriminadas.
- [ ] Testes unitários, lint, build, typecheck: comando, resultado e motivo de não execução.
- [ ] Testes reais de navegador e seis larguras quando aplicável; evidências autenticadas quando necessárias.
- [ ] Segurança, privacidade, custos, regressão e rollback.
- [ ] Pendências e riscos; GO, GO condicionado ou NO-GO com justificativa.
- [ ] Atualizar STATE.md, roadmap.md, IMPLEMENTATION_STATUS.md e checkpoint da fase.
- [ ] Commit e PR; sem merge automático; aguardar autorização.

GO condicionado não equivale a aceite integral e não libera etapas dependentes de segurança pendente.
