-- AHMED DG V8.5 — Enforce verified MFA (aal2) across all sensitive owner/staff CMS mutations
-- Safe to apply now: verified real owner UID 6374031e-df69-4d09-bd31-87eec9668d1c has verifiedTotp = 1.
-- Self-read policy dg_profiles_self_select remains open to authenticated users for login/role discovery.

do $$
begin
  -- Core owner/staff write policies
  if exists (select 1 from pg_policies where schemaname='public' and tablename='dg_profiles' and policyname='dg_profiles_owner_all') then
    alter policy dg_profiles_owner_all on public.dg_profiles
      using (public.dg_is_role(array['owner']) and public.dg_is_verified_mfa())
      with check (public.dg_is_role(array['owner']) and public.dg_is_verified_mfa());
  end if;

  if exists (select 1 from pg_policies where schemaname='public' and tablename='dg_brand_settings' and policyname='dg_brand_owner_all') then
    alter policy dg_brand_owner_all on public.dg_brand_settings
      using (public.dg_is_role(array['owner']) and public.dg_is_verified_mfa())
      with check (public.dg_is_role(array['owner']) and public.dg_is_verified_mfa());
  end if;

  if exists (select 1 from pg_policies where schemaname='public' and tablename='dg_site_settings' and policyname='dg_site_settings_owner_write') then
    alter policy dg_site_settings_owner_write on public.dg_site_settings
      using (public.dg_is_role(array['owner']) and public.dg_is_verified_mfa())
      with check (public.dg_is_role(array['owner']) and public.dg_is_verified_mfa());
  end if;

  if exists (select 1 from pg_policies where schemaname='public' and tablename='dg_entities' and policyname='dg_entities_owner_all') then
    alter policy dg_entities_owner_all on public.dg_entities
      using (public.dg_is_role(array['owner']) and public.dg_is_verified_mfa())
      with check (public.dg_is_role(array['owner']) and public.dg_is_verified_mfa());
  end if;

  if exists (select 1 from pg_policies where schemaname='public' and tablename='dg_entity_translations' and policyname='dg_trans_owner_all') then
    alter policy dg_trans_owner_all on public.dg_entity_translations
      using (public.dg_is_role(array['owner']) and public.dg_is_verified_mfa())
      with check (public.dg_is_role(array['owner']) and public.dg_is_verified_mfa());
  end if;

  if exists (select 1 from pg_policies where schemaname='public' and tablename='dg_locale_live_pointers' and policyname='dg_live_owner_all') then
    alter policy dg_live_owner_all on public.dg_locale_live_pointers
      using (public.dg_is_role(array['owner']) and public.dg_is_verified_mfa())
      with check (public.dg_is_role(array['owner']) and public.dg_is_verified_mfa());
  end if;

  if exists (select 1 from pg_policies where schemaname='public' and tablename='dg_categories' and policyname='dg_categories_owner_editor_insert') then
    alter policy dg_categories_owner_editor_insert on public.dg_categories
      with check (public.dg_is_role(array['owner', 'editor']) and public.dg_is_verified_mfa());
  end if;

  if exists (select 1 from pg_policies where schemaname='public' and tablename='dg_categories' and policyname='dg_categories_owner_editor_update') then
    alter policy dg_categories_owner_editor_update on public.dg_categories
      using (public.dg_is_role(array['owner', 'editor']) and public.dg_is_verified_mfa())
      with check (public.dg_is_role(array['owner', 'editor']) and public.dg_is_verified_mfa());
  end if;

  if exists (select 1 from pg_policies where schemaname='public' and tablename='dg_categories' and policyname='dg_categories_owner_delete') then
    alter policy dg_categories_owner_delete on public.dg_categories
      using (public.dg_is_role(array['owner']) and public.dg_is_verified_mfa());
  end if;

  if exists (select 1 from pg_policies where schemaname='public' and tablename='dg_project_categories' and policyname='dg_proj_cat_staff_insert') then
    alter policy dg_proj_cat_staff_insert on public.dg_project_categories
      with check (public.dg_is_role(array['owner', 'editor']) and public.dg_is_verified_mfa());
  end if;

  if exists (select 1 from pg_policies where schemaname='public' and tablename='dg_project_categories' and policyname='dg_proj_cat_staff_delete') then
    alter policy dg_proj_cat_staff_delete on public.dg_project_categories
      using (public.dg_is_role(array['owner', 'editor']) and public.dg_is_verified_mfa());
  end if;

  if exists (select 1 from pg_policies where schemaname='public' and tablename='dg_media_assets' and policyname='dg_media_assets_staff_insert') then
    alter policy dg_media_assets_staff_insert on public.dg_media_assets
      with check (public.dg_is_role(array['owner', 'editor']) and public.dg_is_verified_mfa());
  end if;

  if exists (select 1 from pg_policies where schemaname='public' and tablename='dg_media_assets' and policyname='dg_media_assets_staff_update') then
    alter policy dg_media_assets_staff_update on public.dg_media_assets
      using (public.dg_is_role(array['owner', 'editor']) and public.dg_is_verified_mfa())
      with check (public.dg_is_role(array['owner', 'editor']) and public.dg_is_verified_mfa());
  end if;

  if exists (select 1 from pg_policies where schemaname='public' and tablename='dg_media_assets' and policyname='dg_media_assets_owner_delete') then
    alter policy dg_media_assets_owner_delete on public.dg_media_assets
      using (public.dg_is_role(array['owner']) and public.dg_is_verified_mfa());
  end if;

  if exists (select 1 from pg_policies where schemaname='public' and tablename='dg_offer_terms' and policyname='dg_offers_owner_all') then
    alter policy dg_offers_owner_all on public.dg_offer_terms
      using (public.dg_is_role(array['owner']) and public.dg_is_verified_mfa())
      with check (public.dg_is_role(array['owner']) and public.dg_is_verified_mfa());
  end if;

  if exists (select 1 from pg_policies where schemaname='public' and tablename='dg_campaigns' and policyname='dg_campaigns_owner_all') then
    alter policy dg_campaigns_owner_all on public.dg_campaigns
      using (public.dg_is_role(array['owner']) and public.dg_is_verified_mfa())
      with check (public.dg_is_role(array['owner']) and public.dg_is_verified_mfa());
  end if;

  if exists (select 1 from pg_policies where schemaname='public' and tablename='dg_search_briefs' and policyname='dg_seo_owner_editor_write') then
    alter policy dg_seo_owner_editor_write on public.dg_search_briefs
      using (public.dg_is_role(array['owner', 'editor']) and public.dg_is_verified_mfa())
      with check (public.dg_is_role(array['owner', 'editor']) and public.dg_is_verified_mfa());
  end if;

  if exists (select 1 from pg_policies where schemaname='public' and tablename='dg_releases' and policyname='dg_releases_owner_all') then
    alter policy dg_releases_owner_all on public.dg_releases
      using (public.dg_is_role(array['owner']) and public.dg_is_verified_mfa())
      with check (public.dg_is_role(array['owner']) and public.dg_is_verified_mfa());
  end if;

  if exists (select 1 from pg_policies where schemaname='public' and tablename='dg_releases' and policyname='dg_releases_owner_deployer_insert') then
    alter policy dg_releases_owner_deployer_insert on public.dg_releases
      with check (public.dg_is_role(array['owner', 'deployer']) and public.dg_is_verified_mfa());
  end if;

  if exists (select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='dg_media_bucket_staff_insert') then
    alter policy dg_media_bucket_staff_insert on storage.objects
      with check (bucket_id = 'dg-media' and public.dg_is_role(array['owner', 'editor']) and public.dg_is_verified_mfa());
  end if;

  if exists (select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='dg_media_bucket_staff_update') then
    alter policy dg_media_bucket_staff_update on storage.objects
      using (bucket_id = 'dg-media' and public.dg_is_role(array['owner', 'editor']) and public.dg_is_verified_mfa())
      with check (bucket_id = 'dg-media' and public.dg_is_role(array['owner', 'editor']) and public.dg_is_verified_mfa());
  end if;

  if exists (select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='dg_media_bucket_owner_delete') then
    alter policy dg_media_bucket_owner_delete on storage.objects
      using (bucket_id = 'dg-media' and public.dg_is_role(array['owner']) and public.dg_is_verified_mfa());
  end if;
end $$;

-- Tighten approval RPC to require verified MFA (aal2)
create or replace function public.dg_approve_translation(target_id uuid)
returns public.dg_entity_translations
language plpgsql
security definer
set search_path = public
as $$
declare
  res public.dg_entity_translations;
begin
  if not public.dg_is_role(array['owner', 'reviewer']) or not public.dg_is_verified_mfa() then
    raise exception 'Verified owner/reviewer with AAL2 MFA required to approve translations';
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
