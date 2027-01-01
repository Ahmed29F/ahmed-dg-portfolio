-- Fix search_path for pgcrypto digest() inside SECURITY DEFINER RPC + trigger,
-- and enforce explicit 42501 role check before draft check in dg_guard_live_pointer().

create or replace function public.dg_validate_translation()
returns trigger
language plpgsql
set search_path = public, extensions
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

create or replace function public.dg_approve_translation(target_id uuid)
returns public.dg_entity_translations
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  res public.dg_entity_translations;
begin
  if not public.dg_is_role(array['owner', 'reviewer']) then
    raise exception 'Only reviewer or owner can approve translations' using errcode = '42501';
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

create or replace function public.dg_guard_live_pointer()
returns trigger
language plpgsql
set search_path = public, extensions
as $$
declare
  tr record;
begin
  if current_user = 'authenticated' and not public.dg_is_role(array['owner']) then
    raise exception 'Only owner can publish live locale pointers' using errcode = '42501';
  end if;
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
