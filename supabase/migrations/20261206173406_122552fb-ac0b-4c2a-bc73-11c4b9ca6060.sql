begin;
do $$
begin
  if not exists (
    select 1 from auth.users
    where id = '8365b6c6-ef6d-4154-94cb-833d3d45ea88'::uuid
      and lower(email) = 'lucasccp.lins@gmail.com'
  ) then
    raise exception 'The authorized Auth account was not found';
  end if;
end $$;
insert into public.admin_profiles (id, display_name, is_active)
values ('8365b6c6-ef6d-4154-94cb-833d3d45ea88'::uuid, 'Lucas', true);
insert into public.user_roles (user_id, role)
values ('8365b6c6-ef6d-4154-94cb-833d3d45ea88'::uuid, 'admin'::public.app_role);
commit;