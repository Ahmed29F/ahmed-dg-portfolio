-- AHMED DG V8.4 — Private Admin Workspace Storage Bucket & Placements Column
-- Safe, additive, idempotent migration (does NOT lock out owner before TOTP enrollment).

-- 1) Ensure placements column exists on dg_site_settings
alter table if exists public.dg_site_settings
  add column if not exists placements jsonb not null default '[]'::jsonb;

-- 2) Helper: true only when JWT has verified MFA (aal2)
create or replace function public.dg_is_verified_mfa()
returns boolean
language sql
stable
set search_path = public
as $$
  select coalesce((auth.jwt() ->> 'aal') = 'aal2', false);
$$;

-- 3) Private Storage bucket for the authenticated admin workspace bundle (public = false)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'dg-admin-private',
  'dg-admin-private',
  false,
  5242880,
  array['application/json']
)
on conflict (id) do update
  set public = false,
      file_size_limit = 5242880,
      allowed_mime_types = array['application/json'];

-- 4) Strict owner + aal2 read policy on private admin bucket (zero anon/non-owner access)
drop policy if exists dg_admin_private_owner_aal2_read on storage.objects;
create policy dg_admin_private_owner_aal2_read on storage.objects
  for select to authenticated
  using (
    bucket_id = 'dg-admin-private'
    and public.dg_is_role(array['owner'])
    and public.dg_is_verified_mfa()
  );

drop policy if exists dg_admin_private_owner_aal2_write on storage.objects;
create policy dg_admin_private_owner_aal2_write on storage.objects
  for all to authenticated
  using (
    bucket_id = 'dg-admin-private'
    and public.dg_is_role(array['owner'])
    and public.dg_is_verified_mfa()
  )
  with check (
    bucket_id = 'dg-admin-private'
    and public.dg_is_role(array['owner'])
    and public.dg_is_verified_mfa()
  );
