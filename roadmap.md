# Fase 2 — Supabase, autenticação e painel administrativo

## Conta administradora e validação solicitadas
- [x] Identificar a conta Google indicada pelo usuário e verificar provedor, usuários e políticas existentes.
- [x] Criar a conta real por convite Supabase Auth e associar perfil ativo/papel admin protegido; associação confirmada por leitura, sem senha padrão.
- [ ] Validar login Google — bloqueio: provedor Google desabilitado; configuração do cliente OAuth pelo proprietário necessária.
- [ ] Validar diagnóstico no painel com sessão real — bloqueio: autenticação externa exige acesso da própria conta; não solicitar senha/códigos Google.

## Diagnóstico do login Google por IA
- [x] Adicionar formulário em Configurações, SDK oficial e autorização administrativa no servidor.
- [x] Executar regressão (77 testes), chamada real de IA e atualizar documentação; bloqueio de visitantes verificado em 320/619/1440 px.
- [ ] Validar envio e leitura no painel com sessão real — bloqueio: Supabase externo não permite gerar sessão de teste pela plataforma.

## Login Google solicitado
- [x] Adicionar botão Google e retorno público, preservando perfil ativo e autorização do servidor.
- [x] Validar regressão, estados de erro e documentar ativação no Supabase externo: 62 testes, lint sem erros, build OK e navegador em 320/619/1440 px.
- [ ] Validar login Google real — bloqueio: provedor Google desabilitado no Supabase e conta administrativa real necessária.

- [x] Validar conexão com o Supabase externo `hkqxsozohsgitbobgkhq`, schema vazio e variáveis presentes.
- [x] Criar modelo de dados, relacionamentos, constraints, índices, auditoria e RLS.
- [x] Implementar autenticação administrativa, recuperação de senha e rotas protegidas.
- [x] Criar layout responsivo, dashboard com dados reais e estados vazios dos módulos.
- [x] Adicionar serviços, validações e testes de regras e segurança.
- [x] Executar regressão da landing, testes, TypeScript, lint, build e navegador sem sessão.
- [x] Atualizar documentação e entregar checkpoint; não iniciar Fase 3 nem publicar.
- [ ] Validar login/logout, recuperação e painel com conta administrativa real — bloqueio: conta criada por convite, confirmação e autenticação do proprietário pendentes.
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
