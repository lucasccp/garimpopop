# Primeiro administrador — procedimento seguro

Projeto Supabase oficial: `hkqxsozohsgitbobgkhq`.

## Acesso atual — e-mail e senha

Google e o diagnóstico associado foram removidos a pedido do usuário neste momento. Não configurar OAuth para este acesso.

A conta `Lucasccp.lins@gmail.com` já existe, com perfil ativo e papel `admin` separado. O Supabase aceitou o envio de convite em 06/12/2026; confirmação do e-mail e definição da senha ainda pendentes. Não criar outra conta nem repetir as associações SQL abaixo para esse usuário.

Aceitar o convite recebido e definir a senha de forma privada. Se necessário, usar **Esqueci minha senha** em `/admin/login` após confirmar a conta. Não enviar senha, links de acesso ou códigos no chat. Entrega do e-mail, confirmação e primeiro login real ainda não foram verificados.

O procedimento abaixo é reservado à criação autorizada de outras contas, não à duplicação da existente.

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
