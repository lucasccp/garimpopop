# Métricas da landing e do Meta Ads

Este é o escopo atual do Garimpo Pop. A landing mantém seu conteúdo e o destino do CTA. O painel autenticado apresenta somente métricas da página e das campanhas. As funções anteriores de gestão ficam fora da navegação e os endereços antigos redirecionam ao painel. O desenvolvimento desta entrega usa Codex e GitHub, com o Supabase existente. A branch de retomada anterior fica disponível como histórico.

## Configurar no servidor

1. No Meta for Developers, use um aplicativo com Marketing API. Autorize uma credencial de leitura para a conta de anúncios com `ads_read`. O aplicativo, o usuário ou usuário do sistema e o ativo precisam permitir a consulta no Gerenciador de Negócios. O acesso à conta de anúncios por si só não fornece um token de API.
2. Guarde `META_ADS_ACCESS_TOKEN`, `META_ADS_ACCOUNT_ID` e `META_GRAPH_API_VERSION` como variáveis do servidor no Codespaces ou no serviço de hospedagem. Use uma versão suportada pelo seu aplicativo, no formato `vNN.0`. A conta pode ser informada com ou sem o prefixo `act_`. Reinicie o servidor.
3. Para ativar as métricas próprias da landing, use as variáveis do Supabase já existentes, configure `SUPABASE_SERVICE_ROLE_KEY` somente no servidor e defina `LANDING_METRICS_ENABLED=true`. A opção de consentimento só aparece quando a coleta está configurada. A tabela existente `analytics_events` recebe apenas a categoria de origem UTM, o tipo do evento, o identificador único do evento e os horários do banco. Os totais administrativos usam o cliente autenticado com RLS. A chave de serviço não deve receber o prefixo `VITE_`.
4. Abra `/admin/dashboard` com sua conta administrativa. Teste a Meta com uma campanha que já tenha dados. Para validar a landing, permita a coleta e teste uma visualização e um clique. O clique mede a saída para o WhatsApp, sem inferir entrada no grupo.

## O que os números representam

- Períodos de **7 ou 30 dias**, incluindo o dia atual. A landing usa datas UTC. O relatório da Meta usa os dias da conta de anúncios.
- A landing conta visualizações e cliques de visitantes que autorizaram a coleta. Visualizações repetidas continuam sendo visualizações. A origem UTM é agrupada por canal conhecido, com um grupo para as demais origens.
- A Meta mostra gasto na moeda informada pela Meta, impressões e cliques no link. CTR e CPC são calculados com esses cliques. Quando a Meta omite o número de cliques ou o denominador é zero, o indicador correspondente fica indisponível.
- O painel usa o endpoint de Insights em modo leitura. A aplicação não instala Pixel e não envia eventos da landing à Meta.
- O coletor da landing é anônimo e aceita apenas eventos de visualização ou clique. Trate esses números como métricas de navegação, não como conversões verificadas. Se o ambiente já tiver controle de tráfego, mantenha-o também para a função pública de ingestão.

## Entrega e validação

A integração da Meta foi verificada com respostas simuladas. A conexão ao vivo requer configuração e teste da conta. A coleta vem desativada por padrão. A implementação aproveita o schema existente, sem migration, alterações no Supabase remoto ou publicação.
