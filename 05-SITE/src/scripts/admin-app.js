// AHMED DG V8.5 — Complete Non-Technical 12-View Admin Studio Controller
// Fixes D01 (decoded WA preview, zero overflow), D02 (sidebar/drawer), D03-D06 (visual library, wizard,
// placements, 9 services, readable SAR/USD amounts), D07-D10 (100% AR/EN UI, 23 blocks), D16 (prod publish), D18.
import { createBuilderController } from './admin-builder.js';
import { SAFE_PALETTES, checkCategoryCycle, sanitizePlacement, validateSlug } from '../lib/cms-schema.mjs';
import { clearSensitiveFormInputs } from './admin-auth-v8.js';

const WA_PHONE = '966507432678';
const _gateBoot = window.__dgGateBoot || null;
if (window.__dgGateBoot) { try { delete window.__dgGateBoot; } catch (_) { window.__dgGateBoot = null; } }
const SUPA_URL = (_gateBoot?.supabaseUrl || document.body.dataset.supabaseUrl || '').trim();
const anonKey = (_gateBoot?.supabaseAnon || document.body.dataset.supabaseAnon || '').trim();

let uiLang = 'ar';
let contentLang = 'ar';
let currentView = 'dashboard';
let projTab = 'active';
let wizStep = 1;
let session = null;
let role = null;
let entities = [];
let translations = [];
let pointers = [];
let categories = [];
let offers = [];
let campaigns = [];
let seoBriefs = [];
let releases = [];
let mediaAssets = [];
let placements = [];
let deletedLegacyIds = [];
let siteHeroConfig = {};
let pendingDeleteProject = null;
let publishPollTimer = null;
let publishPollCount = 0;
let dispatchInFlight = false;

const $ = (id) => document.getElementById(id);
const t = (ar, en) => (uiLang === 'ar' ? ar : en);
const setStatus = (msg) => { const el = $('status-msg'); if (el) el.textContent = msg; };

function slugify(str) {
  return String(str || '').toLowerCase().trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '') || `item-${Date.now().toString(36)}`;
}

// D01 Fix: Readable decoded WhatsApp preview (ZERO long percent-encoded URL overflow!)
function renderWaPreview(draft) {
  const box = $('ed-wa-preview');
  if (!box) return;
  const clean = (draft || '').trim();
  box.textContent = clean || t('لا توجد رسالة واتساب مخصّصة بعد.', 'No custom WhatsApp message yet.');
}

const builder = createBuilderController('ar', 'ed-builder-list', 'ed-trash-box', setStatus);
builder.populateTypeSelect($('ed-block-type'));

// View switching (Sidebar desktop + Drawer mobile)
function setDrawerOpen(open) {
  $('ws-sidebar')?.classList.toggle('is-open', open);
  $('ws-backdrop')?.classList.toggle('hidden', !open);
}
function showView(viewKey) {
  currentView = viewKey;
  document.querySelectorAll('[data-view]').forEach((b) => {
    const active = b.getAttribute('data-view') === viewKey;
    b.setAttribute('aria-selected', active ? 'true' : 'false');
    if (active && $('ws-page-title')) $('ws-page-title').textContent = b.textContent;
  });
  document.querySelectorAll('[data-screen]').forEach((s) => s.classList.toggle('hidden', s.getAttribute('data-screen') !== viewKey));
  setDrawerOpen(false);
}
document.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => showView(b.getAttribute('data-view'))));
document.querySelectorAll('[data-jump]').forEach((b) => b.addEventListener('click', () => showView(b.getAttribute('data-jump'))));
$('ws-open-drawer')?.addEventListener('click', () => setDrawerOpen(true));
$('ws-close-drawer')?.addEventListener('click', () => setDrawerOpen(false));
$('ws-backdrop')?.addEventListener('click', () => setDrawerOpen(false));
$('quick-add-btn')?.addEventListener('click', () => { showView('projects'); $('project-wizard')?.classList.remove('hidden'); setWizStep(1); });

// Wizard navigation
function setWizStep(n) {
  wizStep = Math.max(1, Math.min(6, n));
  document.querySelectorAll('[data-wpane]').forEach((p) => p.classList.toggle('hidden', Number(p.getAttribute('data-wpane')) !== wizStep));
  document.querySelectorAll('[data-wstep]').forEach((b) => {
    if (Number(b.getAttribute('data-wstep')) === wizStep) b.setAttribute('aria-current', 'step');
    else b.removeAttribute('aria-current');
  });
  if ($('wiz-prev')) $('wiz-prev').disabled = wizStep === 1;
  if ($('wiz-next')) $('wiz-next').classList.toggle('hidden', wizStep === 6);
}
document.querySelectorAll('[data-wstep]').forEach((b) => b.addEventListener('click', () => setWizStep(Number(b.getAttribute('data-wstep')))));
$('wiz-prev')?.addEventListener('click', () => setWizStep(wizStep - 1));
$('wiz-next')?.addEventListener('click', () => setWizStep(wizStep + 1));
$('toggle-wizard-btn')?.addEventListener('click', () => { $('project-wizard')?.classList.toggle('hidden'); setWizStep(1); });

// D07/D08 Fix: 100% bilingual UI toggle (independent from content language!)
function applyUiLang() {
  const html = $('admin-html');
  html.lang = uiLang; html.dir = uiLang === 'ar' ? 'rtl' : 'ltr';
  if ($('ui-lang-toggle')) $('ui-lang-toggle').textContent = uiLang === 'ar' ? 'EN UI' : 'AR UI';
  document.querySelectorAll('[data-ui-ar]').forEach((el) => {
    const val = el.getAttribute(`data-ui-${uiLang}`);
    if (val) el.textContent = val;
  });
  document.querySelectorAll('[data-ui-ph-ar]').forEach((el) => {
    const val = el.getAttribute(`data-ui-ph-${uiLang}`);
    if (val) el.placeholder = val;
  });
  const activeNav = document.querySelector(`[data-view="${currentView}"]`);
  if (activeNav && $('ws-page-title')) $('ws-page-title').textContent = activeNav.textContent;
  builder.setUiLang(uiLang);
  builder.populateTypeSelect($('ed-block-type'));
  renderAllUI();
}
$('ui-lang-toggle')?.addEventListener('click', () => { uiLang = uiLang === 'ar' ? 'en' : 'ar'; applyUiLang(); });

function switchContentLang(lang) {
  contentLang = lang === 'en' ? 'en' : 'ar';
  $('content-lang-ar')?.classList.toggle('btn-accent', contentLang === 'ar');
  $('content-lang-en')?.classList.toggle('btn-accent', contentLang === 'en');
  fillEditor();
}
$('content-lang-ar')?.addEventListener('click', () => switchContentLang('ar'));
$('content-lang-en')?.addEventListener('click', () => switchContentLang('en'));

async function api(route, opts = {}) {
  const headers = {
    apikey: anonKey,
    'Content-Type': 'application/json',
    ...(session?.access_token ? { Authorization: `Bearer ${session.access_token}` } : {}),
    ...(opts.headers || {}),
  };
  const res = await fetch(`${SUPA_URL}${route}`, { ...opts, headers });
  const text = await res.text();
  if (!res.ok) throw new Error(`${res.status}: ${text.slice(0, 180)}`);
  return text ? JSON.parse(text) : null;
}

const getEntityTitle = (e, loc = uiLang) => {
  const row = latestFor(e.id, loc) || latestFor(e.id, 'ar') || latestFor(e.id, 'en');
  return row?.short_name || row?.title || e.legacy_id || e.id.slice(0, 8);
};
const revisionsFor = (id, loc) => translations.filter((x) => x.entity_id === id && x.locale === loc).sort((a, b) => b.revision - a.revision);
const latestFor = (id, loc) => revisionsFor(id, loc)[0] || null;

function mapStatusLabel(st) {
  const map = {
    draft: t('مسودة', 'Draft'),
    review: t('قيد المراجعة', 'In Review'),
    approved: t('معتمد', 'Approved'),
    queued: t('في الانتظار', 'Queued'),
    pending: t('في الانتظار', 'Queued'),
    building: t('جارٍ البناء', 'Building'),
    deploying: t('جارٍ النشر', 'Deploying'),
    dispatched: t('جارٍ التحقق من الموقع', 'Verifying Live'),
    verifying: t('جارٍ التحقق من الموقع', 'Verifying Live'),
    succeeded: t('تم النشر بنجاح', 'Published successfully'),
    published: t('تم النشر بنجاح', 'Published successfully'),
    failed: t('تعذر النشر', 'Publish failed'),
    awaiting_dispatch_secret: t('بانتظار مفتاح النشر', 'Awaiting Dispatch Secret'),
  };
  return map[st] || st;
}

function isProjectTrashed(e) {
  return Boolean(e?.factual_proof?.trashed);
}
function isProjectArchived(e) {
  return Boolean(e?.archived) && !isProjectTrashed(e);
}
function isProjectActive(e) {
  return !e?.archived && !isProjectTrashed(e);
}
function isProjectPublished(e) {
  return pointers.some((pt) => pt.entity_id === e.id);
}

function stopPublishPolling() {
  if (publishPollTimer) { clearInterval(publishPollTimer); publishPollTimer = null; }
  publishPollCount = 0;
}

function setDispatchButtonsDisabled(disabled) {
  const pb = $('dispatch-production-btn');
  const sb = $('dispatch-staging-btn');
  if (pb) pb.disabled = disabled;
  if (sb) sb.disabled = disabled;
}

function syncPublishStatusUI() {
  const pill = $('pub-status-pill');
  const meta = $('pub-status-meta');
  const openLink = $('pub-open-site-link');
  const latest = releases[0];
  if (!pill) return;

  if (!latest) {
    pill.className = 'badge badge-ok';
    pill.textContent = t('جاهز للنشر', 'Ready to publish');
    if (meta) meta.textContent = t('لا توجد إصدارات مسجّلة من اللوحة بعد.', 'No releases yet.');
    setDispatchButtonsDisabled(false);
    return;
  }

  const st = latest.status;
  const envLabel = latest.target_env === 'production' ? t('الإنتاج العام', 'Production') : t('معاينة', 'Staging');
  const when = (latest.callback_received_at || latest.created_at || '').slice(0, 16).replace('T', ' ');
  const sha = latest.git_sha ? latest.git_sha.slice(0, 7) : '';

  if (st === 'succeeded' || st === 'published') {
    pill.className = 'badge badge-ok';
    pill.textContent = t('تم النشر بنجاح', 'Published successfully');
    if (meta) meta.textContent = `${envLabel} · ${when}${sha ? ` · ${sha}` : ''}`;
    if (openLink) {
      openLink.href = `https://ahmed29f.github.io/ahmed-dg-portfolio/${uiLang}/`;
      openLink.classList.remove('hidden');
    }
    setDispatchButtonsDisabled(false);
    stopPublishPolling();
  } else if (st === 'failed' || st === 'awaiting_dispatch_secret') {
    pill.className = 'badge badge-err';
    pill.textContent = mapStatusLabel(st);
    if (meta) meta.textContent = `${envLabel} · ${when}${latest.error_detail ? ` · ${latest.error_detail}` : ''}`;
    setDispatchButtonsDisabled(false);
    stopPublishPolling();
  } else {
    pill.className = 'badge badge-warn';
    pill.textContent = mapStatusLabel(st);
    if (meta) meta.textContent = `${envLabel} · ${when} · ${t('يتم التحديث تلقائياً كل 5 ثوانٍ...', 'Polling every 5s...')}`;
    setDispatchButtonsDisabled(true);
    ensurePublishPolling();
  }
}

function ensurePublishPolling() {
  if (publishPollTimer) return;
  publishPollCount = 0;
  publishPollTimer = setInterval(async () => {
    publishPollCount++;
    if (publishPollCount > 60 || !session?.access_token) {
      stopPublishPolling();
      setDispatchButtonsDisabled(false);
      return;
    }
    try {
      const rel = await api('/rest/v1/dg_releases?select=id,target_env,locales_included,status,git_sha,github_run_id,github_run_url,error_detail,created_at,callback_received_at&order=created_at.desc&limit=15');
      releases = rel || [];
      renderReleasesTable();
      syncPublishStatusUI();
      if (releases[0]?.status === 'succeeded' && $('status-msg')) {
        setStatus(t('تم النشر بنجاح وتحديث الموقع العام.', 'Published successfully and live site verified.'));
      }
    } catch (_) {}
  }, 5000);
}

function renderReleasesTable() {
  const relTb = $('releases-tbody');
  if (!relTb) return;
  relTb.innerHTML = '';
  releases.forEach((r) => {
    const tr = document.createElement('tr');
    const stClass = r.status === 'succeeded' ? 'badge-ok' : (r.status === 'failed' ? 'badge-err' : 'badge-warn');
    const shortSha = r.git_sha ? r.git_sha.slice(0, 7) : '—';
    const dt = (r.callback_received_at || r.created_at || '').slice(0, 16).replace('T', ' ');
    const runHtml = r.github_run_url ? `<a class="bidi-ltr" href="${r.github_run_url}" target="_blank" rel="noopener">${shortSha}</a>` : `<span class="bidi-ltr">${shortSha}</span>`;
    tr.innerHTML = `<td class="bidi-ltr">${(r.id || '').slice(0, 8)}</td><td>${r.target_env === 'production' ? t('الإنتاج العام', 'Production') : t('معاينة', 'Preview')}</td><td><span class="badge ${stClass}">${mapStatusLabel(r.status)}</span></td><td>${runHtml}</td><td class="bidi-ltr">${dt}</td>`;
    relTb.appendChild(tr);
  });
}

function getDestinationPages() {
  const base = [
    ['home', t('الصفحة الرئيسية (اختياري)', 'Homepage (optional)')],
    ['work', t('معرض الأعمال', 'Portfolio')],
    ['services', t('دليل الخدمات', 'Services Directory')],
  ];
  for (const s of entities.filter((x) => x.entity_kind === 'service')) {
    const slug = latestFor(s.id, 'ar')?.slug || s.legacy_id;
    base.push([`services/${slug}`, getEntityTitle(s)]);
  }
  for (const p of entities.filter((x) => x.entity_kind === 'page' && x.legacy_id !== 'page-home')) {
    const slug = latestFor(p.id, 'ar')?.slug || p.legacy_id;
    base.push([`p/${slug}`, getEntityTitle(p)]);
  }
  return base;
}

function renderAllUI() {
  const allProjects = entities.filter((e) => e.entity_kind === 'project');
  const activeProjects = allProjects.filter(isProjectActive);
  const archivedProjects = allProjects.filter(isProjectArchived);
  const trashedProjects = allProjects.filter(isProjectTrashed);
  const services = entities.filter((e) => e.entity_kind === 'service');
  const draftsCount = translations.filter((x) => x.state === 'draft').length;
  if ($('kpi-projects')) $('kpi-projects').textContent = String(activeProjects.length);
  if ($('kpi-services')) $('kpi-services').textContent = String(services.length);
  if ($('kpi-cats')) $('kpi-cats').textContent = String(categories.length);
  if ($('kpi-drafts')) $('kpi-drafts').textContent = String(draftsCount);

  document.querySelectorAll('[data-proj-tab]').forEach((btn) => {
    const key = btn.getAttribute('data-proj-tab');
    btn.setAttribute('aria-pressed', key === projTab ? 'true' : 'false');
    const count = key === 'active' ? activeProjects.length : key === 'archived' ? archivedProjects.length : trashedProjects.length;
    const lbl = key === 'active' ? t('المشاريع النشطة', 'Active') : key === 'archived' ? t('المؤرشفة', 'Archived') : t('سلة المحذوفات', 'Trash');
    btn.textContent = `${lbl} (${count})`;
  });

  if ($('dash-last-release')) {
    const last = releases[0];
    $('dash-last-release').textContent = last
      ? `${mapStatusLabel(last.status)} · ${last.target_env === 'production' ? t('إنتاج', 'Production') : t('معاينة', 'Preview')} · ${(last.callback_received_at || last.created_at || '').slice(0, 16).replace('T', ' ')}${last.git_sha ? ` · ${last.git_sha.slice(0, 7)}` : ''}`
      : t('لا توجد إصدارات مسجّلة من اللوحة بعد.', 'No dashboard-triggered releases recorded yet.');
  }

  // Visual Project Library with Complete Lifecycle Actions (Active / Archived / Trash)
  const pGrid = $('proj-lib-grid');
  if (pGrid) {
    const q = ($('proj-lib-search')?.value || '').trim().toLowerCase();
    const catF = $('proj-lib-filter-cat')?.value || 'all';
    const sourceList = projTab === 'active' ? activeProjects : projTab === 'archived' ? archivedProjects : trashedProjects;
    pGrid.innerHTML = '';
    const filtered = sourceList.filter((p) => {
      const ttl = `${getEntityTitle(p, 'ar')} ${getEntityTitle(p, 'en')} ${p.platform || ''} ${p.legacy_id || ''}`.toLowerCase();
      if (q && !ttl.includes(q)) return false;
      if (catF !== 'all' && p.category_id !== catF && p.site_category !== catF) return false;
      return true;
    });
    if (filtered.length === 0) {
      const emptyMsg = projTab === 'trash'
        ? t('سلة المحذوفات فارغة حالياً.', 'Trash is empty.')
        : projTab === 'archived'
          ? t('لا توجد مشاريع مؤرشفة.', 'No archived projects.')
          : t('لا توجد مشاريع مطابقة حالياً.', 'No matching projects.');
      pGrid.innerHTML = `<p style="color:var(--ad-muted);margin:8px 0;">${emptyMsg}</p>`;
    } else {
      filtered.forEach((p) => {
        const card = document.createElement('article');
        card.className = 'proj-card';
        card.setAttribute('data-project-id', p.legacy_id || p.id);
        const tr = latestFor(p.id, uiLang) || latestFor(p.id, 'ar');
        const img = tr?.hero?.imageUrl ? (tr.hero.imageUrl.startsWith('http') ? tr.hero.imageUrl : `https://ahmed29f.github.io/ahmed-dg-portfolio${tr.hero.imageUrl.startsWith('/') ? '' : '/'}${tr.hero.imageUrl}`) : '';
        if (img) { const im = document.createElement('img'); im.src = img; im.alt = getEntityTitle(p); im.loading = 'lazy'; card.appendChild(im); }
        const body = document.createElement('div'); body.className = 'proj-card-body';
        const st = isProjectPublished(p) ? 'published' : (tr?.state || 'draft');
        body.innerHTML = `<strong></strong><div style="display:flex;gap:6px;flex-wrap:wrap;"><span class="badge">${p.platform || '—'}</span><span class="badge badge-${st === 'approved' || st === 'published' ? 'ok' : 'warn'}">${mapStatusLabel(st)}</span></div>`;
        body.querySelector('strong').textContent = getEntityTitle(p);

        const acts = document.createElement('div');
        acts.className = 'proj-card-actions';

        if (projTab === 'active') {
          const editBtn = document.createElement('button');
          editBtn.type = 'button'; editBtn.className = 'btn btn-sm'; editBtn.textContent = t('تعديل', 'Edit');
          editBtn.addEventListener('click', () => { showView('pages'); if ($('ed-entity')) { $('ed-entity').value = p.id; fillEditor(); } });
          acts.appendChild(editBtn);

          const dupBtn = document.createElement('button');
          dupBtn.type = 'button'; dupBtn.className = 'btn btn-sm'; dupBtn.textContent = t('نسخ', 'Duplicate');
          dupBtn.addEventListener('click', () => duplicateProject(p));
          acts.appendChild(dupBtn);

          if (isProjectPublished(p)) {
            const unpubBtn = document.createElement('button');
            unpubBtn.type = 'button'; unpubBtn.className = 'btn btn-sm'; unpubBtn.textContent = t('إلغاء النشر', 'Unpublish');
            unpubBtn.addEventListener('click', () => unpublishProject(p));
            acts.appendChild(unpubBtn);
          }

          const archBtn = document.createElement('button');
          archBtn.type = 'button'; archBtn.className = 'btn btn-sm'; archBtn.textContent = t('أرشفة', 'Archive');
          archBtn.addEventListener('click', () => archiveProject(p, true));
          acts.appendChild(archBtn);

          const trashBtn = document.createElement('button');
          trashBtn.type = 'button'; trashBtn.className = 'btn btn-sm btn-danger'; trashBtn.textContent = t('نقل للسلة', 'Move to Trash');
          trashBtn.addEventListener('click', () => moveProjectToTrash(p));
          acts.appendChild(trashBtn);
        } else {
          const restoreBtn = document.createElement('button');
          restoreBtn.type = 'button'; restoreBtn.className = 'btn btn-sm btn-accent'; restoreBtn.textContent = t('استعادة', 'Restore');
          restoreBtn.addEventListener('click', () => restoreProject(p));
          acts.appendChild(restoreBtn);

          const delBtn = document.createElement('button');
          delBtn.type = 'button'; delBtn.className = 'btn btn-sm btn-danger'; delBtn.textContent = t('حذف نهائي', 'Delete Permanently');
          delBtn.addEventListener('click', () => openDeleteConfirm(p));
          acts.appendChild(delBtn);
        }

        body.appendChild(acts);
        card.appendChild(body);
        pGrid.appendChild(card);
      });
    }
  }

  // Filter category dropdown
  const pCatSel = $('proj-lib-filter-cat');
  if (pCatSel) {
    const prev = pCatSel.value;
    pCatSel.innerHTML = `<option value="all">${t('كل التصنيفات', 'All categories')}</option>`;
    categories.forEach((c) => { const o = document.createElement('option'); o.value = c.id; o.textContent = uiLang === 'ar' ? c.title_ar : c.title_en; pCatSel.appendChild(o); });
    if (prev) pCatSel.value = prev;
  }

  // Categories tree & parent selector
  const cParent = $('cat-parent');
  const cTree = $('cat-tree');
  if (cParent) {
    cParent.innerHTML = `<option value="">${t('تصنيف رئيسي (بدون أب)', 'Root category')}</option>`;
    categories.forEach((c) => { const o = document.createElement('option'); o.value = c.id; o.textContent = uiLang === 'ar' ? c.title_ar : c.title_en; cParent.appendChild(o); });
  }
  if (cTree) {
    cTree.innerHTML = '';
    categories.forEach((c) => {
      const li = document.createElement('li');
      const parentName = c.parent_id ? (categories.find((x) => x.id === c.parent_id)?.[`title_${uiLang}`] || '') : '';
      const sp = document.createElement('span');
      sp.textContent = `${parentName ? `${parentName} ← ` : ''}${c.title_ar} / ${c.title_en}`;
      li.appendChild(sp);
      cTree.appendChild(li);
    });
  }

  // Project wizard category checkboxes
  const multiCat = $('prj-cats-multi');
  if (multiCat) {
    multiCat.innerHTML = '';
    categories.forEach((c) => {
      const lbl = document.createElement('label'); lbl.className = 'inline-check';
      lbl.innerHTML = `<input type="checkbox" data-cat-check value="${c.id}" /><span></span>`;
      lbl.querySelector('span').textContent = uiLang === 'ar' ? c.title_ar : c.title_en;
      multiCat.appendChild(lbl);
    });
  }

  // D05 Visual Placements selectors (ZERO manual IDs/commas!)
  const destPages = getDestinationPages();
  for (const boxId of ['pl-pages-boxes', 'prj-wiz-placements']) {
    const box = $(boxId);
    if (!box) continue;
    box.innerHTML = '';
    destPages.forEach(([key, label]) => {
      const lbl = document.createElement('label'); lbl.className = 'inline-check';
      lbl.innerHTML = `<input type="checkbox" data-pl-page="${boxId}" value="${key}" /><span></span>`;
      lbl.querySelector('span').textContent = label;
      box.appendChild(lbl);
    });
  }
  const plEntSel = $('pl-entity-select');
  if (plEntSel) {
    plEntSel.innerHTML = '';
    entities.filter((x) => x.entity_kind === 'project' || x.entity_kind === 'service').forEach((e) => {
      const o = document.createElement('option');
      o.value = `${e.entity_kind}:${e.legacy_id || e.id}`;
      o.textContent = `${e.entity_kind === 'service' ? t('خدمة', 'Service') : t('مشروع', 'Project')}: ${getEntityTitle(e)}`;
      plEntSel.appendChild(o);
    });
  }
  renderPlacementsList();

  // Media Library grid
  const mGrid = $('media-grid');
  if (mGrid) {
    mGrid.innerHTML = '';
    mediaAssets.forEach((m) => {
      const tile = document.createElement('div'); tile.className = 'media-tile';
      if (m.kind === 'video') { const v = document.createElement('video'); v.src = m.public_url; v.muted = true; tile.appendChild(v); }
      else { const im = document.createElement('img'); im.src = m.public_url; im.alt = m.alt_ar || ''; im.loading = 'lazy'; tile.appendChild(im); }
      const foot = document.createElement('div'); foot.className = 'media-tile-foot';
      const useBtn = document.createElement('button'); useBtn.type = 'button'; useBtn.className = 'btn btn-sm';
      useBtn.textContent = t('اختيار كغلاف', 'Use as Cover');
      useBtn.addEventListener('click', () => { if ($('prj-hero')) $('prj-hero').value = m.public_url; setStatus(t('تم تحديد الصورة كغلاف للمشروع الجديد.', 'Image set as cover for new project.')); });
      foot.appendChild(useBtn); tile.appendChild(foot); mGrid.appendChild(tile);
    });
  }

  // Services table (All 9!) & Pricing/Offer selector (D06 fix!)
  const svcTb = $('services-tbody');
  if (svcTb) {
    svcTb.innerHTML = '';
    services.forEach((s) => {
      const tr = document.createElement('tr');
      const tdName = document.createElement('td'); tdName.textContent = getEntityTitle(s);
      const tdPlat = document.createElement('td'); tdPlat.textContent = s.platform || '—';
      const tdAct = document.createElement('td');
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-sm'; b.textContent = t('تعديل', 'Edit');
      b.addEventListener('click', () => { showView('pages'); if ($('ed-entity')) { $('ed-entity').value = s.id; fillEditor(); } });
      tdAct.appendChild(b); tr.append(tdName, tdPlat, tdAct); svcTb.appendChild(tr);
    });
  }
  const offSel = $('off-entity');
  if (offSel) {
    const prev = offSel.value; offSel.innerHTML = '';
    services.forEach((s) => { const o = document.createElement('option'); o.value = s.id; o.textContent = getEntityTitle(s); offSel.appendChild(o); });
    if (prev && services.some((s) => s.id === prev)) offSel.value = prev;
  }

  // Editor entity selector & Builder context
  const edSel = $('ed-entity');
  if (edSel) {
    const prev = edSel.value; edSel.innerHTML = '';
    entities.forEach((e) => {
      const o = document.createElement('option'); o.value = e.id;
      const kindLbl = e.entity_kind === 'service' ? t('خدمة', 'Service') : e.entity_kind === 'project' ? t('مشروع', 'Project') : t('صفحة', 'Page');
      o.textContent = `${kindLbl}: ${getEntityTitle(e)}`;
      edSel.appendChild(o);
    });
    if (prev && entities.some((e) => e.id === prev)) edSel.value = prev;
    fillEditor();
  }
  builder.setContextData({
    projects: activeProjects.map((p) => [p.legacy_id || p.id, getEntityTitle(p)]),
    pages: destPages.map(([k, lbl]) => [`/${contentLang}/${k === 'home' ? '' : `${k}/`}`, lbl]),
  });

  // SEO entity selector
  const seoSel = $('seo-entity');
  if (seoSel) {
    const prev = seoSel.value; seoSel.innerHTML = '';
    entities.forEach((e) => { const o = document.createElement('option'); o.value = e.id; o.textContent = getEntityTitle(e); seoSel.appendChild(o); });
    if (prev && entities.some((e) => e.id === prev)) seoSel.value = prev;
  }

  // Offers table (readable SAR/USD amounts!)
  const offTb = $('offers-tbody');
  if (offTb) {
    offTb.innerHTML = '';
    offers.forEach((o) => {
      const ent = entities.find((e) => e.id === o.entity_id);
      const amt = o.minor_units ? `${(o.minor_units / 100).toLocaleString(uiLang === 'ar' ? 'ar-SA' : 'en-US')} ${o.currency || ''}` : t('حسب النطاق', 'Quote');
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${ent ? getEntityTitle(ent) : '—'}</td><td>${o.locale.toUpperCase()}</td><td>${o.mode}</td><td>${amt}</td><td><span class="badge ${o.approved ? 'badge-ok' : 'badge-warn'}">${o.approved ? t('معتمد', 'Approved') : t('مسودة', 'Draft')}</span></td>`;
      offTb.appendChild(tr);
    });
  }
  const cmpTb = $('camps-tbody');
  if (cmpTb) {
    cmpTb.innerHTML = '';
    campaigns.forEach((c) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${c.campaign_key}</td><td>${c.locale.toUpperCase()}</td><td>${c.channel}</td><td>${c.active ? t('نشطة', 'Active') : t('متوقفة', 'Paused')}</td>`;
      cmpTb.appendChild(tr);
    });
  }
  const seoTb = $('seo-tbody');
  if (seoTb) {
    seoTb.innerHTML = '';
    seoBriefs.forEach((b) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td class="bidi-ltr">${b.canonical_path}</td><td>${b.locale.toUpperCase()}</td><td>${b.indexable ? t('نعم', 'Yes') : t('لا', 'No')}</td>`;
      seoTb.appendChild(tr);
    });
  }
  renderReleasesTable();
  syncPublishStatusUI();
}

function renderPlacementsList() {
  const ul = $('placements-list');
  if (!ul) return;
  ul.innerHTML = '';
  const pagesMap = new Map(getDestinationPages());
  placements.forEach((p, idx) => {
    const li = document.createElement('li');
    const ent = entities.find((e) => e.legacy_id === p.entityId || e.id === p.entityId);
    const destLabels = (p.targetPages || []).map((k) => pagesMap.get(k) || k).join('، ');
    const sp = document.createElement('span');
    sp.textContent = `${ent ? getEntityTitle(ent) : p.entityId} → ${destLabels} (${p.locale}, #${p.order})`;
    const del = document.createElement('button');
    del.type = 'button'; del.className = 'btn btn-sm'; del.textContent = t('إزالة من الصفحة', 'Remove');
    del.addEventListener('click', async () => { placements.splice(idx, 1); await savePlacements(); });
    li.append(sp, del); ul.appendChild(li);
  });
}

function fillEditor() {
  const entityId = $('ed-entity')?.value;
  if (!entityId) return;
  const row = latestFor(entityId, contentLang);
  $('ed-slug').value = row?.slug || '';
  $('ed-title').value = row?.title || '';
  $('ed-desc').value = row?.description || '';
  $('ed-cta').value = row?.cta_text || '';
  $('ed-wa').value = row?.whatsapp_template || '';
  renderWaPreview(row?.whatsapp_template);
  builder.setItems(Array.isArray(row?.body) ? row.body : []);
}

async function loadAll() {
  const [prof, ent, tr, ptr, cats, off, cmp, seo, rel, med, settingsArr] = await Promise.all([
    api(`/rest/v1/dg_profiles?user_id=eq.${session.user.id}&select=role,display_name`),
    api('/rest/v1/dg_entities?select=id,legacy_id,entity_kind,site_category,category_id,platform,is_concept,archived,factual_proof,live_url&order=legacy_id.asc'),
    api('/rest/v1/dg_entity_translations?select=id,entity_id,locale,revision,state,slug,title,short_name,description,hero,cta_text,whatsapp_template,body,content_hash&order=revision.desc'),
    api('/rest/v1/dg_locale_live_pointers?select=entity_id,locale,published_revision,parent_hash'),
    api('/rest/v1/dg_categories?select=id,parent_id,slug,title_ar,title_en,sort_order&order=sort_order.asc'),
    api('/rest/v1/dg_offer_terms?select=id,entity_id,package_key,locale,revision,mode,currency,minor_units,approved'),
    api('/rest/v1/dg_campaigns?select=id,locale,campaign_key,channel,cta_text,terms_summary,active'),
    api('/rest/v1/dg_search_briefs?select=id,entity_id,locale,primary_intent,canonical_path,seo_title,private_notes,indexable'),
    api('/rest/v1/dg_releases?select=id,target_env,locales_included,status,git_sha,github_run_id,github_run_url,error_detail,created_at,callback_received_at&order=created_at.desc&limit=15').catch(() => []),
    api('/rest/v1/dg_media_assets?select=id,storage_path,public_url,kind,alt_ar,alt_en&order=created_at.desc&limit=40').catch(() => []),
    api('/rest/v1/dg_site_settings?id=eq.default&select=*').catch(() => []),
  ]);
  role = prof?.[0]?.role || 'viewer';
  entities = ent || []; translations = tr || []; pointers = ptr || [];
  categories = cats || []; offers = off || []; campaigns = cmp || [];
  seoBriefs = seo || []; releases = rel || []; mediaAssets = med || [];
  const s = settingsArr?.[0];
  if (s) {
    siteHeroConfig = s.hero_3d_config && typeof s.hero_3d_config === 'object' ? { ...s.hero_3d_config } : {};
    deletedLegacyIds = Array.isArray(s.deleted_legacy_ids) ? [...s.deleted_legacy_ids] : [];
    $('set-brand-name').value = s.brand_name || 'AHMED DG';
    $('set-font-size').value = String(s.typography?.baseSizePx || 18);
    $('set-3d-enabled').checked = s.hero_3d_config?.enabled !== false;
    $('set-3d-light').value = String(s.hero_3d_config?.lightIntensity ?? 1.2);
    $('set-3d-speed').value = String(s.hero_3d_config?.speed ?? 1.0);
    $('set-motion-enabled').checked = s.motion_config?.enabled !== false;
    $('set-motion-preset').value = s.motion_config?.preset || 'editorial';
    if ($('set-topics-ar')) $('set-topics-ar').value = Array.isArray(s.contact_topics?.ar) ? s.contact_topics.ar.join(', ') : '';
    if ($('set-topics-en')) $('set-topics-en').value = Array.isArray(s.contact_topics?.en) ? s.contact_topics.en.join(', ') : '';
    if ($('set-synonyms')) $('set-synonyms').value = Array.isArray(s.search_synonyms) ? s.search_synonyms.map((g) => g.join(', ')).join('\n') : '';
    placements = Array.isArray(s.placements) ? s.placements.map((p, i) => sanitizePlacement(p, i)).filter(Boolean) : [];
  }
  if ($('role-badge')) $('role-badge').textContent = role === 'owner' ? t('المالك الموثّق', 'Verified Owner') : role;
  renderAllUI();
  setStatus(t(`تم تحميل ${entities.length} عنصراً و${categories.length} تصنيفاً بنجاح.`, `Loaded ${entities.length} items and ${categories.length} categories.`));
}

// Complete Project Lifecycle Helpers (Duplicate, Unpublish, Archive, Trash, Restore, Permanent Delete)
async function duplicateProject(p) {
  try {
    const suffix = Date.now().toString(36);
    const newLegacy = `${p.legacy_id || 'prj'}-copy-${suffix}`;
    const [created] = await api('/rest/v1/dg_entities', {
      method: 'POST', headers: { Prefer: 'return=representation' },
      body: JSON.stringify({
        legacy_id: newLegacy, entity_kind: 'project', site_category: p.site_category, category_id: p.category_id || null,
        platform: p.platform || '', is_concept: Boolean(p.is_concept), proof_approved: true,
        exposure_rights: 'owner_portfolio_existing', archived: false,
        factual_proof: { ...(p.factual_proof || {}), trashed: false },
      }),
    });
    for (const loc of ['ar', 'en']) {
      const src = latestFor(p.id, loc);
      if (!src) continue;
      await api('/rest/v1/dg_entity_translations', {
        method: 'POST',
        body: JSON.stringify({
          entity_id: created.id, locale: loc, revision: 1, state: 'draft',
          slug: `${src.slug}-copy-${suffix}`, title: `${src.title} (${loc === 'ar' ? 'نسخة' : 'Copy'})`,
          short_name: `${src.short_name || src.title} (${loc === 'ar' ? 'نسخة' : 'Copy'})`,
          description: src.description, hero: src.hero || {}, body: src.body || [],
          cta_text: src.cta_text || (loc === 'ar' ? 'اطلب مثله' : 'Request similar'),
          whatsapp_template: src.whatsapp_template || '', created_by: session.user.id,
        }),
      });
    }
    await loadAll();
    setStatus(t('تم نسخ المشروع كمسودة جديدة.', 'Project duplicated as a new draft.'));
  } catch (err) { setStatus(t(`تعذر النسخ: ${err.message}`, `Duplicate failed: ${err.message}`)); }
}

async function unpublishProject(p) {
  try {
    await api(`/rest/v1/dg_locale_live_pointers?entity_id=eq.${p.id}`, { method: 'DELETE' });
    await loadAll();
    setStatus(t('تم إلغاء نشر المشروع (بقي محفوظاً كمسودة). أعد النشر لتحديث الموقع العام.', 'Project unpublished (kept as draft). Republish to update live site.'));
  } catch (err) { setStatus(t(`تعذر إلغاء النشر: ${err.message}`, `Unpublish failed: ${err.message}`)); }
}

async function archiveProject(p, archived) {
  try {
    const nextProof = { ...(p.factual_proof || {}), trashed: false };
    await api(`/rest/v1/dg_entities?id=eq.${p.id}`, {
      method: 'PATCH', body: JSON.stringify({ archived: Boolean(archived), factual_proof: nextProof }),
    });
    if (archived) {
      await api(`/rest/v1/dg_locale_live_pointers?entity_id=eq.${p.id}`, { method: 'DELETE' }).catch(() => {});
    }
    await loadAll();
    setStatus(archived ? t('تمت أرشفة المشروع.', 'Project archived.') : t('تمت استعادة المشروع من الأرشيف.', 'Project restored from archive.'));
  } catch (err) { setStatus(err.message); }
}

async function moveProjectToTrash(p) {
  try {
    const nextProof = { ...(p.factual_proof || {}), trashed: true, trashed_at: new Date().toISOString() };
    await api(`/rest/v1/dg_entities?id=eq.${p.id}`, {
      method: 'PATCH', body: JSON.stringify({ archived: true, factual_proof: nextProof }),
    });
    await api(`/rest/v1/dg_locale_live_pointers?entity_id=eq.${p.id}`, { method: 'DELETE' }).catch(() => {});
    await loadAll();
    setStatus(t('تم نقل المشروع إلى سلة المحذوفات. يمكنك استعادته أو حذفه نهائياً.', 'Project moved to Trash. You can restore or delete permanently.'));
  } catch (err) { setStatus(err.message); }
}

async function restoreProject(p) {
  try {
    const nextProof = { ...(p.factual_proof || {}) };
    delete nextProof.trashed;
    delete nextProof.trashed_at;
    await api(`/rest/v1/dg_entities?id=eq.${p.id}`, {
      method: 'PATCH', body: JSON.stringify({ archived: false, factual_proof: nextProof }),
    });
    if (deletedLegacyIds.includes(p.legacy_id)) {
      deletedLegacyIds = deletedLegacyIds.filter((id) => id !== p.legacy_id);
      await api('/rest/v1/dg_site_settings?id=eq.default', {
        method: 'PATCH', body: JSON.stringify({ deleted_legacy_ids: deletedLegacyIds, updated_by: session.user.id }),
      }).catch(() => {});
    }
    await loadAll();
    setStatus(t('تمت استعادة المشروع بنجاح. اعتمد ثم انشر لتحديث الموقع العام.', 'Project restored. Approve and publish to update live site.'));
  } catch (err) { setStatus(err.message); }
}

function openDeleteConfirm(p) {
  pendingDeleteProject = p;
  const body = $('del-modal-body');
  if (body) {
    body.textContent = t(
      `هل أنت متأكد من الحذف النهائي للمشروع «${getEntityTitle(p, 'ar')}»؟ سيتم حذف بياناته باللغتين وإزالته من التصنيفات وأماكن الظهور والمشاريع المميزة، ولن تُحذف أي وسائط مشتركة مع مشاريع أخرى.`,
      `Permanently delete "${getEntityTitle(p, 'en')}"? Both language versions, category links, placements, and featured references will be removed. Shared media used by other projects will be preserved.`
    );
  }
  $('delete-confirm-modal')?.classList.remove('hidden');
}

async function permanentlyDeleteProject(p) {
  try {
    // 1. Collect candidate media URLs used by this project
    const trs = translations.filter((x) => x.entity_id === p.id);
    const candidateUrls = new Set();
    for (const tr of trs) {
      if (tr?.hero?.imageUrl) candidateUrls.add(tr.hero.imageUrl);
    }
    for (const g of (p.factual_proof?.gallery || [])) if (typeof g === 'string') candidateUrls.add(g);
    for (const v of (p.factual_proof?.videos || [])) if (typeof v === 'string') candidateUrls.add(v);

    // 2. Remove cascading rows (pointers, categories, search briefs, translations, entity)
    await api(`/rest/v1/dg_locale_live_pointers?entity_id=eq.${p.id}`, { method: 'DELETE' });
    await api(`/rest/v1/dg_project_categories?entity_id=eq.${p.id}`, { method: 'DELETE' }).catch(() => {});
    await api(`/rest/v1/dg_search_briefs?entity_id=eq.${p.id}`, { method: 'DELETE' }).catch(() => {});
    await api(`/rest/v1/dg_entity_translations?entity_id=eq.${p.id}`, { method: 'DELETE' });
    await api(`/rest/v1/dg_entities?id=eq.${p.id}`, { method: 'DELETE' });

    // 3. Strip from placements, featuredIds, and record legacy_id in deleted_legacy_ids (anti-resurrection!)
    const idsToStrip = new Set([p.id, p.legacy_id].filter(Boolean));
    placements = placements.filter((pl) => !idsToStrip.has(pl.entityId));
    const nextHeroCfg = { ...siteHeroConfig };
    if (Array.isArray(nextHeroCfg.featuredIds)) {
      nextHeroCfg.featuredIds = nextHeroCfg.featuredIds.filter((fid) => !idsToStrip.has(fid));
    }
    if (p.legacy_id && !deletedLegacyIds.includes(p.legacy_id)) {
      deletedLegacyIds.push(p.legacy_id);
    }
    await api('/rest/v1/dg_site_settings?id=eq.default', {
      method: 'PATCH',
      body: JSON.stringify({
        placements,
        hero_3d_config: nextHeroCfg,
        deleted_legacy_ids: deletedLegacyIds,
        updated_by: session.user.id,
      }),
    }).catch(() => {});

    // 4. Clean up ONLY unreferenced Storage media assets belonging to dg-media
    const otherUrls = new Set();
    for (const tr of translations) {
      if (tr.entity_id === p.id) continue;
      if (tr?.hero?.imageUrl) otherUrls.add(tr.hero.imageUrl);
    }
    for (const oe of entities) {
      if (oe.id === p.id) continue;
      for (const g of (oe.factual_proof?.gallery || [])) if (typeof g === 'string') otherUrls.add(g);
      for (const v of (oe.factual_proof?.videos || [])) if (typeof v === 'string') otherUrls.add(v);
    }
    for (const url of candidateUrls) {
      if (!url || otherUrls.has(url)) continue;
      const asset = mediaAssets.find((m) => m.public_url === url);
      if (!asset) continue;
      const objRel = (asset.storage_path || '').replace(/^dg-media\//, '');
      if (objRel && objRel.startsWith('uploads/')) {
        await fetch(`${SUPA_URL}/storage/v1/object/dg-media/${objRel}`, {
          method: 'DELETE', headers: { apikey: anonKey, Authorization: `Bearer ${session.access_token}` },
        }).catch(() => {});
        await api(`/rest/v1/dg_media_assets?id=eq.${asset.id}`, { method: 'DELETE' }).catch(() => {});
      }
    }

    pendingDeleteProject = null;
    $('delete-confirm-modal')?.classList.add('hidden');
    await loadAll();
    setStatus(t('تم حذف المشروع نهائياً وتنظيف ارتباطاته. انشر التغييرات لتحديث الموقع العام.', 'Project permanently deleted. Publish to update live site.'));
  } catch (err) {
    $('delete-confirm-modal')?.classList.add('hidden');
    setStatus(t(`تعذر الحذف النهائي: ${err.message}`, `Permanent delete failed: ${err.message}`));
  }
}

async function savePlacements() {
  await api('/rest/v1/dg_site_settings?id=eq.default', {
    method: 'PATCH', body: JSON.stringify({ placements, updated_by: session.user.id }),
  });
  renderPlacementsList();
  setStatus(t('تم حفظ أماكن الظهور بنجاح.', 'Placements saved.'));
}

async function enterWorkspace(activeSession) {
  session = activeSession;
  clearSensitiveFormInputs();
  document.body.classList.remove('auth-mode');
  $('auth-view')?.classList.add('hidden');
  $('app-view')?.classList.remove('hidden');
  showView('dashboard');
  await loadAll();
}
window.__dgMountAdminWorkspace = enterWorkspace;

$('logout-btn')?.addEventListener('click', () => {
  stopPublishPolling();
  if (_gateBoot?.onSignOut) { _gateBoot.onSignOut(); return; }
  session = null; $('app-view')?.classList.add('hidden'); $('auth-view')?.classList.remove('hidden'); document.body.classList.add('auth-mode');
});

document.querySelectorAll('[data-proj-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    projTab = btn.getAttribute('data-proj-tab') || 'active';
    renderAllUI();
  });
});
$('del-modal-cancel')?.addEventListener('click', () => {
  pendingDeleteProject = null;
  $('delete-confirm-modal')?.classList.add('hidden');
});
$('del-modal-confirm')?.addEventListener('click', () => {
  if (pendingDeleteProject) permanentlyDeleteProject(pendingDeleteProject);
});

$('proj-lib-search')?.addEventListener('input', renderAllUI);
$('proj-lib-filter-cat')?.addEventListener('change', renderAllUI);
$('ed-entity')?.addEventListener('change', fillEditor);
$('ed-wa')?.addEventListener('input', (e) => renderWaPreview(e.target.value));
$('ed-add-block')?.addEventListener('click', () => {
  builder.add($('ed-block-type').value, $('ed-block-text').value.trim());
  $('ed-block-text').value = '';
});
$('pg-undo')?.addEventListener('click', () => builder.undo());
$('pg-redo')?.addEventListener('click', () => builder.redo());
$('pg-preview-mob')?.addEventListener('click', () => {
  const w = $('ed-preview-wrap'); w.classList.remove('hidden'); w.dataset.mode = 'mobile';
  $('ed-preview-iframe').src = `https://ahmed29f.github.io/ahmed-dg-portfolio/${contentLang}/`;
});
$('pg-preview-desk')?.addEventListener('click', () => {
  const w = $('ed-preview-wrap'); w.classList.remove('hidden'); w.dataset.mode = 'desktop';
  $('ed-preview-iframe').src = `https://ahmed29f.github.io/ahmed-dg-portfolio/${contentLang}/`;
});

$('ed-save-draft')?.addEventListener('click', async () => {
  try {
    const entityId = $('ed-entity').value;
    const latest = latestFor(entityId, contentLang);
    const slug = $('ed-slug').value.trim() || latest?.slug || 'page';
    if (!validateSlug(slug)) { setStatus(t('الرابط المختصر غير صالح.', 'Invalid slug.')); return; }
    const nextRev = (latest?.revision || 0) + 1;
    const body = builder.getItems();
    await api('/rest/v1/dg_entity_translations', {
      method: 'POST',
      body: JSON.stringify({
        entity_id: entityId, locale: contentLang, revision: nextRev, state: 'draft', slug,
        title: $('ed-title').value.trim(), description: $('ed-desc').value.trim(),
        cta_text: $('ed-cta').value.trim(), whatsapp_template: $('ed-wa').value.trim(),
        body, section_order: body.map((_, i) => i), created_by: session.user.id,
      }),
    });
    await loadAll();
    setStatus(t(`تم حفظ المسودة #${nextRev}.`, `Draft #${nextRev} saved.`));
  } catch (err) { setStatus(t(`تعذر الحفظ: ${err.message}`, `Save failed: ${err.message}`)); }
});

$('ed-approve')?.addEventListener('click', async () => {
  try {
    const latest = latestFor($('ed-entity').value, contentLang);
    if (!latest) return;
    await api('/rest/v1/rpc/dg_approve_translation', { method: 'POST', body: JSON.stringify({ target_id: latest.id }) });
    await loadAll();
    setStatus(t('جاهز للمعاينة — تم اعتماد النسخة.', 'Ready for preview — revision approved.'));
  } catch (err) { setStatus(err.message); }
});

$('ed-publish')?.addEventListener('click', async () => {
  try {
    const entityId = $('ed-entity').value;
    const latest = latestFor(entityId, contentLang);
    if (!latest) return;
    const curPtr = pointers.find((p) => p.entity_id === entityId && p.locale === contentLang);
    if (curPtr) {
      await api(`/rest/v1/dg_locale_live_pointers?entity_id=eq.${entityId}&locale=eq.${contentLang}`, {
        method: 'PATCH', body: JSON.stringify({ published_revision: latest.revision, expected_parent_hash: curPtr.parent_hash, published_by: session.user.id }),
      });
    } else {
      await api('/rest/v1/dg_locale_live_pointers', {
        method: 'POST', body: JSON.stringify({ entity_id: entityId, locale: contentLang, published_revision: latest.revision, published_by: session.user.id }),
      });
    }
    await loadAll();
    setStatus(t('تم تجهيز النسخة للنشر — انتقل إلى «النشر والإصدارات» لإطلاقها.', 'Queued for release — open Publish & Releases to deploy.'));
  } catch (err) { setStatus(err.message); }
});

$('ed-rollback')?.addEventListener('click', async () => {
  try {
    const entityId = $('ed-entity').value;
    const curPtr = pointers.find((p) => p.entity_id === entityId && p.locale === contentLang);
    const prev = revisionsFor(entityId, contentLang).find((r) => r.revision < (curPtr?.published_revision || 0) && ['approved', 'published'].includes(r.state));
    if (!curPtr || !prev) { setStatus(t('لا يوجد إصدار سابق معتمد.', 'No previous approved revision.')); return; }
    await api(`/rest/v1/dg_locale_live_pointers?entity_id=eq.${entityId}&locale=eq.${contentLang}`, {
      method: 'PATCH', body: JSON.stringify({ published_revision: prev.revision, expected_parent_hash: curPtr.parent_hash, published_by: session.user.id }),
    });
    await loadAll();
    setStatus(t('استعادة الإصدار السابق تمت بنجاح.', 'Previous revision restored.'));
  } catch (err) { setStatus(err.message); }
});

// Categories & Visual Placements
$('cat-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const slug = $('cat-slug').value.trim() || slugify($('cat-en').value);
    const parentId = $('cat-parent').value || null;
    if (!validateSlug(slug) || checkCategoryCycle(categories, null, parentId)) { setStatus(t('بيانات التصنيف غير صالحة.', 'Invalid category.')); return; }
    await api('/rest/v1/dg_categories', { method: 'POST', body: JSON.stringify({ slug, parent_id: parentId, title_ar: $('cat-ar').value.trim(), title_en: $('cat-en').value.trim(), sort_order: categories.length + 1 }) });
    $('cat-form').reset(); await loadAll();
    setStatus(t('تم حفظ التصنيف بنجاح.', 'Category saved.'));
  } catch (err) { setStatus(err.message); }
});

$('placement-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const [kind, id] = ($('pl-entity-select').value || ':').split(':');
    const targetPages = Array.from(document.querySelectorAll('[data-pl-page="pl-pages-boxes"]:checked')).map((el) => el.value);
    if (!id || targetPages.length === 0) { setStatus(t('اختر صفحة واحدة على الأقل.', 'Select at least one target page.')); return; }
    const item = sanitizePlacement({ entityId: id, entityKind: kind, targetPages, slot: $('pl-slot').value, locale: $('pl-locale').value, order: Number($('pl-order').value) || 0, visible: true }, placements.length);
    if (item) { placements.push(item); await savePlacements(); }
  } catch (err) { setStatus(err.message); }
});

// Guided Project Wizard submit (auto-slug, auto-ID, saves DRAFT — never auto-publishes!)
$('project-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const titleEn = $('prj-title-en').value.trim();
    const slug = $('prj-slug').value.trim() || slugify(titleEn);
    const legacyId = $('prj-id').value.trim() || `prj-${Date.now().toString(36)}`;
    if (!validateSlug(slug)) { setStatus(t('الرابط المختصر غير صالح.', 'Invalid slug.')); return; }
    const catIds = Array.from(document.querySelectorAll('[data-cat-check]:checked')).map((x) => x.value);
    const primaryCat = categories.find((c) => c.id === catIds[0]);
    const [ent] = await api('/rest/v1/dg_entities', {
      method: 'POST', headers: { Prefer: 'return=representation' },
      body: JSON.stringify({
        legacy_id: legacyId, entity_kind: 'project', site_category: primaryCat?.slug || 'stores', category_id: catIds[0] || null,
        platform: $('prj-platform').value.trim(), is_concept: $('prj-concept').checked, proof_approved: true, exposure_rights: 'owner_portfolio_existing',
        factual_proof: { gallery: $('prj-gallery').value.split(',').map((s) => s.trim()).filter(Boolean), videos: $('prj-video').value.trim() ? [$('prj-video').value.trim()] : [] },
      }),
    });
    for (const cid of catIds) await api('/rest/v1/dg_project_categories', { method: 'POST', body: JSON.stringify({ entity_id: ent.id, category_id: cid }) });
    for (const loc of ['ar', 'en']) {
      const ttl = $(`prj-title-${loc}`).value.trim();
      const dsc = $(`prj-desc-${loc}`).value.trim();
      const wa = $(`prj-wa-${loc}`).value.trim() || (loc === 'ar' ? `هلا أحمد، شاهدت مشروع ${ttl} وأرغب بتنفيذ مشابه.` : `Hi Ahmed, I viewed ${ttl} and would like a similar project.`);
      await api('/rest/v1/dg_entity_translations', {
        method: 'POST',
        body: JSON.stringify({ entity_id: ent.id, locale: loc, revision: 1, state: 'draft', slug, title: ttl, short_name: ttl, description: dsc, hero: { imageUrl: $('prj-hero').value.trim() }, body: [{ type: 'paragraph', text: dsc }], cta_text: loc === 'ar' ? 'اطلب مثله' : 'Request similar', whatsapp_template: wa, created_by: session.user.id }),
      });
    }
    const selPages = Array.from(document.querySelectorAll('[data-pl-page="prj-wiz-placements"]:checked')).map((el) => el.value);
    if (selPages.length > 0) {
      const pl = sanitizePlacement({ entityId: legacyId, entityKind: 'project', targetPages: selPages, slot: 'before-closing', locale: 'both', order: placements.length, visible: true }, placements.length);
      if (pl) { placements.push(pl); await savePlacements(); }
    }
    $('project-form').reset(); $('project-wizard').classList.add('hidden');
    await loadAll();
    setStatus(t('تم حفظ المشروع كمسودة خاصة بنجاح.', 'Project saved as a private draft.'));
  } catch (err) { setStatus(err.message); }
});

// Media upload (multi-file + drag & drop)
const dropZone = $('media-drop-zone');
if (dropZone) {
  dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('is-drag'); });
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('is-drag'));
  dropZone.addEventListener('drop', (e) => { e.preventDefault(); dropZone.classList.remove('is-drag'); if ($('media-file-input')) $('media-file-input').files = e.dataTransfer.files; });
}
$('media-upload-btn')?.addEventListener('click', async () => {
  try {
    const files = Array.from($('media-file-input')?.files || []);
    if (!files.length) { setStatus(t('اختر ملفاً واحداً على الأقل.', 'Pick at least one file.')); return; }
    for (const file of files) {
      if (file.size > 20 * 1024 * 1024) continue;
      const objPath = `uploads/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
      const r = await fetch(`${SUPA_URL}/storage/v1/object/dg-media/${objPath}`, {
        method: 'POST', headers: { apikey: anonKey, Authorization: `Bearer ${session.access_token}`, 'Content-Type': file.type || 'application/octet-stream' }, body: file,
      });
      if (!r.ok) throw new Error(`Upload HTTP ${r.status}`);
      const pubUrl = `${SUPA_URL}/storage/v1/object/public/dg-media/${objPath}`;
      await api('/rest/v1/dg_media_assets', { method: 'POST', body: JSON.stringify({ storage_path: `dg-media/${objPath}`, public_url: pubUrl, kind: (file.type || '').startsWith('video') ? 'video' : 'image', mime_type: file.type || 'image/png', byte_size: file.size, alt_ar: $('media-alt-ar').value.trim(), alt_en: $('media-alt-en').value.trim(), created_by: session.user.id }) });
    }
    await loadAll();
    setStatus(t(`تم رفع ${files.length} ملف بنجاح إلى المكتبة.`, `Uploaded ${files.length} file(s).`));
  } catch (err) { setStatus(err.message); }
});

// Readable major-unit pricing (150 SAR -> 15000 minor_units internally! D06 fix)
$('offer-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const mode = $('off-mode').value;
    const amt = Number($('off-amount').value || 0);
    await api('/rest/v1/dg_offer_terms', {
      method: 'POST',
      body: JSON.stringify({
        entity_id: $('off-entity').value, package_key: 'standard', locale: $('off-locale').value,
        revision: offers.length + 2, mode,
        currency: mode === 'quote' ? null : $('off-currency').value,
        minor_units: mode === 'quote' ? null : Math.round(amt * 100),
        approved: $('off-approved').checked,
      }),
    });
    await loadAll();
    setStatus(t('تم حفظ السعر بنجاح.', 'Price saved.'));
  } catch (err) { setStatus(err.message); }
});

$('camp-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await api('/rest/v1/dg_campaigns', { method: 'POST', body: JSON.stringify({ locale: $('cmp-locale').value, campaign_key: $('cmp-key').value.trim(), channel: $('cmp-channel').value.trim(), cta_text: $('cmp-cta').value.trim(), terms_summary: $('cmp-terms').value.trim(), active: $('cmp-active').checked }) });
    $('camp-form').reset(); await loadAll(); setStatus(t('تم حفظ الحملة.', 'Campaign saved.'));
  } catch (err) { setStatus(err.message); }
});

$('seo-title')?.addEventListener('input', (e) => { if ($('sp-title')) $('sp-title').textContent = e.target.value || 'AHMED DG'; });
$('seo-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const loc = $('seo-locale').value;
    const pathVal = $('seo-path').value.trim() || `/${loc}/`;
    await api('/rest/v1/dg_search_briefs?on_conflict=entity_id,locale', {
      method: 'POST', headers: { Prefer: 'resolution=merge-duplicates' },
      body: JSON.stringify({ entity_id: $('seo-entity').value, locale: loc, primary_intent: $('seo-intent').value.trim(), canonical_path: pathVal, seo_title: $('seo-title').value.trim(), private_notes: $('seo-notes').value.trim(), indexable: $('seo-indexable').checked }),
    });
    await loadAll(); setStatus(t('تم حفظ إعدادات البحث.', 'SEO settings saved.'));
  } catch (err) { setStatus(err.message); }
});

$('service-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const arSlug = $('svc-slug-ar').value.trim() || slugify($('svc-title-en').value);
    const enSlug = $('svc-slug-en').value.trim() || arSlug;
    const [ent] = await api('/rest/v1/dg_entities', { method: 'POST', headers: { Prefer: 'return=representation' }, body: JSON.stringify({ legacy_id: `svc-${arSlug}`, entity_kind: 'service', site_category: 'web', platform: $('svc-platform').value.trim(), is_concept: false, proof_approved: true, exposure_rights: 'owner_portfolio_existing', factual_proof: { family: $('service-family').value } }) });
    for (const loc of ['ar', 'en']) {
      const ttl = $(`svc-title-${loc}`).value.trim(), dsc = $(`svc-desc-${loc}`).value.trim();
      await api('/rest/v1/dg_entity_translations', { method: 'POST', body: JSON.stringify({ entity_id: ent.id, locale: loc, revision: 1, state: 'draft', slug: loc === 'ar' ? arSlug : enSlug, title: ttl, short_name: ttl, description: dsc, cta_text: loc === 'ar' ? 'اطلب الخدمة' : 'Request service', whatsapp_template: loc === 'ar' ? `هلا أحمد، أبغى خدمة ${ttl}.` : `Hi Ahmed, I’d like ${ttl}.`, created_by: session.user.id }) });
    }
    $('service-form').reset(); await loadAll(); setStatus(t('تمت إضافة الخدمة كمسودة.', 'Service saved as draft.'));
  } catch (err) { setStatus(err.message); }
});

$('page-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const slug = $('pg-slug').value.trim() || slugify($('pg-title-en').value);
    const [ent] = await api('/rest/v1/dg_entities', { method: 'POST', headers: { Prefer: 'return=representation' }, body: JSON.stringify({ legacy_id: `pg-${slug}`, entity_kind: 'page', site_category: 'web', platform: 'Page', is_concept: false, proof_approved: true, exposure_rights: 'owner_portfolio_existing' }) });
    for (const loc of ['ar', 'en']) {
      const ttl = $(`pg-title-${loc}`).value.trim(), dsc = $(`pg-desc-${loc}`).value.trim();
      await api('/rest/v1/dg_entity_translations', { method: 'POST', body: JSON.stringify({ entity_id: ent.id, locale: loc, revision: 1, state: 'draft', slug, title: ttl, short_name: ttl, description: dsc, body: [{ type: 'paragraph', text: dsc }], cta_text: loc === 'ar' ? 'ابدأ مشروعك' : 'Start a project', whatsapp_template: '', created_by: session.user.id }) });
    }
    $('page-form').reset(); await loadAll(); setStatus(t('تم إنشاء الصفحة كمسودة.', 'Page created as draft.'));
  } catch (err) { setStatus(err.message); }
});

$('brand-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await api('/rest/v1/dg_site_settings?id=eq.default', {
      method: 'PATCH',
      body: JSON.stringify({
        brand_name: $('set-brand-name').value.trim() || 'AHMED DG',
        palette: SAFE_PALETTES[$('set-palette').value] || SAFE_PALETTES.petrolDark,
        typography: { ar: 'IBM Plex Sans Arabic', en: 'Plus Jakarta Sans', baseSizePx: Number($('set-font-size').value) || 18 },
        hero_3d_config: { ...siteHeroConfig, enabled: $('set-3d-enabled').checked, model: 'glass-dg', lightIntensity: Number($('set-3d-light').value) || 1.2, speed: Number($('set-3d-speed').value) ?? 1.0 },
        motion_config: { enabled: $('set-motion-enabled').checked, preset: $('set-motion-preset').value, scrollTurnDeg: 18 },
        contact_topics: { ar: ($('set-topics-ar').value || '').split(',').map((x) => x.trim()).filter(Boolean), en: ($('set-topics-en').value || '').split(',').map((x) => x.trim()).filter(Boolean) },
        search_synonyms: ($('set-synonyms').value || '').split('\n').map((l) => l.split(',').map((w) => w.trim()).filter(Boolean)).filter((g) => g.length > 0),
        updated_by: session.user.id,
      }),
    });
    setStatus(t('تم حفظ إعدادات المظهر والحركة بنجاح.', 'Appearance saved.'));
  } catch (err) { setStatus(err.message); }
});

async function triggerDispatch(targetEnv) {
  if (dispatchInFlight) return;
  dispatchInFlight = true;
  setDispatchButtonsDisabled(true);
  const pill = $('pub-status-pill');
  try {
    if (pill) { pill.className = 'badge badge-warn'; pill.textContent = targetEnv === 'production' ? t('جارٍ النشر', 'Publishing') : t('جارٍ البناء', 'Building Preview'); }
    setStatus(t('جارٍ النشر إلى الموقع...', 'Publishing...'));
    const res = await fetch(`${SUPA_URL}/functions/v1/dispatch-staging`, {
      method: 'POST', headers: { apikey: anonKey, Authorization: `Bearer ${session.access_token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ target_env: targetEnv, locales: ['ar', 'en'] }),
    });
    const data = await res.json();
    await loadAll();
    if (res.ok && (data.status === 'dispatched' || data.deduplicated)) {
      if (data.deduplicated && data.status === 'succeeded') {
        setStatus(t('تم النشر بنجاح (إصدار مطابق سابقاً).', 'Already published.'));
      } else {
        setStatus(t('جارٍ التحقق من الموقع بعد إطلاق النشر...', 'Dispatched — verifying live site...'));
        ensurePublishPolling();
      }
    } else {
      setDispatchButtonsDisabled(false);
      if (pill) { pill.className = 'badge badge-err'; pill.textContent = t('تعذر النشر', 'Publish failed'); }
      setStatus(t(`تعذر النشر: ينتظر ضبط مفتاح النشر (${data.reason || data.error || res.status}).`, `Publish blocked: ${data.reason || data.error || res.status}`));
    }
  } catch (err) {
    setDispatchButtonsDisabled(false);
    if (pill) { pill.className = 'badge badge-err'; pill.textContent = t('تعذر النشر', 'Publish failed'); }
    setStatus(t(`تعذر النشر: ${err.message}`, `Publish failed: ${err.message}`));
  } finally {
    dispatchInFlight = false;
  }
}
$('dispatch-production-btn')?.addEventListener('click', () => triggerDispatch('production'));
$('dispatch-staging-btn')?.addEventListener('click', () => triggerDispatch('staging'));
$('refresh-data-btn')?.addEventListener('click', () => loadAll().catch((e) => setStatus(e.message)));
$('export-backup-btn')?.addEventListener('click', () => {
  const blob = new Blob([JSON.stringify({ exported_at: new Date().toISOString(), entities, categories, offers, campaigns, seoBriefs, placements }, null, 2)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'ahmed-dg-v85-backup.json'; a.click();
  setStatus(t('تم تصدير النسخة الاحتياطية JSON.', 'JSON backup exported.'));
});
