# Primeiro administrador — procedimento seguro

Projeto Supabase oficial: `hkqxsozohsgitbobgkhq`.

## Entrar com Google

### Diagnóstico assistido por IA

Em `/admin/settings`, administradores ativos podem informar uma mensagem de erro e selecionar **Analisar erro com IA**. A análise usa `openai/gpt-6-astra` no AI Gateway, apresenta causas prováveis e verificações/correções seguras, sem alterar configurações. Cada envio consome créditos do workspace. Não enviar senhas, Client Secret, tokens, cookies ou códigos OAuth; padrões sensíveis são rejeitados e e-mails são removidos antes da inferência. O app não grava a mensagem nem o resultado no banco; o conteúdo é enviado ao modelo. Não é um diagnóstico confirmado, nem um recurso disponível a visitantes/editores. É possível entrar por senha para analisar um erro Google; não depende do Google funcionar.

Erros de crédito, permissão ou conexão encerram o processamento e preservam o texto. Não há reenvio automático da aplicação; saída parcial é identificada. Apenas o proprietário deve revisar configurações sensíveis nos painéis oficiais.

O botão usa Supabase Auth externo, sem Gmail/Drive, sem connector de workspace e sem criação automática de perfil ou papel. O provedor está **desabilitado**, conforme leitura de `/auth/v1/settings` em 06/12/2026; a ativação precisa ser feita pelo proprietário:

1. No Google Cloud Console, configurar Google Auth Platform (branding/consentimento e público). Usar somente `openid`, e-mail e perfil; em modo de teste, incluir sua conta como usuário de teste. Autorizar o domínio `hkqxsozohsgitbobgkhq.supabase.co`.
2. Criar cliente OAuth do tipo **Web application**. Origem JavaScript: `https://id-preview--ab5124b0-7c41-4668-b8bb-e894b5bba601.lovable.app` (e `http://localhost:8080` se usar desenvolvimento local).
3. No Google, configurar o redirect autorizado **do Supabase**: `https://hkqxsozohsgitbobgkhq.supabase.co/auth/v1/callback`. Confirmar esse endereço no painel do provedor Google do Supabase.
4. Em Supabase → Authentication → Sign In / Providers → Google, inserir Client ID e Client Secret do cliente OAuth e habilitar o provedor. **Não enviar o secret no chat nem colocá-lo no código.** Não é necessário contratar serviços para essa configuração de autenticação.
5. Em Supabase → Authentication → URL Configuration → Redirect URLs, adicionar `https://id-preview--ab5124b0-7c41-4668-b8bb-e894b5bba601.lovable.app/admin/google-callback`. Para desenvolvimento local, `http://localhost:8080/admin/google-callback`. Autorizar origens publicadas apenas quando existirem; Site URL deve ser uma URL pública, não uma área protegida.
6. Testar no preview aberto em **nova aba**, fora do painel incorporado do editor. Após o Google autenticar, o callback verifica o perfil ativo/papel existente no servidor. Uma conta Google sem autorização é desconectada e não entra no painel.

Para o primeiro acesso, provisionar o usuário real e suas permissões pelo procedimento abaixo; conferir o UUID efetivo em Authentication → Users. Se o Google criar um usuário Auth novo, ele continua **sem acesso administrativo** até associação segura ao perfil e a `user_roles`. Não ativar auto-admin por e-mail ou metadata.

Fluxo Google real permanece pendente até configuração do provedor e conta autorizada. O aplicativo trata provedor desabilitado, cancelamento, retorno sem sessão e usuário sem perfil, sem mostrar mensagens externas ou tokens na tela.

1. No Dashboard Supabase deste projeto, abrir Authentication → Users → Add user. Usar seu e-mail real e definir uma senha forte de forma privada; **não enviar senha no chat**. Alternativamente usar convite por e-mail após validar envio/redirects.
2. Copiar o UUID desse usuário. No SQL Editor do mesmo projeto, executar a associação abaixo, trocando somente UUID e nome. Não usar e-mail ou senha como papel.
3. Entrar em `/admin/login` com a conta criada. O painel exige perfil ativo e papel separado; um usuário Auth isolado não é administrador.

```sql
begin;
insert into public.admin_profiles (id, display_name, is_active)
values ('UUID_REAL_DO_USUARIO', 'NOME_REAL', true);
insert into public.user_roles (user_id, role)
values ('UUID_REAL_DO_USUARIO', 'admin');
commit;
```

O SQL é roteiro manual, não foi executado com placeholders. A auditoria registra as associações; no SQL Editor o actor pode ficar nulo. Não há senha padrão, auto-admin em signup ou provisionamento automático.

Para editor usar perfil ativo e papel `editor`, nunca metadata. Para bloquear qualquer administrador, definir `admin_profiles.is_active=false` por procedimento autorizado. Antes de remover o último admin, garantir que outro admin ativo ou acesso seguro ao Dashboard permaneça disponível. CRUD de administradores não faz parte da Fase 2.

## Recuperação de senha

Authentication → URL Configuration: autorizar exatamente:

`https://id-preview--ab5124b0-7c41-4668-b8bb-e894b5bba601.lovable.app/admin/reset-password`

No desenvolvimento local controlado, `http://localhost:8080/admin/reset-password`; incluir o domínio publicado apenas quando definido. O formulário usa o origin atual, não URLs fornecidas por visitantes. Não definir Site URL para rota protegida.

Verificar configuração de e-mail, limites do serviço e eventual SMTP já contratado; nenhum serviço adicional foi contratado. Envio e recebimento **não foram testados** por ausência de conta real. Se SMTP for necessário, registrar o bloqueio e solicitar aprovação antes de contratar. Cadastro público não existe no app; no Supabase o signup está habilitado por padrão, mas usuários cadastrados não ganham perfil ou permissões. Recomenda-se desabilitar Allow new users to sign up para operação exclusivamente administrativa; essa configuração não foi alterada automaticamente.
