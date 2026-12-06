do $$
declare t text;
begin
foreach t in array array['admin_profiles','user_roles','whatsapp_groups','group_member_snapshots','marketplaces','featured_offers','showcase_products','social_proof_events','landing_page_settings','analytics_events','marketing_campaigns','audit_logs']
loop
execute format('revoke all on table public.%I from public, anon, authenticated',t);
execute format('grant all on table public.%I to service_role',t);
if t in ('analytics_events','audit_logs') then
execute format('grant select on table public.%I to authenticated',t);
else
execute format('grant select, insert, update, delete on table public.%I to authenticated',t);
end if;
end loop;
end $$;