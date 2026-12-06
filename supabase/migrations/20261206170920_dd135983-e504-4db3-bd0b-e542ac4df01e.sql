create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated, service_role;
alter function public.has_active_role(uuid, public.app_role) set schema private;
alter function public.has_role(uuid, public.app_role) set schema private;
revoke execute on function private.has_role(uuid, public.app_role) from authenticated;
create or replace function public.get_my_admin_role()
returns public.app_role language sql stable security invoker set search_path = public
as $$
select ur.role from public.admin_profiles ap
join public.user_roles ur on ur.user_id = ap.id
where ap.id = (select auth.uid()) and ap.is_active
order by case ur.role when 'admin' then 0 else 1 end limit 1;
$$;
drop policy "Active admins can read roles" on public.user_roles;
create policy "Active admins and own active roles can read roles"
on public.user_roles for select to authenticated
using ((select private.has_active_role((select auth.uid()), 'admin')) or (user_id = (select auth.uid()) and ((select private.has_active_role((select auth.uid()), 'admin')) or (select private.has_active_role((select auth.uid()), 'editor')))));
DO $$
declare r record;
begin
for r in select * from (values
('whatsapp_groups','Active admins can manage groups','Active editors can read groups'),
('group_member_snapshots','Active admins can manage member snapshots','Active editors can read member snapshots'),
('marketplaces','Active admins can manage marketplaces','Active editors can read marketplaces'),
('featured_offers','Active admins can manage offers','Active editors can read offers'),
('showcase_products','Active admins can manage showcase products','Active editors can read showcase products'),
('social_proof_events','Active admins can manage social proof','Active editors can read social proof'),
('marketing_campaigns','Active admins can manage campaigns','Active editors can read campaigns')) as t(tbl,admin_policy,editor_policy)
loop
execute format('drop policy %I on public.%I',r.admin_policy,r.tbl);
execute format('drop policy %I on public.%I',r.editor_policy,r.tbl);
execute format('create policy "Active staff can read" on public.%I for select to authenticated using ((select private.has_active_role((select auth.uid()), ''admin'')) or (select private.has_active_role((select auth.uid()), ''editor'')))',r.tbl);
execute format('create policy "Active admins can insert" on public.%I for insert to authenticated with check ((select private.has_active_role((select auth.uid()), ''admin'')))',r.tbl);
execute format('create policy "Active admins can update" on public.%I for update to authenticated using ((select private.has_active_role((select auth.uid()), ''admin''))) with check ((select private.has_active_role((select auth.uid()), ''admin'')))',r.tbl);
execute format('create policy "Active admins can delete" on public.%I for delete to authenticated using ((select private.has_active_role((select auth.uid()), ''admin'')))',r.tbl);
end loop;
end $$;