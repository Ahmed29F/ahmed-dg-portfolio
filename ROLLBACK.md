# AHMED DG V4 — Rollback Runbook

Live production (`main` -> GitHub Pages) stays untouched until the owner explicitly reviews and merges this release candidate branch.

## 1. Roll Back a Single Locale Pointer (No Impact on Counterpart)
```sql
-- Example: restore Arabic pointer for one entity to previous approved revision
update public.dg_locale_live_pointers
set published_revision = <PREVIOUS_REVISION>,
    expected_parent_hash = (select parent_hash from public.dg_locale_live_pointers where entity_id = '<ENTITY_UUID>' and locale = 'ar')
where entity_id = '<ENTITY_UUID>' and locale = 'ar';
```
Because `dg_locale_live_pointers` is keyed by `(entity_id, locale)`, rolling back `ar` leaves `en` completely untouched on its current live revision.

## 2. Roll Back Database Schema
All V4 tables use additive `dg_*` names. Original `04-DATA/` and `05-SITE/src/data/normalized-projects.json` remain intact in Git.
To revert the staging DB to a prior state, restore from your Supabase snapshot or drop `dg_*` tables in reverse dependency order only inside an isolated staging environment.

## 3. Roll Back Static Build / Git Release
- Before merge: simply switch back to `main` (`git switch main`). Baseline commit is `b13fa7bed904e8906a2430b7410dbb34d79f133b`.
- After future merge: revert the merge commit (`git revert -m 1 <MERGE_SHA>`) and re-run `Deploy Ahmed DG Portfolio to GitHub Pages`.

## 4. Verify After Rollback
1. Run `node --test tests/markets-contract.test.mjs` inside `05-SITE`.
2. Rebuild with `SITE_URL=https://ahmed29f.github.io BASE_PATH=/ahmed-dg-portfolio/ npm run build`.
3. Re-run `python v4/check_html.py source/05-SITE/dist .run/expected-subpath.json`.
