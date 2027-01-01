-- AHMED DG V8.5 — Anti-resurrection deleted legacy project ID registry
-- Non-breaking, additive, idempotent migration.

alter table if exists public.dg_site_settings
  add column if not exists deleted_legacy_ids jsonb not null default '[]'::jsonb;
