# Growth 01 — Infraestrutura de rastreamento

- [x] Receber ID real 2987530111639752 e implementar um único Pixel: PageView por carregamento e Lead somente nos cliques voluntários dos CTAs do grupo, sem preview/iframe.
- [ ] Finalizar escolha de consentimento e verificar no site publicado — aguarda resposta sobre aviso; publicação não autorizada e recebimento na Meta não verificado.
- [x] Ler a especificação Growth Center e registrar o novo escopo.
- [x] Inspecionar landing, consentimento, analytics, configurações administrativas, schema e erros atuais.
- [x] Restabelecer a compilação do painel e a compatibilidade dos módulos existentes; 52 testes internos aprovados e verificação pública no navegador.
- [ ] Implementar configurações de marketing com acesso administrativo e orçamento inicial de R$ 100.
- [ ] Implementar consentimento, Meta Pixel condicional e eventos sem duplicidade.
- [ ] Implementar UTMs, classificação de origem e rastreamento interno autorizado.
- [ ] Adicionar diagnóstico com dados reais, testes, documentação e checkpoint.
- [ ] Preservar landing, links existentes, autenticação, permissões e demais fases; não avançar para Growth 02.

# Fase 3 — Gestão de divulgação e aquisição

- [x] Ler a especificação substitutiva e os documentos das fases anteriores.
- [x] Inspecionar conexão, conta administradora, schema, grants, RLS e código de autenticação.
- [x] Executar testes críticos existentes (65 aprovados) e lint (sem erros).
- [ ] Concluir pré-checkpoint autenticado e matriz de permissões — bloqueio: sessão do Supabase externo indisponível ao agente; ambiente controlado sem dados fictícios no banco oficial ainda não indicado.
- [ ] Simplificar navegação e dependências comerciais — aguarda liberação do pré-checkpoint.
- [ ] Implementar grupos, histórico atômico, direcionamento e disponibilidade — aguarda liberação do pré-checkpoint.
- [ ] Implementar prova social verificada, CMS e leitura pública restrita — aguarda liberação do pré-checkpoint.
- [ ] Implementar campanhas, orçamento e links UTM — aguarda liberação do pré-checkpoint.
- [ ] Preparar contratos e status de integrações futuras, atualizar dashboard — aguarda liberação do pré-checkpoint.
- [ ] Validar segurança, auditoria, seis larguras e fluxos autenticados; completar guias e checkpoint final — aguarda ambiente de validação e implementação.
- Não iniciar Fase 4, publicar, criar anúncios ou contratar serviços.

# Fase 2 — Supabase, autenticação e painel administrativo

## Remoção do Google e acesso por e-mail/senha
- [x] Corrigir criação de senha após convite e sessão restaurada; 25 testes aprovados, lint sem erros e visitante bloqueado; validação com sessão real depende do titular.
- [x] Confirmar que a conta indicada já possui perfil ativo e papel admin; não criar duplicata.
- [x] Remover login Google, callback e diagnóstico de IA associado; manter login por e-mail/senha.
- [x] Validar regressão (59 testes), lint sem erros, compilação automática e login/recuperação em 320/619/1440 px; callback Google retorna 404.
- [x] Confirmar que a conta real está ativa, com e-mail confirmado e senha definida por seu titular; primeira validação independente do painel ainda pendente.

- [x] Validar conexão com o Supabase externo `hkqxsozohsgitbobgkhq`, schema vazio e variáveis presentes.
- [x] Criar modelo de dados, relacionamentos, constraints, índices, auditoria e RLS.
- [x] Implementar autenticação administrativa, recuperação de senha e rotas protegidas.
- [x] Criar layout responsivo, dashboard com dados reais e estados vazios dos módulos.
- [x] Adicionar serviços, validações e testes de regras e segurança.
- [x] Executar regressão da landing, testes, TypeScript, lint, build e navegador sem sessão.
- [x] Atualizar documentação e entregar checkpoint; não iniciar Fase 3 nem publicar.
- [ ] Validar login/logout, recuperação e painel com conta administrativa real — bloqueio: sessão externa indisponível ao agente; conta ativa e senha definida confirmadas por consulta, não por login independente.
- [ ] Validar constraints/FKs e RLS com admin/editor/inativo/sem perfil em ambiente controlado — bloqueio: ambiente e sessões apropriadas não fornecidos; sem autorização para usuários de teste em produção.

# Fase 1.1 — Refinamento

- [x] Refinar textos, espaçamento mobile, categorias e ordem das seções.
- [x] Preparar marketplaces condicionais e grade de quatro a seis ofertas.
- [x] Corrigir apresentação das poses sem alterar originais; registrar limites.
- [x] Validar acessibilidade, testes, lint e seis larguras; entregar capturas.
- [x] Atualizar documentação e checkpoint; não iniciar Fase 2 nem publicar.

- [x] Pesquisar fontes oficiais dos logos.
- [x] Registrar lojas utilizadas: Mercado Livre, Amazon e Shopee, confirmadas pelo usuário.
- [x] Logos: decisão do usuário é manter ocultos. Nenhuma loja ativada com logo; faixa continua oculta.
- [x] Substituir pose compras pela nova versão oficial recebida, preservando o arquivo sem reconstrução.
- [x] Organizar e catalogar a pose oficial com celular, sem alterar outras seções.
- [x] Retirar a seção de perguntas frequentes da página, a pedido do usuário.

## Ajustes inspirados nos prints

- [x] Compactar o topo e reduzir espaçamentos no celular, preservando textos comerciais e identidade.
- [x] Preparar cartões com imagem quadrada e duas colunas no celular.
- [x] Usuário autorizou simulações: vitrine com quatro produtos ilustrativos, sem preços ou links de compra.
- [x] Retirar os avisos de ilustração da vitrine a pedido do usuário, preservando fotos, nomes e categorias.
- [x] Vitrine validada em 320/390/1188 px: quatro imagens carregadas, sem links de compra, overflow ou erros; 18 testes aprovados.
- [x] Conferir a página em 320/390/768/836/1440 px, sem overflow ou erros; 17 testes aprovados.
- [x] Reequilibrar a chamada final do print: faixa clara sem painel arredondado, alinhamento uniforme e Popinho proporcional.
- [x] Remover a chamada final repetida a pedido do usuário; manter apresentação do Popinho e rodapé.
- [x] Separar categorias e rodapé com a apresentação do Popinho em fundo claro, mantendo a alternância entre seções.
- [x] Deixar a chamada final mais agressiva: fecho com headline de perda, apoio e botão de peso; cópias mortas da antiga seção final removidas da configuração.
