-- AHMED DG V4 Migration 000004:
-- Immutable release snapshot storage, GitHub run metadata, callback timestamp,
-- plus homepage entity (page-home) and independent AR/EN navigation collections.

alter table public.dg_releases
  add column if not exists snapshot_payload jsonb,
  add column if not exists snapshot_sha256 text,
  add column if not exists github_run_id bigint,
  add column if not exists github_run_url text,
  add column if not exists callback_received_at timestamptz,
  add column if not exists error_detail text;

alter table public.dg_releases drop constraint if exists dg_releases_status_check;
alter table public.dg_releases add constraint dg_releases_status_check
  check (status in ('pending', 'awaiting_dispatch_secret', 'dispatched', 'succeeded', 'failed', 'rolled_back'));

-- Allow owner to delete test/qa releases cleanly
drop policy if exists dg_releases_owner_all on public.dg_releases;
create policy dg_releases_owner_all on public.dg_releases
  for all to authenticated using (public.dg_is_role(array['owner'])) with check (public.dg_is_role(array['owner']));

-- Allow editor to read collections and owner to manage navigation collections
drop policy if exists dg_collections_editor_update on public.dg_locale_collections;
create policy dg_collections_editor_update on public.dg_locale_collections
  for all to authenticated using (public.dg_is_role(array['owner', 'editor'])) with check (public.dg_is_role(array['owner', 'editor']));

-- Seed homepage entity so visual builder controls homepage too
do $$
declare
  home_id uuid;
begin
  select id into home_id from public.dg_entities where legacy_id = 'page-home';
  if home_id is null then
    insert into public.dg_entities (legacy_id, entity_kind, site_category, platform, is_concept, proof_approved, exposure_rights)
    values ('page-home', 'page', 'web', 'Astro', false, true, 'owner_portfolio_existing')
    returning id into home_id;
  end if;

  insert into public.dg_entity_translations (entity_id, locale, revision, state, slug, title, short_name, description, cta_text, whatsapp_template, body)
  values
    (home_id, 'ar', 1, 'approved', 'home', 'عندك متجر سلة وتبي ترتّب واجهته؟', 'الرئيسية',
     'واجهات سلة واضحة على الجوال، عربية وإنجليزية منفصلتين، مع نطاق عمل مكتوب وملكية كاملة لك.',
     'أرسل رابط متجري لأحمد', 'مرحباً أحمد، عندي متجر سلة وأرغب في ترتيب واجهته (الرابط اختياري):', '[]'::jsonb),
    (home_id, 'en', 1, 'approved', 'home', 'A storefront that works in Arabic and English.', 'Home',
     'Mobile-first RTL/LTR storefronts and product launch videos built directly by Ahmed with written scope, clear review rounds, and full client ownership.',
     'Discuss my storefront', 'Hi Ahmed, I would like to discuss a bilingual or RTL storefront project:', '[]'::jsonb)
  on conflict (entity_id, locale, revision) do nothing;

  insert into public.dg_locale_live_pointers (entity_id, locale, published_revision)
  values (home_id, 'ar', 1), (home_id, 'en', 1)
  on conflict (entity_id, locale) do nothing;
end $$;
