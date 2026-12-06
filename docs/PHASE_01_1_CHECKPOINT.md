# Fase 1.1 — Checkpoint de refinamento visual e conversão

Data: 06/12/2026. Status: entregue para revisão, sem publicação e sem iniciar a Fase 2.

## Alterações

- Topo com os textos solicitados; headline preservada, convite indisponível sem link real e balão afastado do rosto.
- Mobile compactado: seções 64 → 48 px, cards 24 → 18 px, hero 56 → 40 px de respiro inferior; espaçamentos internos ajustados sem eliminar o respiro premium.
- Dez categorias em duas colunas em celulares/tablets e cinco no desktop; nenhuma sobra isolada.
- Ordem: barra, cabeçalho, hero, vagas, marketplaces, ofertas, benefícios, como funciona, categorias, apresentação do Popinho, FAQ, CTA final, rodapé.
- MarketplaceStrip e configuração central com nome, logo oficial, ativo, uso confirmado e ordem. Mercado Livre, Amazon e Shopee confirmadas pelo usuário; configuradas como usadas, mas inativas e sem logo. Decisão registrada do usuário: manter os logos ocultos. Faixa oculta.
- Quatro ofertas em quatro colunas desktop; cinco/seis em três colunas; duas a partir de 420 px e uma em telas estreitas. Sem dados reais, seção pública oculta.
- Resíduos de apresentação/investigação ocultados por recorte apenas na exibição, sem editar arquivos originais. Compras afastada das bordas do painel.
- Números das etapas com contraste melhorado; CTA integra o Button existente e preserva medição desacoplada, sem conectar analytics.
- Notificações não interceptam cliques em conteúdo abaixo delas; fechamento permanece acessível.
- Datas da demonstração corrigidas para evitar diferença entre renderização inicial e navegador.

## Testes e validações

- Todos os testes da Fase 1 preservados e executados: nove regras + uma rota. Seis novos testes de visibilidade/ordem dos marketplaces: **16/16 aprovados**.
- Compilação/verificação automática da plataforma: **build OK**.
- ESLint: **0 erros, 6 avisos** da biblioteca UI preexistente. Os dois avisos da landing (FAQ e WhatsAppCTA) foram corrigidos tornando privados os exports não usados. Os outros seis são o mesmo aviso de fast refresh em badge, button, form, navigation-menu, sidebar e toggle; não suprimidos nem refatorados fora do escopo.
- Playwright: 320×640, 375×667, 390×844, 768×1024, 1024×768, 1440×900, e viewport atual 753×1016.
- Página pública verificada de ponta a ponta: CTA indisponível na primeira tela; largura total nos celulares estreitos; vagas, lojas, ofertas e prova social ausentes sem dados; dez categorias; FAQ por clique e teclado; rodapé acima do CTA fixo; links legais abrem os respectivos documentos.
- Estado ativo do convite testado exclusivamente em `/dev/estados`, com destino explicitamente de demonstração. Não foi possível validar entrada real no WhatsApp sem convite oficial; não se alegou essa validação.
- Grades de quatro/seis ofertas, vagas, notificações, reinício e fechamento testados em `/dev/estados`. Nenhum dado de teste inserido na página pública.
- Contrastes medidos a partir das cores aplicadas: CTA principal **5,36:1**, CTA claro **8,33:1**, números das etapas **5,36:1**. Foco visível por teclado e CTAs de ao menos 44 px; reduced motion preservado e exercitado.
- Sem rolagem horizontal nem erros de execução nas verificações finais pública/demonstração.
- Metadados de todas as rotas de conteúdo inspecionados; demonstração recebeu título/descrição de compartilhamento específicos. Não há imagem absoluta HTTPS significativa para tag de compartilhamento.

## Capturas

Capturas revisadas de desktop e mobile entregues na conversa:

- `garimpo-pop-desktop.png` (1440×900), `garimpo-pop-mobile.png` (390×844).
- `garimpo-pop-como-funciona.png`, `garimpo-pop-popinho-mobile.png`, `garimpo-pop-rodape-mobile.png`.
  Capturas das grades de demonstração também foram inspecionadas, sem apresentá-las como ofertas reais.

## Pendências

1. Lojas confirmadas: **Mercado Livre, Amazon e Shopee**. Registro concluído sem presumir parceria comercial.
2. Logo oficial autorizado de cada loja: o usuário decidiu manter os logos ocultos, então download e exibição não foram realizados, conforme a restrição da Fase 1.1. Fontes oficiais consultadas: [Mercado Livre](https://www.mercadolivre.com.br/), [brandbook jurídico do Mercado Livre](https://http2.mlstatic.com/storage/cx-support-fcm-api/fcm-pub-os-prod/cx-support-mario-frontend/cmonteagudo/pt%20-%20legal%20brandbook%20ip%20meli.pdf), [Amazon — imagens e marcas](https://press.aboutamazon.com/images-and-videos), [Amazon — regras de marcas para associados](https://affiliate-program.amazon.com/help/operating/amazonmarks/), [Shopee — página corporativa da Sea](https://www.sea.com/products/shopee), [Shopee — diretrizes criativas](https://seller.shopee.ph/edu/article/12769). O acesso público não equivale a licença; diretrizes da Shopee nas Filipinas não comprovam autorização no Brasil. Nenhum arquivo baixado, redesenhado ou exibido, e nenhuma fonte de terceiros tratada como autorização.
3. Pose de compras: substituição concluída com a nova versão oficial `pose_compras-2.png`, recebida em 06/12/2026. A imagem ainda encosta em algumas bordas do próprio PNG; os limites do anexo foram preservados, sem reconstrução. Resolução maior permanece opcional, conforme inventário.
4. Pendências anteriores preservadas: link real de convite, Instagram, contato, dados reais de vagas/ofertas/entradas, revisão jurídica, confirmações do FAQ e imagem de compartilhamento.
5. Seis avisos não bloqueantes da biblioteca UI, descritos acima.

## Recomendação

**GO para revisão e aprovação do refinamento**, com as pendências de assets e marketplaces registradas; **NO-GO para publicação** enquanto faltam o convite oficial e a revisão jurídica. A Fase 2 não foi iniciada e depende de aprovação explícita.

## Fora do escopo / não realizado

Banco, login, painel, integrações de marketplaces, analytics externo, automação de WhatsApp, contratação de serviços, novos personagens ou publicação.

## Complemento — confirmação das lojas

- Registro das três lojas confirmadas concluído, com teste que exige exatamente Mercado Livre, Amazon e Shopee como utilizadas.
- Suíte completa executada novamente: **17/17 testes aprovados**; lint dos dois arquivos de código alterados sem erros ou avisos; compilação automática **build OK**.
- Playwright na página inicial: faixa de logos ausente enquanto aguarda autorização, estado de convite indisponível preservado e nenhum erro de execução. Captura inspecionada em `/tmp/browser/marketplaces/confirmed-stores-pending.png` (temporária, não entregável).
- Nenhum download de logo, integração, nova fase ou publicação realizado.

## Complemento — novas poses oficiais

- `pose_compras-2.png` organizada em `public/assets/mascot/poses/popinho-compras-2.png` e aplicada no CTA final, substituindo a referência à versão anterior.
- `pose_celular.png` organizada em `public/assets/mascot/poses/popinho-celular.png` como reserva oficial; nenhuma outra seção alterada.
- Ambas em PNG RGBA 512×512, preservadas byte a byte, com igualdade SHA-256 confirmada frente aos anexos.
- Validação deste complemento: **17/17 testes aprovados**, compilação automática **build OK**; Playwright em 390×844 e 1440×900 confirmou carregamento da nova pose (512 px), ausência de recorte CSS e de rolagem horizontal/erros de execução. Capturas do CTA final inspecionadas; pose com celular disponível como arquivo estático (HTTP 200).
- Logos continuam ocultos; nenhuma nova fase ou publicação iniciada.

## Encerramento da Fase 1.1 — checkpoint final

- Identidade visual **aprovada e congelada**; layout preservado (apenas textos alterados).
- Exemplos ilustrativos diferenciados de ofertas reais (títulos distintos, aviso de imagens ilustrativas, sem verificação).
- Nova frase de apoio da chamada final aplicada.
- `MarketplaceStrip` confirmada: preparada para configuração administrativa futura e oculta sem marketplaces ativos (testes em `src/test/marketplace-rules.test.ts`).
- Testes 21/21, TypeScript OK, lint 0 erros, build OK.

### Pendências de validação
- Desktop amplo (1440 px+) e celulares estreitos (320 px) após este encerramento: conferidos automaticamente em rodadas anteriores; validação manual em aparelhos reais ainda não realizada.
- CTAs com convite ativo: **não testados** — o link oficial do grupo ainda não foi fornecido.
- Mantidas: revisão jurídica, Instagram/contato, imagem de compartilhamento.

### Recomendação
**GO** para encerrar a Fase 1.1. **NO-GO** para publicação até convite oficial e revisão jurídica. Fase 2 não iniciada; depende de aprovação explícita.
