-- AHMED DG V4 Migration 000003:
-- 1. Unlimited nested categories (parent_id self-reference)
-- 2. Supabase Storage bucket 'dg-media' + RLS policies
-- 3. Staff CRUD policies for entities, offers, and campaigns

create table if not exists public.dg_categories (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid references public.dg_categories(id) on delete set null,
  slug text not null unique,
  title_ar text not null,
  title_en text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  check (slug <> '' and slug !~ '(\.\.|/|\\|\s|:|\?|#)')
);

create index if not exists idx_dg_categories_parent on public.dg_categories(parent_id, sort_order);

alter table public.dg_entities
  add column if not exists category_id uuid references public.dg_categories(id) on delete set null;

alter table public.dg_categories enable row level security;
revoke all on public.dg_categories from anon;

drop policy if exists dg_categories_staff_select on public.dg_categories;
create policy dg_categories_staff_select on public.dg_categories
  for select to authenticated using (public.dg_is_role(array['owner', 'editor', 'reviewer', 'deployer']));

drop policy if exists dg_categories_owner_editor_insert on public.dg_categories;
create policy dg_categories_owner_editor_insert on public.dg_categories
  for insert to authenticated with check (public.dg_is_role(array['owner', 'editor']));

drop policy if exists dg_categories_owner_editor_update on public.dg_categories;
create policy dg_categories_owner_editor_update on public.dg_categories
  for update to authenticated
  using (public.dg_is_role(array['owner', 'editor']))
  with check (public.dg_is_role(array['owner', 'editor']));

drop policy if exists dg_categories_owner_delete on public.dg_categories;
create policy dg_categories_owner_delete on public.dg_categories
  for delete to authenticated using (public.dg_is_role(array['owner']));

-- Allow editor to insert new draft entities while owner retains delete/overrides
drop policy if exists dg_entities_editor_insert on public.dg_entities;
create policy dg_entities_editor_insert on public.dg_entities
  for insert to authenticated with check (public.dg_is_role(array['owner', 'editor']));

-- Allow editor to draft campaigns (inactive only); owner manages all
drop policy if exists dg_campaigns_editor_insert on public.dg_campaigns;
create policy dg_campaigns_editor_insert on public.dg_campaigns
  for insert to authenticated with check (public.dg_is_role(array['owner']) or (public.dg_is_role(array['editor']) and active = false));

-- Seed the 5 base categories idempotently
insert into public.dg_categories (slug, title_ar, title_en, sort_order) values
  ('web', 'مواقع وصفحات هبوط', 'Web & Landing Pages', 1),
  ('stores', 'متاجر إلكترونية', 'E-Commerce Stores', 2),
  ('product-visuals', 'تصوير منتجات', 'Product Visuals', 3),
  ('advertising', 'إعلانات وتصاميم', 'Advertising Visuals', 4),
  ('motion', 'موشن وفيديو', 'Motion & Video', 5)
on conflict (slug) do nothing;

-- Public media bucket for approved portfolio derivatives (10 MB limit, safe MIME types only)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('dg-media', 'dg-media', true, 10485760, array['image/webp', 'image/png', 'image/jpeg', 'image/avif', 'video/mp4'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists dg_media_bucket_public_read on storage.objects;
create policy dg_media_bucket_public_read on storage.objects
  for select using (bucket_id = 'dg-media');

drop policy if exists dg_media_bucket_staff_insert on storage.objects;
create policy dg_media_bucket_staff_insert on storage.objects
  for insert to authenticated
  with check (bucket_id = 'dg-media' and public.dg_is_role(array['owner', 'editor']));

drop policy if exists dg_media_bucket_staff_update on storage.objects;
create policy dg_media_bucket_staff_update on storage.objects
  for update to authenticated
  using (bucket_id = 'dg-media' and public.dg_is_role(array['owner', 'editor']))
  with check (bucket_id = 'dg-media' and public.dg_is_role(array['owner', 'editor']));

drop policy if exists dg_media_bucket_owner_delete on storage.objects;
create policy dg_media_bucket_owner_delete on storage.objects
  for delete to authenticated
  using (bucket_id = 'dg-media' and public.dg_is_role(array['owner']));
