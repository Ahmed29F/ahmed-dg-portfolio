-- AHMED DG V6 Migration 000005: Complete No-Code CMS Schema
-- Extends V4/V5 tables idempotently; zero destructive drops; preserves all 27+ projects and RLS.

-- 1. Many-to-many project <-> nested categories
create table if not exists public.dg_project_categories (
  entity_id uuid not null references public.dg_entities(id) on delete cascade,
  category_id uuid not null references public.dg_categories(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (entity_id, category_id)
);

create index if not exists idx_dg_proj_cat_cat on public.dg_project_categories(category_id);

alter table public.dg_project_categories enable row level security;
revoke all on public.dg_project_categories from anon;

drop policy if exists dg_proj_cat_staff_select on public.dg_project_categories;
create policy dg_proj_cat_staff_select on public.dg_project_categories
  for select to authenticated using (public.dg_is_role(array['owner', 'editor', 'reviewer', 'deployer']));

drop policy if exists dg_proj_cat_staff_insert on public.dg_project_categories;
create policy dg_proj_cat_staff_insert on public.dg_project_categories
  for insert to authenticated with check (public.dg_is_role(array['owner', 'editor']));

drop policy if exists dg_proj_cat_staff_delete on public.dg_project_categories;
create policy dg_proj_cat_staff_delete on public.dg_project_categories
  for delete to authenticated using (public.dg_is_role(array['owner', 'editor']));

-- Backfill existing single category_id relations idempotently
insert into public.dg_project_categories (entity_id, category_id)
select id, category_id from public.dg_entities where category_id is not null
on conflict (entity_id, category_id) do nothing;

-- 2. Cycle prevention trigger on dg_categories (reject self / descendant loops)
create or replace function public.dg_check_category_cycle()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  cur uuid;
  depth integer := 0;
begin
  if new.parent_id is null then
    return new;
  end if;
  if new.parent_id = new.id then
    raise exception 'Category cycle rejected: category cannot be its own parent';
  end if;
  cur := new.parent_id;
  while cur is not null and depth < 32 loop
    if cur = new.id then
      raise exception 'Category cycle rejected: descendant cannot become ancestor';
    end if;
    select parent_id into cur from public.dg_categories where id = cur;
    depth := depth + 1;
  end loop;
  if depth >= 32 then
    raise exception 'Category nesting depth limit (32) exceeded';
  end if;
  return new;
end;
$$;

drop trigger if exists trg_dg_categories_no_cycle on public.dg_categories;
create trigger trg_dg_categories_no_cycle
  before insert or update of parent_id on public.dg_categories
  for each row execute function public.dg_check_category_cycle();

-- 3. Singleton V6 site settings (brand, safe palette, typography, 3D hero, motion, nav, footer)
create table if not exists public.dg_site_settings (
  id text primary key default 'default' check (id = 'default'),
  brand_name text not null default 'AHMED DG',
  logo_text text not null default 'DG',
  logo_url text not null default '',
  palette jsonb not null default '{"bg":"#14232C","surface":"#203941","ivory":"#F4F1E9","silver":"#B7C9CC","accent":"#72BDB7","paper":"#F4F1E9","ink":"#14232C"}'::jsonb,
  typography jsonb not null default '{"ar":"IBM Plex Sans Arabic","en":"Plus Jakarta Sans","baseSizePx":17}'::jsonb,
  hero_3d_config jsonb not null default '{"enabled":true,"model":"glass-dg","lightIntensity":1.2,"speed":1.0,"fallbackPoster":"/media/dg-hero-poster.svg"}'::jsonb,
  motion_config jsonb not null default '{"enabled":true,"preset":"editorial","scrollTurnDeg":18}'::jsonb,
  navigation jsonb not null default '{"ar":[{"label":"الأعمال","path":"work/"},{"label":"الخدمات","path":"services/"},{"label":"عن أحمد","path":"#about"},{"label":"تواصل","path":"#contact"}],"en":[{"label":"Work","path":"work/"},{"label":"Services","path":"services/"},{"label":"About","path":"#about"},{"label":"Contact","path":"#contact"}]}'::jsonb,
  footer jsonb not null default '{"ar":"أحمد — مواقع، متاجر، برمجة، وأفلام منتجات.","en":"Ahmed — Websites, storefronts, tools, and product films."}'::jsonb,
  socials jsonb not null default '[]'::jsonb,
  updated_by uuid references auth.users(id),
  updated_at timestamptz not null default now()
);

alter table public.dg_site_settings enable row level security;
revoke all on public.dg_site_settings from anon;

drop policy if exists dg_site_settings_public_read on public.dg_site_settings;
create policy dg_site_settings_public_read on public.dg_site_settings
  for select using (true);

drop policy if exists dg_site_settings_owner_write on public.dg_site_settings;
create policy dg_site_settings_owner_write on public.dg_site_settings
  for all to authenticated
  using (public.dg_is_role(array['owner']))
  with check (public.dg_is_role(array['owner']));

insert into public.dg_site_settings (id) values ('default')
on conflict (id) do nothing;

-- 4. Extend existing dg_media_assets with V6 editorial metadata & usage protection refs
alter table public.dg_media_assets
  add column if not exists public_url text not null default '',
  add column if not exists kind text not null default 'image',
  add column if not exists alt_ar text not null default '',
  add column if not exists alt_en text not null default '',
  add column if not exists rights_note text not null default '',
  add column if not exists usage_refs jsonb not null default '[]'::jsonb;

-- 5. Allow owner/editor to manage dg_media_assets and dg_search_briefs cleanly
drop policy if exists dg_media_assets_staff_select on public.dg_media_assets;
create policy dg_media_assets_staff_select on public.dg_media_assets
  for select to authenticated using (public.dg_is_role(array['owner', 'editor', 'reviewer', 'deployer']));

drop policy if exists dg_media_assets_staff_insert on public.dg_media_assets;
create policy dg_media_assets_staff_insert on public.dg_media_assets
  for insert to authenticated with check (public.dg_is_role(array['owner', 'editor']));

drop policy if exists dg_media_assets_staff_update on public.dg_media_assets;
create policy dg_media_assets_staff_update on public.dg_media_assets
  for update to authenticated
  using (public.dg_is_role(array['owner', 'editor']))
  with check (public.dg_is_role(array['owner', 'editor']));

drop policy if exists dg_media_assets_owner_delete on public.dg_media_assets;
create policy dg_media_assets_owner_delete on public.dg_media_assets
  for delete to authenticated using (public.dg_is_role(array['owner']));

-- 6. Extend storage bucket dg-media to allow glb/gltf/svg/vtt safe assets up to 20MB
update storage.buckets
set file_size_limit = 20971520,
    allowed_mime_types = array['image/webp', 'image/png', 'image/jpeg', 'image/avif', 'image/svg+xml', 'video/mp4', 'video/webm', 'text/vtt', 'model/gltf-binary']
where id = 'dg-media';
