# Proposta SQL para snapshots da comunidade

Este SQL destina-se à revisão e aplicação pelo fluxo gerenciado do Lovable. Usa as tabelas e as políticas já existentes. A aplicação ainda não chama esta operação.

A operação recebe um identificador estável por observação manual. Bloqueia a linha do grupo durante a atualização, atualiza o total e registra o snapshot na mesma transação. Uma repetição com o mesmo identificador, grupo, contagem e autor devolve o resultado original. O registro histórico e o total são revertidos juntos se qualquer validação falhar.

```sql
begin;

create function public.record_manual_group_snapshot(
  p_operation_id uuid,
  p_group_id uuid,
  p_member_count integer
) returns timestamptz
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_actor uuid := auth.uid();
  v_recorded_at timestamptz;
  v_previous public.group_member_snapshots%rowtype;
begin
  if v_actor is null or public.get_my_admin_role() is distinct from 'admin'::public.app_role then
    raise exception 'Admin ativo obrigatório' using errcode = '42501';
  end if;

  if p_operation_id is null or p_group_id is null or p_member_count is null or p_member_count < 0 then
    raise exception 'Observação inválida' using errcode = '22023';
  end if;

  perform 1 from public.whatsapp_groups where id = p_group_id for update;
  if not found then
    raise exception 'Grupo indisponível' using errcode = 'P0002';
  end if;

  select * into v_previous
    from public.group_member_snapshots
    where id = p_operation_id;
  if found then
    if v_previous.group_id = p_group_id
      and v_previous.member_count = p_member_count
      and v_previous.source = 'manual'
      and v_previous.recorded_by = v_actor then
      return v_previous.recorded_at;
    end if;
    raise exception 'Identificador de operação reutilizado' using errcode = '22023';
  end if;

  v_recorded_at := clock_timestamp();
  update public.whatsapp_groups
    set current_members = p_member_count, members_updated_at = v_recorded_at
    where id = p_group_id;
  if not found then
    raise exception 'Grupo indisponível para atualização' using errcode = '42501';
  end if;

  insert into public.group_member_snapshots (id, group_id, member_count, recorded_at, source, recorded_by)
  values (p_operation_id, p_group_id, p_member_count, v_recorded_at, 'manual', v_actor);
  return v_recorded_at;
end;
$$;

revoke execute on function public.record_manual_group_snapshot(uuid, uuid, integer) from public, anon;
grant execute on function public.record_manual_group_snapshot(uuid, uuid, integer) to authenticated;

commit;
```

Antes de integrar a função, confirmar no ambiente controlado que o catálogo contém o contrato esperado, que o autor e os timestamps coincidem e que repetição, concorrência e falha de insert preservam a consistência. O fluxo público de prova social requer uma decisão separada sobre leitura de dados verificados e recentes. Snapshots medem o total observado e não confirmam novas entradas.
