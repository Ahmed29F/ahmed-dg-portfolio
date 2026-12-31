// Unified AHMED DG V4 Admin Client (strictly uses public anon key + Supabase Auth JWT + RLS)
const RESERVED_SLUGS = new Set(['admin', 'api', 'auth', 'preview', '_astro', 'media']);
const WA_PHONE = '966507432678';

const bodyEl = document.body;
const SUPA_URL = bodyEl.dataset.supabaseUrl || 'https://hyrbjhgkmarybtedcujt.supabase.co';
let anonKey = bodyEl.dataset.supabaseAnon || '';
let session = null;
let role = null;
let entities = [];
let translations = [];
let pointers = [];
let offers = [];
let seoBriefs = [];

const $ = (id) => document.getElementById(id);
const setStatus = (msg) => {
  const el = $('status-msg');
  if (el) el.textContent = msg;
};

function validSlug(slug) {
  if (!slug || !slug.trim()) return false;
  if (/(\.\.|\/|\\|\s|:|\?|#)/.test(slug)) return false;
  return !RESERVED_SLUGS.has(slug.trim().toLowerCase());
}

function waPreview(draft) {
  const t = (draft || '').trim();
  return t ? `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(t)}` : '(فارغ)';
}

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

function clearSession() {
  session = null;
  role = null;
  entities = [];
  translations = [];
  pointers = [];
  offers = [];
  seoBriefs = [];
  $('app-view').classList.add('hidden');
  $('auth-view').classList.remove('hidden');
  $('logout-btn').classList.add('hidden');
  $('role-badge').classList.add('hidden');
  setStatus('تم تسجيل الخروج ومسح الحالة الخاصة.');
}

async function loadAll() {
  const [prof, ent, tr, ptr, off, seo] = await Promise.all([
    api(`/rest/v1/dg_profiles?user_id=eq.${session.user.id}&select=role,display_name`),
    api('/rest/v1/dg_entities?select=id,legacy_id,entity_kind,site_category,platform,is_concept&order=legacy_id.asc'),
    api('/rest/v1/dg_entity_translations?select=id,entity_id,locale,revision,state,slug,title,description,cta_text,whatsapp_template,content_hash&order=revision.desc'),
    api('/rest/v1/dg_locale_live_pointers?select=entity_id,locale,published_revision,parent_hash'),
    api('/rest/v1/dg_offer_terms?select=id,entity_id,package_key,locale,revision,mode,currency,minor_units,approved'),
    api('/rest/v1/dg_search_briefs?select=id,entity_id,locale,primary_intent,canonical_path,indexable'),
  ]);
  role = prof?.[0]?.role || 'viewer';
  entities = ent || [];
  translations = tr || [];
  pointers = ptr || [];
  offers = off || [];
  seoBriefs = seo || [];

  const rb = $('role-badge');
  rb.textContent = `الدور: ${role}`;
  rb.classList.remove('hidden');

  renderSelectors();
  renderTables();
  setStatus(`تم تحميل ${entities.length} كياناً و${translations.length} نسخة لغوية من بيئة Staging.`);
}

function latestFor(entityId, locale) {
  return translations.find((t) => t.entity_id === entityId && t.locale === locale) || null;
}

function renderSelectors() {
  for (const locale of ['ar', 'en']) {
    const sel = $(`${locale}-entity`);
    const prev = sel.value;
    sel.innerHTML = '';
    for (const e of entities) {
      const opt = document.createElement('option');
      opt.value = e.id;
      opt.textContent = `${e.legacy_id || e.id.slice(0, 8)} (${e.entity_kind})`;
      sel.appendChild(opt);
    }
    if (prev && entities.some((e) => e.id === prev)) sel.value = prev;
    fillEditor(locale);
  }
}

function fillEditor(locale) {
  const entityId = $(`${locale}-entity`).value;
  const row = latestFor(entityId, locale);
  $(`${locale}-slug`).value = row?.slug || '';
  $(`${locale}-title`).value = row?.title || '';
  $(`${locale}-desc`).value = row?.description || '';
  $(`${locale}-cta`).value = row?.cta_text || '';
  $(`${locale}-wa`).value = row?.whatsapp_template || '';
  $(`${locale}-wa-preview`).textContent = waPreview(row?.whatsapp_template);
}

function renderTables() {
  const entMap = new Map(entities.map((e) => [e.id, e.legacy_id || e.id.slice(0, 8)]));
  const sharedTb = $('shared-tbody');
  sharedTb.innerHTML = '';
  for (const e of entities) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${e.legacy_id || ''}</td><td>${e.entity_kind}</td><td>${e.site_category || '-'}</td><td>${e.platform || '-'}</td><td>${e.is_concept ? 'مفهومي / Concept' : 'عميل / Client'}</td>`;
    sharedTb.appendChild(tr);
  }

  const offTb = $('offers-tbody');
  offTb.innerHTML = '';
  for (const o of offers) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${entMap.get(o.entity_id) || ''}</td><td>${o.locale}</td><td>${o.mode}</td><td>${o.currency || '-'}</td><td>${o.minor_units ?? '-'}</td><td>${o.approved ? 'نعم' : 'لا (quote)'}</td>`;
    offTb.appendChild(tr);
  }

  const seoTb = $('seo-tbody');
  seoTb.innerHTML = '';
  for (const s of seoBriefs) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td class="bidi-ltr">${s.canonical_path}</td><td>${s.locale}</td><td>${s.primary_intent}</td><td>${s.indexable ? 'نعم' : 'noindex'}</td>`;
    seoTb.appendChild(tr);
  }

  const funTb = $('funnel-tbody');
  funTb.innerHTML = '';
  for (const e of entities.filter((x) => x.entity_kind === 'service')) {
    for (const loc of ['ar', 'en']) {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${e.legacy_id}</td><td>${loc}</td><td>Unknown</td><td>Unknown</td><td>0</td><td>SAR/USD: Unknown</td>`;
      funTb.appendChild(tr);
    }
  }
}

async function saveDraft(locale) {
  const entityId = $(`${locale}-entity`).value;
  const slug = $(`${locale}-slug`).value.trim();
  if (!validSlug(slug)) {
    setStatus('خطأ: الرابط المختصر محجوز أو غير آمن.');
    return;
  }
  const latest = latestFor(entityId, locale);
  const nextRev = (latest?.revision || 0) + 1;
  await api('/rest/v1/dg_entity_translations', {
    method: 'POST',
    headers: { Prefer: 'return=representation' },
    body: JSON.stringify({
      entity_id: entityId,
      locale,
      revision: nextRev,
      state: 'draft',
      slug,
      title: $(`${locale}-title`).value.trim(),
      description: $(`${locale}-desc`).value.trim(),
      cta_text: $(`${locale}-cta`).value.trim(),
      whatsapp_template: $(`${locale}-wa`).value.trim(),
      created_by: session.user.id,
    }),
  });
  await loadAll();
  setStatus(`تم حفظ المسودة #${nextRev} للغة ${locale.toUpperCase()} بشكل معزول.`);
}

async function approveLatest(locale) {
  const entityId = $(`${locale}-entity`).value;
  const latest = latestFor(entityId, locale);
  if (!latest) return;
  await api('/rest/v1/rpc/dg_approve_translation', {
    method: 'POST',
    body: JSON.stringify({ target_id: latest.id }),
  });
  await loadAll();
  setStatus(`تم اعتماد النسخة #${latest.revision} (${locale.toUpperCase()}).`);
}

async function publishLocale(locale) {
  const entityId = $(`${locale}-entity`).value;
  const latest = latestFor(entityId, locale);
  if (!latest) return;
  const curPtr = pointers.find((p) => p.entity_id === entityId && p.locale === locale);
  if (curPtr) {
    await api(`/rest/v1/dg_locale_live_pointers?entity_id=eq.${entityId}&locale=eq.${locale}`, {
      method: 'PATCH',
      body: JSON.stringify({
        published_revision: latest.revision,
        expected_parent_hash: curPtr.parent_hash,
        published_by: session.user.id,
      }),
    });
  } else {
    await api('/rest/v1/dg_locale_live_pointers', {
      method: 'POST',
      body: JSON.stringify({
        entity_id: entityId,
        locale,
        published_revision: latest.revision,
        published_by: session.user.id,
      }),
    });
  }
  await loadAll();
  setStatus(`تم نشر اللغة ${locale.toUpperCase()} فقط (النسخة #${latest.revision}) دون المساس باللغة الأخرى.`);
}

// Wire UI
$('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  anonKey = $('login-anon').value.trim();
  if (!anonKey) {
    setStatus('أدخل مفتاح Supabase العام (Anon) أولاً.');
    return;
  }
  try {
    const res = await fetch(`${SUPA_URL}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: { apikey: anonKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: $('login-email').value.trim(),
        password: $('login-password').value,
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error_description || data.msg || 'فشل تسجيل الدخول');
    session = data;
    $('auth-view').classList.add('hidden');
    $('app-view').classList.remove('hidden');
    $('logout-btn').classList.remove('hidden');
    await loadAll();
  } catch (err) {
    setStatus(`خطأ دخول: ${err.message}`);
  }
});

$('logout-btn').addEventListener('click', clearSession);
$('refresh-data-btn').addEventListener('click', () => loadAll().catch((err) => setStatus(err.message)));

document.querySelectorAll('[data-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    document.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-selected', b === btn ? 'true' : 'false'));
    document.querySelectorAll('[data-panel]').forEach((p) => p.classList.toggle('hidden', p.dataset.panel !== target));
  });
});

for (const loc of ['ar', 'en']) {
  $(`${loc}-entity`).addEventListener('change', () => fillEditor(loc));
  $(`${loc}-wa`).addEventListener('input', (e) => { $(`${loc}-wa-preview`).textContent = waPreview(e.target.value); });
  $(`${loc}-save-draft`).addEventListener('click', () => saveDraft(loc).catch((err) => setStatus(`خطأ: ${err.message}`)));
  $(`${loc}-approve`).addEventListener('click', () => approveLatest(loc).catch((err) => setStatus(`خطأ: ${err.message}`)));
  $(`${loc}-publish`).addEventListener('click', () => publishLocale(loc).catch((err) => setStatus(`خطأ: ${err.message}`)));
}
