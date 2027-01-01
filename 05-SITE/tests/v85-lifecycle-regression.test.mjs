import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { projectSnapshot } from '../scripts/project-snapshot.mjs';

const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const historical = JSON.parse(fs.readFileSync(path.join(siteDir, 'src', 'data', 'normalized-projects.json'), 'utf8'));

test('projectSnapshot excludes trashed and archived entities and strips placements/featuredIds', () => {
  const snap = {
    categories: [{ id: 'cat-1', parent_id: null, slug: 'stores', title_ar: 'متاجر', title_en: 'Stores', sort_order: 1 }],
    siteSettings: {
      deleted_legacy_ids: ['st-01'],
      placements: [
        { entityId: 'tmp-demo-perfume', entityKind: 'project', targetPages: ['home'], slot: 'before-closing', locale: 'both', order: 0, visible: true },
        { entityId: 'st-02', entityKind: 'project', targetPages: ['work'], slot: 'featured', locale: 'both', order: 1, visible: true },
      ],
      hero_3d_config: { featuredIds: ['st-01', 'st-02', 'tmp-demo-perfume'] },
    },
    entities: [
      {
        id: 'uuid-tmp-1',
        legacy_id: 'tmp-demo-perfume',
        entity_kind: 'project',
        archived: true,
        factual_proof: { trashed: true },
        ar: { slug: 'tmp-demo', title: 'تجربة', description: 'وصف', body: [] },
        en: { slug: 'tmp-demo', title: 'Demo', description: 'Desc', body: [] },
      },
      {
        id: 'uuid-live-1',
        legacy_id: 'live-extra-1',
        entity_kind: 'project',
        archived: false,
        factual_proof: {},
        ar: { slug: 'live-extra-1', title: 'مشروع نشط', description: 'وصف', body: [] },
        en: { slug: 'live-extra-1', title: 'Active Extra', description: 'Desc', body: [] },
      },
    ],
  };

  const out = projectSnapshot(snap, historical);
  assert.ok(out.deletedProjectIds.includes('st-01'));
  assert.ok(out.deletedProjectIds.includes('tmp-demo-perfume'));
  assert.equal(out.extraProjects.length, 1);
  assert.equal(out.extraProjects[0].id, 'live-extra-1');
  assert.deepEqual(out.featuredIds, ['st-02']);
  assert.equal(out.placements.length, 1);
  assert.equal(out.placements[0].entityId, 'st-02');
});

test('restoring a previously deleted legacy project brings it back cleanly', () => {
  const snapDeleted = { siteSettings: { deleted_legacy_ids: ['lp-01'] }, categories: [], entities: [] };
  const outDeleted = projectSnapshot(snapDeleted, historical);
  assert.ok(outDeleted.deletedProjectIds.includes('lp-01'));

  const snapRestored = { siteSettings: { deleted_legacy_ids: [] }, categories: [], entities: [] };
  const outRestored = projectSnapshot(snapRestored, historical);
  assert.equal(outRestored.deletedProjectIds.includes('lp-01'), false);
});
