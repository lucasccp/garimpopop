# Implementation Status

## Fase 3B — gestão inicial de grupos (07/12/2026)

A conta administrativa permite cadastrar grupos em espera, editar capacidade e prioridade, pausar e arquivar. O painel indica o primeiro grupo elegível a partir de convites oficiais e ocupação recente. O histórico atômico e a prova social pública permanecem pendentes. A proposta SQL de snapshots está em [PHASE_03B_SNAPSHOTS.md](PHASE_03B_SNAPSHOTS.md). O titular aprovou o 03A e dispensou a matriz RLS com contas de teste para esta retomada.

## Fase 3A — estabilização (07/12/2026)

Gerador UTM reativo no navegador, com substituição de parâmetros existentes e sem leitura ou gravação de eventos. O formulário de orçamento valida valores e datas, e passa pela função de campanha existente. O dashboard diferencia orçamento planejado de gasto registrado. O CMS oferece prévia local e informa que salvar e publicar estão indisponíveis. Endereços administrativos legados redirecionam ao dashboard sob o layout autenticado. O CTA continua direcionando ao ScanHub.

GO condicionado para revisão no PR #1. A validação autenticada da Fase 2 e do pré-checkpoint permanece pendente em ambiente controlado. Evidências e escopo no [checkpoint](PHASE_03_CHECKPOINT.md#10-lote-03a--estabilização).

## Fase 3 — pré-checkpoint incompleto (06/12/2026)

- Documento substitutivo lido integralmente; 16 documentos existentes, código relevante, quatro migrations, schema/grants/RLS reais revisados.
- Conta `Lucasccp.lins@gmail.com`: e-mail confirmado, perfil ativo, papel admin e senha definida por seu titular. Estado verificado sem acessar a senha.
- 65/65 testes, dez arquivos, incluindo 13 verificações HTTP reais; lint zero erros e seis avisos existentes; compilação automática OK às 17:57:35 UTC.
- Navegador nas seis larguras exigidas: landing/login sem overflow ou erro; assets e vitrine preservados; onze módulos bloqueados para visitantes.
- Linter Supabase: um aviso preexistente de proteção contra senhas vazadas desativada. Não alterado; não classificado como falha crítica comprovada.
- Bloqueio: agente não consegue emitir sessão do Supabase externo; matriz real admin/editor/inativo/sem perfil, escritas adversariais e painel autenticado independentes ainda não validados. Precisa de ambiente controlado já existente sem dados fictícios no banco oficial.
- Nenhuma funcionalidade operacional nova, migration ou alteração de landing/banco nesta rodada. Novo escopo e roadmap documentados, tabelas comerciais legadas identificadas e preservadas. **Fase 3 não concluída; Fase 4 não iniciada.**
- Pré-checkpoint e critérios em `PHASE_03_CHECKPOINT.md`; escopo em `SCOPE_REVISION.md`; roadmap em `PROJECT_ROADMAP.md`.

## Fase 0 — Preparação do projeto: aprovada (com ressalvas não bloqueantes)

- [x] Assets oficiais organizados em `public/assets/` (ver `ASSETS_INVENTORY.md`)
- [x] Favicon oficial aplicado (`public/favicon.png`); favicon padrão removido
- [x] Design tokens Modern Premium em `src/styles.css`
- [x] Fontes Manrope (700, 800) e Inter (400, 500, 600) carregadas via Google Fonts em `src/routes/__root.tsx`
- [x] Título, descrição e idioma `pt-BR` definidos
- [x] Documentação criada em `docs/`

## Decisões

- Destino dos assets: `public/assets/` conforme pedido (servidos como arquivos estáticos).
- Logo branco mantido como `logo-white.png` (original recebido em PNG).
- Folha de poses mantida inteira em `mascot/poses/poses-sheet.png` (sem recorte para preservar qualidade).
- Cores convertidas de HEX para oklch nos tokens (equivalência anotada em comentário).
- Raio base 14 px; sombras com tom floresta em baixa opacidade.

## Pendências

- Assets faltantes listados em `ASSETS_INVENTORY.md`.

## Fase 1 — Landing page: aprovação técnica e visual preliminar recebida

- [x] 14 blocos da página implementados (ver `LANDING_PAGE_SPEC.md`)
- [x] Configuração central em `src/config/landing.ts`; regras em `src/lib/landing-rules.ts`; analytics desacoplado
- [x] Estados sem link, sem ofertas, sem vagas e sem eventos tratados
- [x] Páginas legais em rascunho (`/privacidade`, `/termos`, `/afiliados`)
- [x] Pré-visualização de estados em `/dev/estados` (somente desenvolvimento)
- Detalhes, testes e pendências: `PHASE_01_CHECKPOINT.md`

## Fase 1.1 — Refinamento visual e conversão: entregue para aprovação

- [x] Textos do topo ajustados; headline e identidade preservadas.
- [x] Espaçamentos mobile reduzidos em cerca de 20–30%; CTA principal na primeira tela.
- [x] Categorias em duas colunas até 1023 px e cinco a partir de 1024 px; nova ordem das seções.
- [x] MarketplaceStrip preparado, oculto sem lojas confirmadas e logos oficiais.
- [x] Grades de quatro e seis ofertas preparadas; público permanece sem ofertas fictícias.
- [x] Resíduos das poses de apresentação/investigação ocultados apenas na exibição; originais intactos.
- [x] Pose de compras afastada das bordas do painel e substituída pela nova versão oficial `pose_compras-2.png`, recebida em 06/12/2026; sem reconstrução ou edição do PNG.
- [x] Pose oficial com celular recebida, organizada e catalogada como reserva, sem alterar outras seções.
- [x] Contraste, foco, toque, rodapé e notificações validados.
- [x] 16 testes aprovados; seis larguras solicitadas + 753 px; compilação da plataforma OK.
- [x] Dois avisos da landing corrigidos; seis avisos preexistentes da biblioteca UI mantidos sem suprimir regras.
- [x] Lojas utilizadas confirmadas pelo usuário e registradas: Mercado Livre, Amazon e Shopee.
- [x] Pesquisa de fontes oficiais de logos e orientações de marca realizada a pedido.
- [x] Logos mantidos ocultos por decisão do usuário; três lojas configuradas com `used: true`, `active: false` e logo vazio. Nenhum download ou ativação.
- [x] Seção de perguntas frequentes retirada da página a pedido do usuário (06/12/2026); o componente e o evento de analytics correspondente foram removidos.
- Checkpoint e limitações: `PHASE_01_1_CHECKPOINT.md`.

## Ajustes inspirados nos prints (06/12/2026)

- [x] Topo mais compacto, com headline em duas linhas a partir de 768 px e Popinho menor no celular.
- [x] Espaçamentos entre seções reduzidos de 48 para 36 px no celular; textos comerciais existentes preservados.
- [x] Cartões de ofertas preparados em duas colunas no celular, fotos quadradas e conteúdo adaptado a telas pequenas.
- [x] Usuário autorizou simulações: vitrine pública separada com Air Fryer, Fone Bluetooth, Parafusadeira e Robô aspirador, imagens geradas; avisos de exemplo ilustrativo retirados a pedido. Sem preços, selo de verificação ou links de compra.
- [x] Verificação em 320/390/768/836/1440 px sem rolagem horizontal ou erros; 17 testes aprovados. Em 390 px, altura do topo passou de 827 para 713 px.
- [x] Vitrine ilustrativa conferida em 320/390/1188 px; quatro imagens carregadas, sem erros ou rolagem horizontal; 18 testes aprovados.
- Perguntas frequentes e logos de marketplaces continuam ocultos; nenhuma nova fase iniciada.
- [x] Chamada final reequilibrada após feedback: faixa clara sem painel escuro arredondado ou marca decorativa repetida; conteúdo centralizado no celular e duas colunas no computador, com Popinho proporcional e inteiro.
- [x] Chamada final removida posteriormente a pedido do usuário por repetição; a apresentação do Popinho agora é seguida diretamente pelo rodapé.
- [x] Transição das seções finais ajustada: categorias em floresta, apresentação do Popinho em fundo claro e rodapé em floresta; textos e botão adaptados aos tokens de contraste do fundo claro.
- [x] Chamada final deixada mais agressiva a pedido do usuário: fecho com headline de perda, apoio e botão de peso dentro da apresentação do Popinho; sticky mobile com chamada mais direta. Nenhuma vaga, contagem, prazo ou preço inventado; `src/test/landing-copy.test.ts` cobre a regra.

## Fase 2 — implementada; validação autenticada pendente

### Situação atual — Google removido a pedido (06/12/2026)

- Correção de recuperação: convite confirmado e sessão restaurada passam a habilitar criação de senha na página de recuperação, sem novo e-mail. Nenhuma mudança de permissões ou senha feita pelo agente.
- Estado atualizado da conta: perfil ativo, papel admin e e-mail confirmado; senha não definida na última leitura. Logs mostram envio aceito, autenticação por link e tentativas posteriores bloqueadas por limite de e-mail/links reutilizados. Primeiro login com senha ainda depende da ação privada do titular.
- Validação da correção: 25/25 testes (convite, sessão restaurada, recuperação, logout, falha de atualização e login), lint dos arquivos alterados sem erros, compilação automática OK. Navegador em 619×529 confirmou visitante sem campos de atualização e sem erros. Fluxo com sessão real indisponível: Supabase externo não permite sessão emitida pela plataforma; não foi criada senha ou sessão de teste em produção.

- Login Google, callback, diagnóstico de erros Google por IA e dependência exclusiva do AI Gateway removidos neste momento; os relatos abaixo são históricos, não representam recursos ativos.
- Entrada administrativa apenas por e-mail e senha do Supabase externo, com validação de perfil ativo/papel no servidor e recuperação de senha preservadas. Landing e dados de negócio intactos.
- Conta `Lucasccp.lins@gmail.com` já criada por convite; nova leitura confirmou perfil ativo e papel admin, sem confirmação do e-mail. Nenhuma duplicata ou senha padrão criada. Primeiro acesso depende de aceitar o convite e definir a senha de forma privada.
- Não foi necessário alterar tabelas, políticas ou configuração OAuth externa.
- Validação: 59/59 testes aprovados; lint sem erros (6 avisos preexistentes); TypeScript/compilação automática build OK às 17:44:17 UTC. Navegador em 320/619/1440 px confirmou login somente por senha, recuperação acessível, ausência do botão Google e proteção do painel sem sessão; callback removido retorna 404. Primeiro login real permanece pendente da confirmação/definição de senha pelo titular.

### Conta administradora solicitada (06/12/2026)

- Conta real indicada pelo usuário criada via `Supabase Auth admin.inviteUserByEmail`; serviço aceitou o envio do convite, sem senha padrão e sem confirmação artificial de e-mail. Entrega e abertura do e-mail ainda não verificadas.
- Perfil ativo e papel `admin` separados associados por migration restrita ao UUID criado e ao e-mail autorizado; leitura confirmou convite solicitado, perfil ativo e papel admin. E-mail ainda não confirmado.
- Google continua **desabilitado** em `/auth/v1/settings`; navegador confirmou o aviso do botão Google. O proprietário precisa configurar Client ID/Secret no Supabase, callbacks no Google e URLs exatas no Supabase, conforme `ADMIN_SETUP.md`.
- Diagnóstico sem sessão continua bloqueado; 26/26 testes específicos de autorização, Google e IA passaram. Compilação automática OK às 17:34:11 UTC. Não foi validado login Google completo nem envio/leitura do diagnóstico com sessão real: requer configuração do provedor e autenticação pessoal do proprietário, sem solicitar senha/códigos no chat.
- Aviso de segurança preexistente: proteção contra senhas vazadas desabilitada no Supabase; não introduzido pela associação, não alterado neste pedido. Pode ser revisado separadamente pelo proprietário.

### Complemento — diagnóstico por IA (06/12/2026)

- Formulário em Configurações para mensagem de erro Google; somente administradores ativos, com validação de sessão, perfil e papel no servidor antes da inferência.
- SDK oficial do AI Gateway instalado; catálogo autenticado confirmou `openai/gpt-6-astra` na superfície Responses, retenção zero; contratos gerados incluídos no TypeScript.
- Stream consumido integralmente no servidor; interface indica processamento e apresenta causa provável, verificação, correção segura e teste. Sem alterações automáticas, gravação no banco, migrations ou acesso a credenciais Google.
- Rejeição de padrões de credenciais/códigos OAuth e remoção de e-mails antes da inferência; alerta explícito de dados sensíveis e consumo de créditos. Falhas preservam entrada e texto parcial, sem reenvio automático.
- Validação autenticada completa em `/admin/settings` pendente: a plataforma não pode fornecer sessão para o Supabase externo; nenhum usuário/credencial de teste foi criado ou solicitado.
- Verificação: 77/77 testes de regressão aprovados; chamada real do SDK para `redirect_uri_mismatch` retornou causa, conferência dos callbacks e correção segura sem recomendar redução de permissões. Navegador em 320/619/1440 px bloqueou visitantes em `/admin/settings`, sem overflow nem erros de execução. Compilação/TypeScript automática: build OK às 17:31:37 UTC. Lint: 0 erros e 6 avisos preexistentes; contratos gerados preservados sem reformatação manual, com regras semânticas de lint mantidas.

### Complemento — login Google

- Botão “Entrar com Google” no login administrativo, usando identidade do Supabase externo e marca oficial Google.
- Callback público `/admin/google-callback` valida sessão e autorização administrativa existente; sem perfil/papel automático, migrations ou acesso Gmail/Drive.
- Configuração Google desabilitada no Supabase: Client ID/Secret e URLs devem ser configurados pelo proprietário, conforme `ADMIN_SETUP.md`. Login real continua pendente; nenhum segredo foi solicitado no chat.
- Landing e permissões existentes preservadas. Validação do complemento: 62/62 testes, lint 0 erros (6 avisos preexistentes), TypeScript/compilação automática build OK às 17:25:36 UTC; navegador em 320/619/1440 px sem overflow/erros, com estados reais de provedor desabilitado, cancelamento e ausência de sessão. Login Google completo permanece bloqueado pela configuração externa e conta administrativa autorizada.

- Conexão externa `hkqxsozohsgitbobgkhq` validada: Auth disponível, variáveis alinhadas, schema inicialmente vazio.
- 11 tabelas de domínio + `user_roles` separada; três migrations versionadas, grants, RLS, índices e triggers.
- Linter Supabase sem alertas após revisão; acesso HTTP anônimo às 12 tabelas bloqueado.
- Login/recuperação, shell administrativo e 11 módulos protegidos com consultas e estados vazios; sem CRUD, coleta ou integrações.
- Landing, estilos, configuração e assets sem alterações; regressão de seis larguras e páginas legais aprovada.
- 57/57 testes automatizados aprovados; TypeScript e compilação automática OK. Lint final registrado no checkpoint.
- **Bloqueio para aceite integral:** administrador real agora cadastrado por convite autorizado; confirmação e autenticação pessoais pendentes. Login válido, logout, recuperação recebida, painel autenticado e RLS com sessões apropriadas aguardam confirmação/ambiente controlado.
- Sem custos contratados, publicação ou início da Fase 3. Procedimento do primeiro admin em `ADMIN_SETUP.md`; detalhes em `PHASE_02_CHECKPOINT.md`.

## Encerramento da Fase 1.1 (06/12/2026)

- **Identidade visual aprovada e congelada.** Logos, paleta, tipografia, Popinho e layout atual não devem ser alterados sem pedido explícito.
- Vitrine ilustrativa (sem ofertas reais): título "Achadinhos que você pode encontrar por aqui." e aviso "Imagens ilustrativas. As ofertas e condições são divulgadas diretamente no grupo."; sem preço, selo de verificação ou link de compra.
- Ofertas reais (`FeaturedOffers`): título "O que o Popinho garimpou?".
- Apoio da chamada final: "As melhores oportunidades podem durar pouco. Entre no grupo e acompanhe os próximos achadinhos do Popinho."
- `MarketplaceStrip`: lê `landingConfig.marketplaces` via `getActiveMarketplaces` (exige `active`, `used` e logo autorizado) e retorna nada quando a lista está vazia — pronta para futura configuração administrativa; hoje oculta.
- Regressão: 21/21 testes, TypeScript sem erros, lint 0 erros (6 avisos da biblioteca UI), build OK.
