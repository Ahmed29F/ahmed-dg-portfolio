-- AHMED DG V4 Core Schema (Unified V3 + V4 Independent Bilingual Marketing/SEO Model)
-- Single Supabase project per environment; zero duplicated CMS.

create extension if not exists pgcrypto;

-- Roles & profiles
create table if not exists public.dg_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('owner', 'editor', 'reviewer', 'deployer')),
  display_name text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.dg_user_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role from public.dg_profiles where user_id = auth.uid();
$$;

create or replace function public.dg_is_role(allowed text[])
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(public.dg_user_role() = any(allowed), false);
$$;

-- Shared immutable layer
create table if not exists public.dg_brand_settings (
  id text primary key default 'primary' check (id = 'primary'),
  brand_name text not null default 'AHMED DG',
  whatsapp_e164 text not null default '966507432678' check (whatsapp_e164 ~ '^[0-9]{9,15}$'),
  email_public text not null default 'ahmed.fathi.smaili2009@gmail.com',
  destination_allowlist text[] not null default array['https://wa.me/', 'mailto:', 'https://ahmed29f.github.io/ahmed-dg-portfolio/'],
  updated_by uuid references auth.users(id),
  updated_at timestamptz not null default now()
);

create table if not exists public.dg_media_assets (
  id uuid not null default gen_random_uuid(),
  version integer not null default 1 check (version >= 1),
  storage_path text not null unique,
  mime_type text not null check (mime_type in ('image/webp', 'image/png', 'image/jpeg', 'image/avif', 'video/mp4', 'video/webm')),
  width integer check (width is null or width > 0),
  height integer check (height is null or height > 0),
  byte_size integer check (byte_size is null or byte_size > 0),
  sha256 text,
  rights_status text not null default 'owner_portfolio_existing' check (rights_status in ('owner_portfolio_existing', 'client_approved', 'concept_owned', 'pending_review')),
  is_private boolean not null default false,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  primary key (id, version)
);

create table if not exists public.dg_entities (
  id uuid primary key default gen_random_uuid(),
  legacy_id text unique,
  entity_kind text not null check (entity_kind in ('project', 'service', 'page', 'category')),
  site_category text,
  platform text,
  is_concept boolean not null default false,
  factual_proof jsonb not null default '{}'::jsonb,
  proof_approved boolean not null default false,
  exposure_rights text not null default 'owner_portfolio_existing' check (exposure_rights in ('owner_portfolio_existing', 'client_approved', 'concept_owned', 'held')),
  hero_asset_id uuid,
  hero_asset_version integer,
  live_url text check (live_url is null or live_url ~* '^https://'),
  archived boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (hero_asset_id, hero_asset_version) references public.dg_media_assets(id, version)
);

-- Independent per-locale versioned translations
create table if not exists public.dg_entity_translations (
  id uuid primary key default gen_random_uuid(),
  entity_id uuid not null references public.dg_entities(id) on delete cascade,
  locale text not null check (locale in ('ar', 'en')),
  revision integer not null check (revision >= 1),
  state text not null default 'draft' check (state in ('draft', 'review', 'approved', 'published', 'archived')),
  slug text not null,
  title text not null,
  short_name text not null default '',
  description text not null default '',
  hero jsonb not null default '{}'::jsonb,
  body jsonb not null default '[]'::jsonb,
  faq jsonb not null default '[]'::jsonb,
  case_caption text not null default '',
  alt_text text not null default '',
  tone text not null default '',
  cta_text text not null default '',
  whatsapp_intent text not null default '',
  whatsapp_template text not null default '',
  referral_label text not null default '',
  section_order jsonb not null default '[]'::jsonb,
  related_entity_ids uuid[] not null default '{}'::uuid[],
  content_hash text not null default '',
  created_by uuid references auth.users(id),
  reviewed_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (entity_id, locale, revision)
);

create index if not exists idx_dg_trans_entity_locale on public.dg_entity_translations(entity_id, locale, revision desc);
create index if not exists idx_dg_trans_slug_locale on public.dg_entity_translations(locale, slug);

-- Validate normalized safe slugs
create or replace function public.dg_validate_translation()
returns trigger
language plpgsql
as $$
declare
  normalized_slug text;
begin
  normalized_slug := lower(btrim(new.slug));
  if normalized_slug = '' or normalized_slug ~ '(\.\.|/|\\|\s|:|\?|#)' then
    raise exception 'Invalid slug format: %', new.slug;
  end if;
  if normalized_slug in ('admin', 'api', 'auth', 'preview', '_astro', 'media') then
    raise exception 'Reserved slug rejected: %', new.slug;
  end if;
  if new.whatsapp_template ~* '(javascript:|data:|vbscript:)' then
    raise exception 'Unsafe scheme in whatsapp_template';
  end if;
  new.slug := btrim(new.slug);
  new.content_hash := encode(digest(
    coalesce(new.entity_id::text, '') || '|' ||
    new.locale || '|' ||
    new.revision::text || '|' ||
    new.slug || '|' ||
    new.title || '|' ||
    new.description || '|' ||
    new.cta_text,
    'sha256'
  ), 'hex');
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_dg_validate_translation on public.dg_entity_translations;
create trigger trg_dg_validate_translation
  before insert or update on public.dg_entity_translations
  for each row execute function public.dg_validate_translation();

-- Live locale pointers (independent per locale with optimistic concurrency)
create table if not exists public.dg_locale_live_pointers (
  entity_id uuid not null references public.dg_entities(id) on delete cascade,
  locale text not null check (locale in ('ar', 'en')),
  published_revision integer not null,
  parent_hash text not null default '',
  expected_parent_hash text,
  published_at timestamptz not null default now(),
  published_by uuid references auth.users(id),
  primary key (entity_id, locale),
  foreign key (entity_id, locale, published_revision)
    references public.dg_entity_translations(entity_id, locale, revision)
);

create or replace function public.dg_guard_live_pointer()
returns trigger
language plpgsql
as $$
declare
  tr record;
begin
  if tg_op = 'UPDATE' then
    if new.expected_parent_hash is null or new.expected_parent_hash <> old.parent_hash then
      raise exception 'Stale parent_hash on live pointer for entity % locale %', new.entity_id, new.locale;
    end if;
  end if;
  select * into tr
  from public.dg_entity_translations
  where entity_id = new.entity_id
    and locale = new.locale
    and revision = new.published_revision;
  if not found then
    raise exception 'Target translation revision not found';
  end if;
  if tr.state not in ('approved', 'published') then
    raise exception 'Cannot publish unapproved translation state: %', tr.state;
  end if;
  if btrim(tr.title) = '' or btrim(tr.description) = '' or btrim(tr.cta_text) = '' then
    raise exception 'Incomplete translation cannot be published';
  end if;
  new.parent_hash := tr.content_hash;
  new.expected_parent_hash := null;
  new.published_at := now();
  return new;
end;
$$;

drop trigger if exists trg_dg_guard_live_pointer on public.dg_locale_live_pointers;
create trigger trg_dg_guard_live_pointer
  before insert or update on public.dg_locale_live_pointers
  for each row execute function public.dg_guard_live_pointer();

-- Private SEO search briefs (private keyword notes never rendered to public meta keywords)
create table if not exists public.dg_search_briefs (
  id uuid primary key default gen_random_uuid(),
  entity_id uuid not null references public.dg_entities(id) on delete cascade,
  locale text not null check (locale in ('ar', 'en')),
  primary_intent text not null default '',
  secondary_phrases text[] not null default '{}'::text[],
  private_notes text not null default '',
  canonical_path text not null default '',
  seo_title text not null default '',
  seo_description text not null default '',
  indexable boolean not null default true,
  crawl_excluded boolean not null default false,
  og_image_path text,
  schema_type text not null default 'Service',
  updated_at timestamptz not null default now(),
  unique (entity_id, locale)
);

-- Offer terms keyed by entity, package, locale, revision
create table if not exists public.dg_offer_terms (
  id uuid primary key default gen_random_uuid(),
  entity_id uuid not null references public.dg_entities(id) on delete cascade,
  package_key text not null default 'standard',
  locale text not null check (locale in ('ar', 'en')),
  revision integer not null default 1 check (revision >= 1),
  mode text not null default 'quote' check (mode in ('quote', 'exact', 'from')),
  currency text check (currency is null or currency in ('SAR', 'USD')),
  minor_units bigint check (minor_units is null or minor_units > 0),
  approved boolean not null default false,
  scope text not null default '',
  inclusions jsonb not null default '[]'::jsonb,
  exclusions jsonb not null default '[]'::jsonb,
  third_party_fees text not null default '',
  timeline text not null default '',
  revision_policy text not null default '',
  created_at timestamptz not null default now(),
  unique (entity_id, package_key, locale, revision),
  check (
    (mode = 'quote' and (approved = false or (minor_units is null)))
    or (mode in ('exact', 'from') and currency in ('SAR', 'USD') and minor_units is not null and minor_units > 0)
  )
);

-- Campaigns keyed by locale and campaign_key
create table if not exists public.dg_campaigns (
  id uuid primary key default gen_random_uuid(),
  locale text not null check (locale in ('ar', 'en')),
  campaign_key text not null,
  landing_entity_id uuid references public.dg_entities(id) on delete set null,
  channel text not null default 'direct',
  cta_text text not null default '',
  terms_summary text not null default '',
  experiment_id text,
  starts_at timestamptz,
  ends_at timestamptz,
  active boolean not null default false,
  created_at timestamptz not null default now(),
  unique (locale, campaign_key)
);

-- Locale-independent collections and navigation ordering
create table if not exists public.dg_locale_collections (
  id uuid primary key default gen_random_uuid(),
  locale text not null check (locale in ('ar', 'en')),
  collection_key text not null,
  entity_ids uuid[] not null default '{}'::uuid[],
  visible boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now(),
  unique (locale, collection_key)
);

-- Per-locale redirects
create table if not exists public.dg_redirects (
  id uuid primary key default gen_random_uuid(),
  locale text not null check (locale in ('ar', 'en')),
  from_path text not null,
  to_path text not null,
  status_code integer not null default 301 check (status_code in (301, 302, 308)),
  active boolean not null default true,
  unique (locale, from_path),
  check (from_path like '/%' and to_path like '/%' and from_path !~ '\.\.' and to_path !~ '\.\.')
);

-- Releases ledger
create table if not exists public.dg_releases (
  id uuid primary key default gen_random_uuid(),
  target_env text not null check (target_env in ('staging', 'production')),
  git_sha text,
  artifact_digest text,
  locales_included text[] not null default array['ar', 'en'],
  status text not null default 'pending' check (status in ('pending', 'dispatched', 'succeeded', 'failed', 'rolled_back')),
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

-- Private inquiries (zero anonymous reads)
create table if not exists public.dg_inquiries (
  id uuid primary key default gen_random_uuid(),
  locale text not null check (locale in ('ar', 'en')),
  entity_id uuid references public.dg_entities(id) on delete set null,
  channel text not null default 'whatsapp' check (channel in ('whatsapp', 'email', 'form')),
  name text not null default '',
  contact text not null default '',
  message text not null default '',
  consent_recorded boolean not null default false,
  created_at timestamptz not null default now()
);

-- Audit log (append-only for staff reads by owner)
create table if not exists public.dg_audit_log (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id),
  actor_role text,
  action text not null,
  table_name text not null,
  record_id text,
  locale text,
  summary jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- Enable RLS on EVERY exposed table
alter table public.dg_profiles enable row level security;
alter table public.dg_brand_settings enable row level security;
alter table public.dg_media_assets enable row level security;
alter table public.dg_entities enable row level security;
alter table public.dg_entity_translations enable row level security;
alter table public.dg_locale_live_pointers enable row level security;
alter table public.dg_search_briefs enable row level security;
alter table public.dg_offer_terms enable row level security;
alter table public.dg_campaigns enable row level security;
alter table public.dg_locale_collections enable row level security;
alter table public.dg_redirects enable row level security;
alter table public.dg_releases enable row level security;
alter table public.dg_inquiries enable row level security;
alter table public.dg_audit_log enable row level security;

-- dg_profiles policies (owner only for management; self-read only for own row)
drop policy if exists dg_profiles_self_select on public.dg_profiles;
create policy dg_profiles_self_select on public.dg_profiles
  for select to authenticated using (user_id = auth.uid() or public.dg_is_role(array['owner']));

drop policy if exists dg_profiles_owner_all on public.dg_profiles;
create policy dg_profiles_owner_all on public.dg_profiles
  for all to authenticated using (public.dg_is_role(array['owner'])) with check (public.dg_is_role(array['owner']));

-- dg_brand_settings: owner writes, staff reads
drop policy if exists dg_brand_staff_select on public.dg_brand_settings;
create policy dg_brand_staff_select on public.dg_brand_settings
  for select to authenticated using (public.dg_is_role(array['owner', 'editor', 'reviewer', 'deployer']));

drop policy if exists dg_brand_owner_all on public.dg_brand_settings;
create policy dg_brand_owner_all on public.dg_brand_settings
  for all to authenticated using (public.dg_is_role(array['owner'])) with check (public.dg_is_role(array['owner']));

-- dg_media_assets
drop policy if exists dg_media_staff_select on public.dg_media_assets;
create policy dg_media_staff_select on public.dg_media_assets
  for select to authenticated using (public.dg_is_role(array['owner', 'editor', 'reviewer', 'deployer']));

drop policy if exists dg_media_owner_editor_insert on public.dg_media_assets;
create policy dg_media_owner_editor_insert on public.dg_media_assets
  for insert to authenticated with check (public.dg_is_role(array['owner', 'editor']));

drop policy if exists dg_media_owner_all on public.dg_media_assets;
create policy dg_media_owner_all on public.dg_media_assets
  for all to authenticated using (public.dg_is_role(array['owner'])) with check (public.dg_is_role(array['owner']));

-- dg_entities
drop policy if exists dg_entities_staff_select on public.dg_entities;
create policy dg_entities_staff_select on public.dg_entities
  for select to authenticated using (public.dg_is_role(array['owner', 'editor', 'reviewer', 'deployer']));

drop policy if exists dg_entities_owner_all on public.dg_entities;
create policy dg_entities_owner_all on public.dg_entities
  for all to authenticated using (public.dg_is_role(array['owner'])) with check (public.dg_is_role(array['owner']));

-- dg_entity_translations: editor can insert/update draft|review; reviewer can ONLY read or approve status; owner full
drop policy if exists dg_trans_staff_select on public.dg_entity_translations;
create policy dg_trans_staff_select on public.dg_entity_translations
  for select to authenticated using (public.dg_is_role(array['owner', 'editor', 'reviewer', 'deployer']));

drop policy if exists dg_trans_editor_insert on public.dg_entity_translations;
create policy dg_trans_editor_insert on public.dg_entity_translations
  for insert to authenticated
  with check (public.dg_is_role(array['owner', 'editor']) and state in ('draft', 'review'));

drop policy if exists dg_trans_editor_update on public.dg_entity_translations;
create policy dg_trans_editor_update on public.dg_entity_translations
  for update to authenticated
  using (public.dg_is_role(array['editor']) and state in ('draft', 'review'))
  with check (public.dg_is_role(array['editor']) and state in ('draft', 'review'));

drop policy if exists dg_trans_owner_all on public.dg_entity_translations;
create policy dg_trans_owner_all on public.dg_entity_translations
  for all to authenticated using (public.dg_is_role(array['owner'])) with check (public.dg_is_role(array['owner']));

-- Explicit reviewer RPC so reviewer can approve state WITHOUT overwriting copy
create or replace function public.dg_approve_translation(target_id uuid)
returns public.dg_entity_translations
language plpgsql
security definer
set search_path = public
as $$
declare
  res public.dg_entity_translations;
begin
  if not public.dg_is_role(array['owner', 'reviewer']) then
    raise exception 'Only reviewer or owner can approve translations';
  end if;
  update public.dg_entity_translations
  set state = 'approved', reviewed_by = auth.uid(), updated_at = now()
  where id = target_id and state in ('draft', 'review')
  returning * into res;
  if not found then
    raise exception 'Translation not found or not eligible for approval';
  end if;
  return res;
end;
$$;

revoke all on function public.dg_approve_translation(uuid) from public, anon;
grant execute on function public.dg_approve_translation(uuid) to authenticated;

-- dg_locale_live_pointers: owner only for writes; staff reads
drop policy if exists dg_live_staff_select on public.dg_locale_live_pointers;
create policy dg_live_staff_select on public.dg_locale_live_pointers
  for select to authenticated using (public.dg_is_role(array['owner', 'editor', 'reviewer', 'deployer']));

drop policy if exists dg_live_owner_all on public.dg_locale_live_pointers;
create policy dg_live_owner_all on public.dg_locale_live_pointers
  for all to authenticated using (public.dg_is_role(array['owner'])) with check (public.dg_is_role(array['owner']));

-- dg_search_briefs: private to staff (owner/editor/reviewer)
drop policy if exists dg_seo_staff_select on public.dg_search_briefs;
create policy dg_seo_staff_select on public.dg_search_briefs
  for select to authenticated using (public.dg_is_role(array['owner', 'editor', 'reviewer']));

drop policy if exists dg_seo_owner_editor_write on public.dg_search_briefs;
create policy dg_seo_owner_editor_write on public.dg_search_briefs
  for all to authenticated
  using (public.dg_is_role(array['owner', 'editor']))
  with check (public.dg_is_role(array['owner', 'editor']));

-- dg_offer_terms: editor drafts unapproved only; owner approves
drop policy if exists dg_offers_staff_select on public.dg_offer_terms;
create policy dg_offers_staff_select on public.dg_offer_terms
  for select to authenticated using (public.dg_is_role(array['owner', 'editor', 'reviewer', 'deployer']));

drop policy if exists dg_offers_editor_insert on public.dg_offer_terms;
create policy dg_offers_editor_insert on public.dg_offer_terms
  for insert to authenticated
  with check (public.dg_is_role(array['owner']) or (public.dg_is_role(array['editor']) and approved = false));

drop policy if exists dg_offers_owner_all on public.dg_offer_terms;
create policy dg_offers_owner_all on public.dg_offer_terms
  for all to authenticated using (public.dg_is_role(array['owner'])) with check (public.dg_is_role(array['owner']));

-- dg_campaigns / dg_locale_collections / dg_redirects / dg_releases
drop policy if exists dg_campaigns_staff_select on public.dg_campaigns;
create policy dg_campaigns_staff_select on public.dg_campaigns
  for select to authenticated using (public.dg_is_role(array['owner', 'editor', 'reviewer']));

drop policy if exists dg_campaigns_owner_all on public.dg_campaigns;
create policy dg_campaigns_owner_all on public.dg_campaigns
  for all to authenticated using (public.dg_is_role(array['owner'])) with check (public.dg_is_role(array['owner']));

drop policy if exists dg_collections_staff_select on public.dg_locale_collections;
create policy dg_collections_staff_select on public.dg_locale_collections
  for select to authenticated using (public.dg_is_role(array['owner', 'editor', 'reviewer', 'deployer']));

drop policy if exists dg_collections_owner_all on public.dg_locale_collections;
create policy dg_collections_owner_all on public.dg_locale_collections
  for all to authenticated using (public.dg_is_role(array['owner'])) with check (public.dg_is_role(array['owner']));

drop policy if exists dg_redirects_staff_select on public.dg_redirects;
create policy dg_redirects_staff_select on public.dg_redirects
  for select to authenticated using (public.dg_is_role(array['owner', 'editor', 'reviewer', 'deployer']));

drop policy if exists dg_redirects_owner_all on public.dg_redirects;
create policy dg_redirects_owner_all on public.dg_redirects
  for all to authenticated using (public.dg_is_role(array['owner'])) with check (public.dg_is_role(array['owner']));

drop policy if exists dg_releases_staff_select on public.dg_releases;
create policy dg_releases_staff_select on public.dg_releases
  for select to authenticated using (public.dg_is_role(array['owner', 'deployer', 'reviewer']));

drop policy if exists dg_releases_owner_deployer_insert on public.dg_releases;
create policy dg_releases_owner_deployer_insert on public.dg_releases
  for insert to authenticated with check (public.dg_is_role(array['owner', 'deployer']));

-- dg_inquiries: owner only reads; anon denied reads
drop policy if exists dg_inquiries_owner_all on public.dg_inquiries;
create policy dg_inquiries_owner_all on public.dg_inquiries
  for all to authenticated using (public.dg_is_role(array['owner'])) with check (public.dg_is_role(array['owner']));

-- dg_audit_log: owner only reads
drop policy if exists dg_audit_owner_select on public.dg_audit_log;
create policy dg_audit_owner_select on public.dg_audit_log
  for select to authenticated using (public.dg_is_role(array['owner']));

drop policy if exists dg_audit_staff_insert on public.dg_audit_log;
create policy dg_audit_staff_insert on public.dg_audit_log
  for insert to authenticated with check (public.dg_is_role(array['owner', 'editor', 'reviewer', 'deployer']) and actor_id = auth.uid());

-- Explicitly revoke anonymous access on private/internal tables
revoke all on public.dg_profiles, public.dg_inquiries, public.dg_audit_log, public.dg_search_briefs,
  public.dg_entity_translations, public.dg_locale_live_pointers, public.dg_offer_terms,
  public.dg_campaigns, public.dg_locale_collections, public.dg_redirects, public.dg_releases,
  public.dg_brand_settings, public.dg_media_assets, public.dg_entities from anon;

-- Default primary brand settings row
insert into public.dg_brand_settings (id, brand_name, whatsapp_e164, email_public)
values ('primary', 'AHMED DG', '966507432678', 'ahmed.fathi.smaili2009@gmail.com')
on conflict (id) do nothing;
