create type public.app_role as enum ('admin', 'editor');
create type public.whatsapp_group_status as enum ('active', 'paused', 'full', 'standby', 'archived');
create type public.snapshot_source as enum ('manual', 'authorized_integration');
create type public.offer_status as enum ('draft', 'active', 'expired', 'archived');
create type public.social_proof_event_type as enum ('group_join_confirmed', 'member_count_updated');
create type public.verification_status as enum ('pending', 'verified', 'rejected');
create type public.analytics_event_name as enum ('page_view', 'cta_click', 'whatsapp_invite_click', 'offer_view', 'group_join_confirmed');
create type public.campaign_status as enum ('draft', 'active', 'paused', 'completed', 'archived');

create table public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(btrim(display_name)) between 2 and 120),
  is_active boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, insert, update, delete on public.admin_profiles to authenticated;
grant all on public.admin_profiles to service_role;
alter table public.admin_profiles enable row level security;

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
grant select, insert, update, delete on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create index user_roles_user_id_idx on public.user_roles (user_id);

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = _user_id and role = _role
  );
$$;

create or replace function public.has_active_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_profiles ap
    join public.user_roles ur on ur.user_id = ap.id
    where ap.id = _user_id
      and ap.is_active
      and ur.role = _role
  );
$$;

create or replace function public.get_my_admin_role()
returns public.app_role
language sql
stable
security definer
set search_path = public
as $$
  select ur.role
  from public.admin_profiles ap
  join public.user_roles ur on ur.user_id = ap.id
  where ap.id = (select auth.uid())
    and ap.is_active
  order by case ur.role when 'admin' then 0 else 1 end
  limit 1;
$$;

revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
revoke execute on function public.has_active_role(uuid, public.app_role) from public, anon;
revoke execute on function public.get_my_admin_role() from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;
grant execute on function public.has_active_role(uuid, public.app_role) to authenticated, service_role;
grant execute on function public.get_my_admin_role() to authenticated, service_role;

create policy "Active admins and own active profiles can read profiles"
on public.admin_profiles for select to authenticated
using (
  (id = (select auth.uid()) and is_active)
  or (select public.has_active_role((select auth.uid()), 'admin'))
);
create policy "Active admins can create profiles"
on public.admin_profiles for insert to authenticated
with check ((select public.has_active_role((select auth.uid()), 'admin')));
create policy "Active admins can update profiles"
on public.admin_profiles for update to authenticated
using ((select public.has_active_role((select auth.uid()), 'admin')))
with check ((select public.has_active_role((select auth.uid()), 'admin')));
create policy "Active admins can delete profiles"
on public.admin_profiles for delete to authenticated
using ((select public.has_active_role((select auth.uid()), 'admin')));

create policy "Active admins can read roles"
on public.user_roles for select to authenticated
using ((select public.has_active_role((select auth.uid()), 'admin')));
create policy "Active admins can create roles"
on public.user_roles for insert to authenticated
with check ((select public.has_active_role((select auth.uid()), 'admin')));
create policy "Active admins can update roles"
on public.user_roles for update to authenticated
using ((select public.has_active_role((select auth.uid()), 'admin')))
with check ((select public.has_active_role((select auth.uid()), 'admin')));
create policy "Active admins can delete roles"
on public.user_roles for delete to authenticated
using ((select public.has_active_role((select auth.uid()), 'admin')));

create table public.whatsapp_groups (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 2 and 120),
  description text,
  invite_url text,
  operational_capacity integer not null check (operational_capacity > 0),
  current_members integer not null default 0 check (current_members >= 0),
  status public.whatsapp_group_status not null default 'standby',
  priority integer not null default 0,
  members_updated_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint whatsapp_groups_invite_url_valid check (
    invite_url is null or invite_url ~* '^https://(chat\.whatsapp\.com|wa\.me|whatsapp\.com|www\.whatsapp\.com)/[^[:space:]]+$'
  )
);
grant select, insert, update, delete on public.whatsapp_groups to authenticated;
grant all on public.whatsapp_groups to service_role;
alter table public.whatsapp_groups enable row level security;
create policy "Active admins can manage groups"
on public.whatsapp_groups for all to authenticated
using ((select public.has_active_role((select auth.uid()), 'admin')))
with check ((select public.has_active_role((select auth.uid()), 'admin')));
create policy "Active editors can read groups"
on public.whatsapp_groups for select to authenticated
using ((select public.has_active_role((select auth.uid()), 'editor')));
create index whatsapp_groups_status_priority_idx on public.whatsapp_groups (status, priority desc);

create table public.group_member_snapshots (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.whatsapp_groups(id) on delete restrict,
  member_count integer not null check (member_count >= 0),
  recorded_at timestamptz not null default now(),
  source public.snapshot_source not null default 'manual',
  recorded_by uuid references public.admin_profiles(id) on delete set null,
  created_at timestamptz not null default now()
);
grant select, insert, update, delete on public.group_member_snapshots to authenticated;
grant all on public.group_member_snapshots to service_role;
alter table public.group_member_snapshots enable row level security;
create policy "Active admins can manage member snapshots"
on public.group_member_snapshots for all to authenticated
using ((select public.has_active_role((select auth.uid()), 'admin')))
with check ((select public.has_active_role((select auth.uid()), 'admin')));
create policy "Active editors can read member snapshots"
on public.group_member_snapshots for select to authenticated
using ((select public.has_active_role((select auth.uid()), 'editor')));
create index group_member_snapshots_group_recorded_idx on public.group_member_snapshots (group_id, recorded_at desc);
create index group_member_snapshots_recorded_by_idx on public.group_member_snapshots (recorded_by);

create table public.marketplaces (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 2 and 120),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  logo_url text check (logo_url is null or logo_url ~* '^https://[^[:space:]]+$'),
  website_url text check (website_url is null or website_url ~* '^https://[^[:space:]]+$'),
  is_active boolean not null default false,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, insert, update, delete on public.marketplaces to authenticated;
grant all on public.marketplaces to service_role;
alter table public.marketplaces enable row level security;
create policy "Active admins can manage marketplaces"
on public.marketplaces for all to authenticated
using ((select public.has_active_role((select auth.uid()), 'admin')))
with check ((select public.has_active_role((select auth.uid()), 'admin')));
create policy "Active editors can read marketplaces"
on public.marketplaces for select to authenticated
using ((select public.has_active_role((select auth.uid()), 'editor')));
create index marketplaces_active_order_idx on public.marketplaces (is_active, display_order);

create table public.featured_offers (
  id uuid primary key default gen_random_uuid(),
  marketplace_id uuid not null references public.marketplaces(id) on delete restrict,
  title text not null check (char_length(btrim(title)) between 2 and 200),
  description text,
  category text not null,
  image_url text check (image_url is null or image_url ~* '^https://[^[:space:]]+$'),
  current_price numeric(12,2) not null check (current_price > 0),
  previous_price numeric(12,2) check (previous_price is null or previous_price > 0),
  previous_price_verified boolean not null default false,
  affiliate_url text check (affiliate_url is null or affiliate_url ~* '^https://[^[:space:]]+$'),
  coupon_code text,
  status public.offer_status not null default 'draft',
  starts_at timestamptz,
  expires_at timestamptz,
  last_verified_at timestamptz,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint featured_offers_period_valid check (expires_at is null or starts_at is null or expires_at > starts_at),
  constraint featured_offers_previous_price_valid check (
    not previous_price_verified or (previous_price is not null and previous_price > current_price)
  )
);
grant select, insert, update, delete on public.featured_offers to authenticated;
grant all on public.featured_offers to service_role;
alter table public.featured_offers enable row level security;
create policy "Active admins can manage offers"
on public.featured_offers for all to authenticated
using ((select public.has_active_role((select auth.uid()), 'admin')))
with check ((select public.has_active_role((select auth.uid()), 'admin')));
create policy "Active editors can read offers"
on public.featured_offers for select to authenticated
using ((select public.has_active_role((select auth.uid()), 'editor')));
create index featured_offers_marketplace_idx on public.featured_offers (marketplace_id);
create index featured_offers_status_period_idx on public.featured_offers (status, starts_at, expires_at);

create table public.showcase_products (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(btrim(title)) between 2 and 200),
  category text not null,
  image_url text not null check (image_url ~* '^(https://[^[:space:]]+|/[^[:space:]]+)$'),
  is_active boolean not null default false,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, insert, update, delete on public.showcase_products to authenticated;
grant all on public.showcase_products to service_role;
alter table public.showcase_products enable row level security;
create policy "Active admins can manage showcase products"
on public.showcase_products for all to authenticated
using ((select public.has_active_role((select auth.uid()), 'admin')))
with check ((select public.has_active_role((select auth.uid()), 'admin')));
create policy "Active editors can read showcase products"
on public.showcase_products for select to authenticated
using ((select public.has_active_role((select auth.uid()), 'editor')));
create index showcase_products_active_order_idx on public.showcase_products (is_active, display_order);

create table public.social_proof_events (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.whatsapp_groups(id) on delete restrict,
  event_type public.social_proof_event_type not null,
  member_count integer check (member_count is null or member_count >= 0),
  occurred_at timestamptz not null,
  source text not null,
  verification_status public.verification_status not null default 'pending',
  is_visible boolean not null default false,
  created_by uuid references public.admin_profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  constraint social_proof_visibility_requires_verification check (not is_visible or verification_status = 'verified')
);
grant select, insert, update, delete on public.social_proof_events to authenticated;
grant all on public.social_proof_events to service_role;
alter table public.social_proof_events enable row level security;
create policy "Active admins can manage social proof"
on public.social_proof_events for all to authenticated
using ((select public.has_active_role((select auth.uid()), 'admin')))
with check ((select public.has_active_role((select auth.uid()), 'admin')));
create policy "Active editors can read social proof"
on public.social_proof_events for select to authenticated
using ((select public.has_active_role((select auth.uid()), 'editor')));
create index social_proof_events_group_occurred_idx on public.social_proof_events (group_id, occurred_at desc);
create index social_proof_events_visibility_idx on public.social_proof_events (verification_status, is_visible, occurred_at desc);
create index social_proof_events_created_by_idx on public.social_proof_events (created_by);

create table public.landing_page_settings (
  id uuid primary key default gen_random_uuid(),
  setting_key text not null unique check (setting_key ~ '^[a-z0-9]+(?:[._-][a-z0-9]+)*$'),
  setting_value jsonb not null default '{}'::jsonb,
  is_public boolean not null default false,
  updated_by uuid references public.admin_profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, insert, update, delete on public.landing_page_settings to authenticated;
grant all on public.landing_page_settings to service_role;
alter table public.landing_page_settings enable row level security;
create policy "Active admins can manage landing settings"
on public.landing_page_settings for all to authenticated
using ((select public.has_active_role((select auth.uid()), 'admin')))
with check ((select public.has_active_role((select auth.uid()), 'admin')));
create index landing_page_settings_public_idx on public.landing_page_settings (is_public, setting_key);
create index landing_page_settings_updated_by_idx on public.landing_page_settings (updated_by);

create table public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_name public.analytics_event_name not null,
  anonymous_session_id text,
  cta_source text,
  group_id uuid references public.whatsapp_groups(id) on delete set null,
  offer_id uuid references public.featured_offers(id) on delete set null,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  utm_term text,
  occurred_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);
grant select on public.analytics_events to authenticated;
grant all on public.analytics_events to service_role;
alter table public.analytics_events enable row level security;
create policy "Active admins can read analytics"
on public.analytics_events for select to authenticated
using ((select public.has_active_role((select auth.uid()), 'admin')));
create index analytics_events_occurred_idx on public.analytics_events (event_name, occurred_at desc);
create index analytics_events_group_idx on public.analytics_events (group_id);
create index analytics_events_offer_idx on public.analytics_events (offer_id);

create table public.marketing_campaigns (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 2 and 160),
  platform text not null,
  objective text,
  budget numeric(14,2) not null default 0 check (budget >= 0),
  actual_spend numeric(14,2) not null default 0 check (actual_spend >= 0),
  start_date date not null,
  end_date date,
  status public.campaign_status not null default 'draft',
  utm_campaign text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint marketing_campaigns_period_valid check (end_date is null or end_date >= start_date)
);
grant select, insert, update, delete on public.marketing_campaigns to authenticated;
grant all on public.marketing_campaigns to service_role;
alter table public.marketing_campaigns enable row level security;
create policy "Active admins can manage campaigns"
on public.marketing_campaigns for all to authenticated
using ((select public.has_active_role((select auth.uid()), 'admin')))
with check ((select public.has_active_role((select auth.uid()), 'admin')));
create policy "Active editors can read campaigns"
on public.marketing_campaigns for select to authenticated
using ((select public.has_active_role((select auth.uid()), 'editor')));
create index marketing_campaigns_status_dates_idx on public.marketing_campaigns (status, start_date, end_date);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.admin_profiles(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
grant select on public.audit_logs to authenticated;
grant all on public.audit_logs to service_role;
alter table public.audit_logs enable row level security;
create policy "Active admins can read audit logs"
on public.audit_logs for select to authenticated
using ((select public.has_active_role((select auth.uid()), 'admin')));
create index audit_logs_actor_created_idx on public.audit_logs (actor_id, created_at desc);
create index audit_logs_entity_idx on public.audit_logs (entity_type, entity_id, created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.validate_featured_offer()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if new.status = 'active' then
    if new.last_verified_at is null or new.last_verified_at > now() then
      raise exception 'An active offer requires a valid verification timestamp';
    end if;
    if new.starts_at is not null and new.starts_at > now() then
      raise exception 'An active offer cannot start in the future';
    end if;
    if new.expires_at is not null and new.expires_at <= now() then
      raise exception 'An active offer cannot be expired';
    end if;
  end if;
  return new;
end;
$$;

create or replace function public.validate_event_occurrence()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if new.occurred_at > now() + interval '5 minutes' then
    raise exception 'Event occurrence cannot be in the future';
  end if;
  return new;
end;
$$;

create or replace function public.record_audit_log()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_actor_id uuid;
  v_entity_id uuid;
begin
  select id into v_actor_id from public.admin_profiles where id = (select auth.uid());
  v_entity_id := case when tg_op = 'DELETE' then old.id else new.id end;
  insert into public.audit_logs (actor_id, action, entity_type, entity_id, metadata)
  values (v_actor_id, lower(tg_op), tg_table_name, v_entity_id, jsonb_build_object('source', 'database_trigger'));
  return case when tg_op = 'DELETE' then old else new end;
end;
$$;

revoke all on function public.set_updated_at() from public, anon, authenticated;
revoke all on function public.validate_featured_offer() from public, anon, authenticated;
revoke all on function public.validate_event_occurrence() from public, anon, authenticated;
revoke all on function public.record_audit_log() from public, anon, authenticated;
grant execute on function public.set_updated_at() to service_role;
grant execute on function public.validate_featured_offer() to service_role;
grant execute on function public.validate_event_occurrence() to service_role;
grant execute on function public.record_audit_log() to service_role;

create trigger set_admin_profiles_updated_at before update on public.admin_profiles
for each row execute function public.set_updated_at();
create trigger set_whatsapp_groups_updated_at before update on public.whatsapp_groups
for each row execute function public.set_updated_at();
create trigger set_marketplaces_updated_at before update on public.marketplaces
for each row execute function public.set_updated_at();
create trigger set_featured_offers_updated_at before update on public.featured_offers
for each row execute function public.set_updated_at();
create trigger validate_featured_offer_before_write before insert or update on public.featured_offers
for each row execute function public.validate_featured_offer();
create trigger set_showcase_products_updated_at before update on public.showcase_products
for each row execute function public.set_updated_at();
create trigger validate_social_proof_occurrence before insert or update on public.social_proof_events
for each row execute function public.validate_event_occurrence();
create trigger set_landing_page_settings_updated_at before update on public.landing_page_settings
for each row execute function public.set_updated_at();
create trigger validate_analytics_occurrence before insert or update on public.analytics_events
for each row execute function public.validate_event_occurrence();
create trigger set_marketing_campaigns_updated_at before update on public.marketing_campaigns
for each row execute function public.set_updated_at();

create trigger audit_admin_profiles after insert or update or delete on public.admin_profiles
for each row execute function public.record_audit_log();
create trigger audit_user_roles after insert or update or delete on public.user_roles
for each row execute function public.record_audit_log();
create trigger audit_whatsapp_groups after insert or update or delete on public.whatsapp_groups
for each row execute function public.record_audit_log();
create trigger audit_group_member_snapshots after insert or update or delete on public.group_member_snapshots
for each row execute function public.record_audit_log();
create trigger audit_marketplaces after insert or update or delete on public.marketplaces
for each row execute function public.record_audit_log();
create trigger audit_featured_offers after insert or update or delete on public.featured_offers
for each row execute function public.record_audit_log();
create trigger audit_showcase_products after insert or update or delete on public.showcase_products
for each row execute function public.record_audit_log();
create trigger audit_social_proof_events after insert or update or delete on public.social_proof_events
for each row execute function public.record_audit_log();
create trigger audit_landing_page_settings after insert or update or delete on public.landing_page_settings
for each row execute function public.record_audit_log();
create trigger audit_marketing_campaigns after insert or update or delete on public.marketing_campaigns
for each row execute function public.record_audit_log();