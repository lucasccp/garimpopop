CREATE TABLE public.marketing_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  setting_key text NOT NULL UNIQUE DEFAULT 'default' CHECK (setting_key = 'default'),
  meta_pixel_id text CHECK (meta_pixel_id IS NULL OR meta_pixel_id ~ '^[0-9]{5,25}$'),
  meta_pixel_enabled boolean NOT NULL DEFAULT false,
  internal_tracking_enabled boolean NOT NULL DEFAULT false,
  monthly_budget numeric(12,2) NOT NULL DEFAULT 100 CHECK (monthly_budget >= 0),
  updated_by uuid REFERENCES public.admin_profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT marketing_settings_pixel_requires_id CHECK (NOT meta_pixel_enabled OR meta_pixel_id IS NOT NULL)
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.marketing_settings TO authenticated;
GRANT ALL ON public.marketing_settings TO service_role;
GRANT SELECT (meta_pixel_id, meta_pixel_enabled, internal_tracking_enabled) ON public.marketing_settings TO anon;

ALTER TABLE public.marketing_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read necessary tracking settings"
ON public.marketing_settings FOR SELECT TO anon, authenticated
USING (setting_key = 'default');

CREATE POLICY "Active admins can create marketing settings"
ON public.marketing_settings FOR INSERT TO authenticated
WITH CHECK ((SELECT private.has_active_role((SELECT auth.uid()), 'admin'::public.app_role)));

CREATE POLICY "Active admins can update marketing settings"
ON public.marketing_settings FOR UPDATE TO authenticated
USING ((SELECT private.has_active_role((SELECT auth.uid()), 'admin'::public.app_role)))
WITH CHECK ((SELECT private.has_active_role((SELECT auth.uid()), 'admin'::public.app_role)));

CREATE POLICY "Active admins can delete marketing settings"
ON public.marketing_settings FOR DELETE TO authenticated
USING ((SELECT private.has_active_role((SELECT auth.uid()), 'admin'::public.app_role)));

CREATE TRIGGER set_marketing_settings_updated_at
BEFORE UPDATE ON public.marketing_settings
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER audit_marketing_settings
AFTER INSERT OR UPDATE OR DELETE ON public.marketing_settings
FOR EACH ROW EXECUTE FUNCTION public.record_audit_log();

INSERT INTO public.marketing_settings (setting_key, monthly_budget)
VALUES ('default', 100)
ON CONFLICT (setting_key) DO NOTHING;

CREATE TABLE public.analytics_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid NOT NULL UNIQUE,
  utm_source text CHECK (utm_source IS NULL OR char_length(utm_source) <= 200),
  utm_medium text CHECK (utm_medium IS NULL OR char_length(utm_medium) <= 200),
  utm_campaign text CHECK (utm_campaign IS NULL OR char_length(utm_campaign) <= 200),
  utm_content text CHECK (utm_content IS NULL OR char_length(utm_content) <= 200),
  utm_term text CHECK (utm_term IS NULL OR char_length(utm_term) <= 200),
  referrer_domain text CHECK (referrer_domain IS NULL OR (char_length(referrer_domain) <= 255 AND referrer_domain !~ '[/@?#]')),
  landing_path text NOT NULL CHECK (char_length(landing_path) BETWEEN 1 AND 300 AND landing_path ~ '^/' AND landing_path !~ '^//' AND landing_path !~ '[?#]'),
  origin_category text NOT NULL CHECK (origin_category IN ('facebook_ads','instagram_ads','facebook_organic','instagram_organic','threads','whatsapp','direct','other')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.analytics_sessions TO authenticated;
GRANT ALL ON public.analytics_sessions TO service_role;

ALTER TABLE public.analytics_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Active admins can read analytics sessions"
ON public.analytics_sessions FOR SELECT TO authenticated
USING ((SELECT private.has_active_role((SELECT auth.uid()), 'admin'::public.app_role)));

CREATE INDEX analytics_sessions_created_idx ON public.analytics_sessions (created_at DESC);
CREATE INDEX analytics_sessions_origin_idx ON public.analytics_sessions (origin_category, created_at DESC);
CREATE INDEX analytics_sessions_campaign_idx ON public.analytics_sessions (utm_campaign, created_at DESC) WHERE utm_campaign IS NOT NULL;

CREATE TRIGGER set_analytics_sessions_updated_at
BEFORE UPDATE ON public.analytics_sessions
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

ALTER TYPE public.analytics_event_name ADD VALUE IF NOT EXISTS 'whatsapp_group_click';
ALTER TYPE public.analytics_event_name ADD VALUE IF NOT EXISTS 'instagram_click';

ALTER TABLE public.analytics_events ADD COLUMN page_path text;
ALTER TABLE public.analytics_events ADD CONSTRAINT analytics_events_page_path_check CHECK (page_path IS NULL OR (char_length(page_path) BETWEEN 1 AND 300 AND page_path ~ '^/' AND page_path !~ '^//' AND page_path !~ '[?#]'));

CREATE INDEX analytics_events_session_idx ON public.analytics_events (anonymous_session_id, occurred_at DESC) WHERE anonymous_session_id IS NOT NULL;
CREATE INDEX analytics_events_created_idx ON public.analytics_events (created_at DESC);