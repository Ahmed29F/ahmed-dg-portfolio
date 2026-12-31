// Unified AHMED DG V4 Admin Studio Client (strictly public anon key + Auth JWT + RLS)
const RESERVED_SLUGS = new Set(['admin', 'api', 'auth', 'preview', '_astro', 'media']);
const WA_PHONE = '966507432678';

const SUPA_URL = document.body.dataset.supabaseUrl || 'https://hyrbjhgkmarybtedcujt.supabase.co';
let anonKey = document.body.dataset.supabaseAnon || '';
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
const builderState = { ar: [], en: [] };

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
  if (!res.ok) throw new Error(`${res.status}: ${text.slice(0, 200)}`);
  return text ? JSON.parse(text) : null;
}

function clearSession() {
  session = null;
  role = null;
  entities = [];
  translations = [];
  pointers = [];
  categories = [];
  offers = [];
  campaigns = [];
  seoBriefs = [];
  releases = [];
  builderState.ar = [];
  builderState.en = [];
  $('app-view').classList.add('hidden');
  $('auth-view').classList.remove('hidden');
  $('logout-btn').classList.add('hidden');
  $('role-badge').classList.add('hidden');
  setStatus('تم تسجيل الخروج ومسح جميع البيانات الخاصة.');
}

async function loadAll() {
  const [prof, ent, tr, ptr, cats, off, cmp, seo, rel] = await Promise.all([
    api(`/rest/v1/dg_profiles?user_id=eq.${session.user.id}&select=role,display_name`),
    api('/rest/v1/dg_entities?select=id,legacy_id,entity_kind,site_category,category_id,platform,is_concept&order=legacy_id.asc'),
    api('/rest/v1/dg_entity_translations?select=id,entity_id,locale,revision,state,slug,title,description,cta_text,whatsapp_template,body,content_hash&order=revision.desc'),
    api('/rest/v1/dg_locale_live_pointers?select=entity_id,locale,published_revision,parent_hash'),
    api('/rest/v1/dg_categories?select=id,parent_id,slug,title_ar,title_en,sort_order&order=sort_order.asc'),
    api('/rest/v1/dg_offer_terms?select=id,entity_id,package_key,locale,revision,mode,currency,minor_units,approved'),
    api('/rest/v1/dg_campaigns?select=id,locale,campaign_key,channel,cta_text,terms_summary,active'),
    api('/rest/v1/dg_search_briefs?select=id,entity_id,locale,primary_intent,canonical_path,seo_title,private_notes,indexable'),
    api('/rest/v1/dg_releases?select=id,target_env,locales_included,status,created_at&order=created_at.desc&limit=10').catch(() => []),
  ]);
  role = prof?.[0]?.role || 'viewer';
  entities = ent || [];
  translations = tr || [];
  pointers = ptr || [];
  categories = cats || [];
  offers = off || [];
  campaigns = cmp || [];
  seoBriefs = seo || [];
  releases = rel || [];

  const rb = $('role-badge');
  rb.textContent = `الدور: ${role}`;
  rb.classList.remove('hidden');

  renderSelectors();
  renderCategoryTree();
  renderTables();
  setStatus(`تم تحميل ${entities.length} كياناً، ${categories.length} فئة، و${translations.length} نسخة لغوية من Staging.`);
}

function revisionsFor(entityId, locale) {
  return translations.filter((t) => t.entity_id === entityId && t.locale === locale).sort((a, b) => b.revision - a.revision);
}

function latestFor(entityId, locale) {
  return revisionsFor(entityId, locale)[0] || null;
}

function renderBuilder(locale) {
  const list = $(`${locale}-builder-list`);
  list.innerHTML = '';
  builderState[locale].forEach((blk, idx) => {
    const item = document.createElement('div');
    item.className = 'builder-item';
    item.draggable = true;
    item.dataset.idx = String(idx);
    item.innerHTML = `
      <div class="builder-item-info"><span class="badge">${blk.type}</span> ${blk.text}</div>
      <div style="display:flex;gap:6px;">
        <button type="button" class="btn btn-sm" data-move="up" aria-label="Move up">↑</button>
        <button type="button" class="btn btn-sm" data-move="down" aria-label="Move down">↓</button>
        <button type="button" class="btn btn-sm" data-move="del" aria-label="Delete">✕</button>
      </div>
    `;
    item.addEventListener('dragstart', (e) => {
      item.classList.add('dragging');
      e.dataTransfer.setData('text/plain', String(idx));
    });
    item.addEventListener('dragend', () => item.classList.remove('dragging'));
    item.addEventListener('dragover', (e) => e.preventDefault());
    item.addEventListener('drop', (e) => {
      e.preventDefault();
      const from = Number(e.dataTransfer.getData('text/plain'));
      const to = idx;
      if (!Number.isInteger(from) || from === to) return;
      const [moved] = builderState[locale].splice(from, 1);
      builderState[locale].splice(to, 0, moved);
      renderBuilder(locale);
    });
    item.querySelector('[data-move="up"]').addEventListener('click', () => {
      if (idx === 0) return;
      [builderState[locale][idx - 1], builderState[locale][idx]] = [builderState[locale][idx], builderState[locale][idx - 1]];
      renderBuilder(locale);
    });
    item.querySelector('[data-move="down"]').addEventListener('click', () => {
      if (idx >= builderState[locale].length - 1) return;
      [builderState[locale][idx + 1], builderState[locale][idx]] = [builderState[locale][idx], builderState[locale][idx + 1]];
      renderBuilder(locale);
    });
    item.querySelector('[data-move="del"]').addEventListener('click', () => {
      builderState[locale].splice(idx, 1);
      renderBuilder(locale);
    });
    list.appendChild(item);
  });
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
  builderState[locale] = Array.isArray(row?.body) ? structuredClone(row.body) : [];
  renderBuilder(locale);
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
  const offSel = $('off-entity');
  offSel.innerHTML = '';
  for (const e of entities.filter((x) => x.entity_kind === 'service')) {
    const opt = document.createElement('option');
    opt.value = e.id;
    opt.textContent = e.legacy_id || e.id.slice(0, 8);
    offSel.appendChild(opt);
  }
  const seoSel = $('seo-entity');
  seoSel.innerHTML = '';
  for (const e of entities) {
    const opt = document.createElement('option');
    opt.value = e.id;
    opt.textContent = `${e.legacy_id || e.id.slice(0, 8)} (${e.entity_kind})`;
    seoSel.appendChild(opt);
  }
  const catParent = $('cat-parent');
  const prjCat = $('prj-cat');
  catParent.innerHTML = '<option value="">— فئة رئيسية (بدون أب) —</option>';
  prjCat.innerHTML = '';
  for (const c of categories) {
    const depth = calcDepth(c.id);
    const label = `${'↳ '.repeat(depth)}${c.title_ar} (${c.slug})`;
    const o1 = document.createElement('option');
    o1.value = c.id;
    o1.textContent = label;
    catParent.appendChild(o1);
    const o2 = document.createElement('option');
    o2.value = c.id;
    o2.textContent = label;
    prjCat.appendChild(o2);
  }
}

function calcDepth(id, seen = new Set()) {
  if (!id || seen.has(id)) return 0;
  seen.add(id);
  const c = categories.find((x) => x.id === id);
  return c?.parent_id ? 1 + calcDepth(c.parent_id, seen) : 0;
}

function renderCategoryTree() {
  const ul = $('cat-tree');
  ul.innerHTML = '';
  const walk = (parentId, depth) => {
    for (const c of categories.filter((x) => (x.parent_id || null) === parentId)) {
      const li = document.createElement('li');
      li.style.marginInlineStart = `${depth * 22}px`;
      li.textContent = `${c.title_ar} / ${c.title_en} (${c.slug})`;
      ul.appendChild(li);
      walk(c.id, depth + 1);
    }
  };
  walk(null, 0);
}

function renderTables() {
  const entMap = new Map(entities.map((e) => [e.id, e.legacy_id || e.id.slice(0, 8)]));
  const sharedTb = $('shared-tbody');
  sharedTb.innerHTML = '';
  for (const e of entities) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${e.legacy_id || ''}</td><td>${e.entity_kind}</td><td>${e.site_category || '-'}</td><td>${e.platform || '-'}</td><td>${e.is_concept ? 'مفهومي' : 'عميل'}</td>`;
    sharedTb.appendChild(tr);
  }

  const offTb = $('offers-tbody');
  offTb.innerHTML = '';
  for (const o of offers) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${entMap.get(o.entity_id) || ''}</td><td>${o.locale}</td><td>${o.mode}</td><td>${o.currency || '-'}</td><td>${o.minor_units ?? '-'}</td><td>${o.approved ? 'نعم' : 'لا (quote)'}</td>`;
    offTb.appendChild(tr);
  }

  const cmpTb = $('camps-tbody');
  cmpTb.innerHTML = '';
  for (const c of campaigns) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${c.campaign_key}</td><td>${c.locale}</td><td>${c.channel}</td><td>${c.cta_text}</td><td>${c.active ? 'نعم' : 'لا'}</td>`;
    cmpTb.appendChild(tr);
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

  const relTb = $('releases-tbody');
  relTb.innerHTML = '';
  for (const r of releases) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td class="bidi-ltr">${(r.id || '').slice(0, 8)}</td><td>${r.target_env}</td><td>${(r.locales_included || []).join(',')}</td><td>${r.status}</td><td class="bidi-ltr">${(r.created_at || '').slice(0, 19)}</td>`;
    relTb.appendChild(tr);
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
      body: builderState[locale],
      section_order: builderState[locale].map((_, i) => i),
      created_by: session.user.id,
    }),
  });
  await loadAll();
  setStatus(`تم حفظ المسودة #${nextRev} (${locale.toUpperCase()}) مع ${builderState[locale].length} أقسام مرئية.`);
}

async function approveLatest(locale) {
  const latest = latestFor($(`${locale}-entity`).value, locale);
  if (!latest) return;
  await api('/rest/v1/rpc/dg_approve_translation', { method: 'POST', body: JSON.stringify({ target_id: latest.id }) });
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
      body: JSON.stringify({ published_revision: latest.revision, expected_parent_hash: curPtr.parent_hash, published_by: session.user.id }),
    });
  } else {
    await api('/rest/v1/dg_locale_live_pointers', {
      method: 'POST',
      body: JSON.stringify({ entity_id: entityId, locale, published_revision: latest.revision, published_by: session.user.id }),
    });
  }
  await loadAll();
  setStatus(`تم نشر اللغة ${locale.toUpperCase()} فقط (النسخة #${latest.revision}).`);
}

async function rollbackLocale(locale) {
  const entityId = $(`${locale}-entity`).value;
  const curPtr = pointers.find((p) => p.entity_id === entityId && p.locale === locale);
  const prev = revisionsFor(entityId, locale).find((r) => r.revision < (curPtr?.published_revision || 0) && ['approved', 'published'].includes(r.state));
  if (!curPtr || !prev) {
    setStatus(`لا توجد نسخة سابقة معتمدة للتراجع في ${locale.toUpperCase()}.`);
    return;
  }
  await api(`/rest/v1/dg_locale_live_pointers?entity_id=eq.${entityId}&locale=eq.${locale}`, {
    method: 'PATCH',
    body: JSON.stringify({ published_revision: prev.revision, expected_parent_hash: curPtr.parent_hash, published_by: session.user.id }),
  });
  await loadAll();
  setStatus(`تم التراجع في ${locale.toUpperCase()} إلى النسخة #${prev.revision} دون مساس باللغة المقابلة.`);
}

// Login & Tabs
$('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  anonKey = $('login-anon').value.trim();
  if (!anonKey) { setStatus('أدخل مفتاح Supabase العام (Anon) أولاً.'); return; }
  try {
    const res = await fetch(`${SUPA_URL}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: { apikey: anonKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: $('login-email').value.trim(), password: $('login-password').value }),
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
  $(`${loc}-add-block`).addEventListener('click', () => {
    const txt = $(`${loc}-block-text`).value.trim();
    if (!txt) return;
    builderState[loc].push({ type: $(`${loc}-block-type`).value, text: txt });
    $(`${loc}-block-text`).value = '';
    renderBuilder(loc);
  });
  $(`${loc}-save-draft`).addEventListener('click', () => saveDraft(loc).catch((err) => setStatus(`خطأ: ${err.message}`)));
  $(`${loc}-approve`).addEventListener('click', () => approveLatest(loc).catch((err) => setStatus(`خطأ: ${err.message}`)));
  $(`${loc}-publish`).addEventListener('click', () => publishLocale(loc).catch((err) => setStatus(`خطأ: ${err.message}`)));
  $(`${loc}-rollback`).addEventListener('click', () => rollbackLocale(loc).catch((err) => setStatus(`خطأ: ${err.message}`)));
}

// Media Upload to Supabase Storage dg-media
$('media-upload-btn').addEventListener('click', async () => {
  try {
    const file = $('media-file-input').files?.[0];
    if (!file) { setStatus('اختر ملف صورة أولاً.'); return; }
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const objPath = `uploads/${Date.now()}-${safeName}`;
    const res = await fetch(`${SUPA_URL}/storage/v1/object/dg-media/${objPath}`, {
      method: 'POST',
      headers: { apikey: anonKey, Authorization: `Bearer ${session.access_token}`, 'Content-Type': file.type },
      body: file,
    });
    if (!res.ok) throw new Error(`Storage ${res.status}: ${(await res.text()).slice(0, 120)}`);
    const pubUrl = `${SUPA_URL}/storage/v1/object/public/dg-media/${objPath}`;
    $('media-public-url').value = pubUrl;
    $('prj-hero').value = pubUrl;
    await api('/rest/v1/dg_media_assets', {
      method: 'POST',
      body: JSON.stringify({ storage_path: `dg-media/${objPath}`, mime_type: file.type, byte_size: file.size, created_by: session.user.id }),
    });
    setStatus(`تم رفع الصورة بنجاح إلى dg-media: ${objPath}`);
  } catch (err) {
    setStatus(`خطأ رفع وسائط: ${err.message}`);
  }
});

// Create Category / Nested Subcategory
$('cat-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const slug = $('cat-slug').value.trim();
    if (!validSlug(slug)) { setStatus('Slug الفئة غير صالح.'); return; }
    await api('/rest/v1/dg_categories', {
      method: 'POST',
      body: JSON.stringify({
        slug,
        parent_id: $('cat-parent').value || null,
        title_ar: $('cat-ar').value.trim(),
        title_en: $('cat-en').value.trim(),
        sort_order: categories.length + 1,
      }),
    });
    $('cat-form').reset();
    await loadAll();
    setStatus(`تم إنشاء الفئة "${slug}" بنجاح.`);
  } catch (err) {
    setStatus(`خطأ فئة: ${err.message}`);
  }
});

// Create Project (#28 etc.) & publish AR + EN immediately
$('project-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const slug = $('prj-slug').value.trim();
    if (!validSlug(slug)) { setStatus('Slug المشروع غير صالح.'); return; }
    const catId = $('prj-cat').value || null;
    const catObj = categories.find((x) => x.id === catId);
    const heroUrl = $('prj-hero').value.trim() || '/media/luxury-arabic-fragrance-house/hero.webp';
    const [ent] = await api('/rest/v1/dg_entities', {
      method: 'POST',
      headers: { Prefer: 'return=representation' },
      body: JSON.stringify({
        legacy_id: $('prj-id').value.trim(),
        entity_kind: 'project',
        site_category: catObj?.slug || 'stores',
        category_id: catId,
        platform: $('prj-platform').value.trim(),
        is_concept: $('prj-concept').checked,
        proof_approved: true,
        exposure_rights: 'owner_portfolio_existing',
      }),
    });
    for (const loc of ['ar', 'en']) {
      const title = $(`prj-title-${loc}`).value.trim();
      const desc = $(`prj-desc-${loc}`).value.trim();
      await api('/rest/v1/dg_entity_translations', {
        method: 'POST',
        body: JSON.stringify({
          entity_id: ent.id,
          locale: loc,
          revision: 1,
          state: 'approved',
          slug,
          title,
          short_name: title,
          description: desc,
          hero: { imageUrl: heroUrl },
          body: [{ type: 'heading', text: loc === 'ar' ? 'تفاصيل التنفيذ' : 'Execution Notes' }, { type: 'paragraph', text: desc }],
          cta_text: loc === 'ar' ? 'ناقش مشروعاً مشابهاً' : 'Discuss a similar project',
          whatsapp_template: loc === 'ar' ? `مرحباً أحمد، شاهدت عمل "${title}" وأود مناقشة مشروع مشابه.` : `Hi Ahmed, I viewed "${title}" and would like to discuss a similar project.`,
          created_by: session.user.id,
        }),
      });
      await api('/rest/v1/dg_locale_live_pointers', {
        method: 'POST',
        body: JSON.stringify({ entity_id: ent.id, locale: loc, published_revision: 1, published_by: session.user.id }),
      });
    }
    $('project-form').reset();
    await loadAll();
    setStatus(`تم إنشاء ونشر المشروع "${slug}" بنجاح في AR و EN!`);
  } catch (err) {
    setStatus(`خطأ مشروع: ${err.message}`);
  }
});

// Save Offer Term
$('offer-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const mode = $('off-mode').value;
    const minorRaw = $('off-minor').value ? Number($('off-minor').value) : null;
    await api('/rest/v1/dg_offer_terms', {
      method: 'POST',
      body: JSON.stringify({
        entity_id: $('off-entity').value,
        package_key: 'standard',
        locale: $('off-locale').value,
        revision: offers.length + 2,
        mode,
        currency: mode === 'quote' ? null : $('off-currency').value,
        minor_units: mode === 'quote' ? null : minorRaw,
        approved: $('off-approved').checked,
      }),
    });
    await loadAll();
    setStatus('تم حفظ عرض السعر.');
  } catch (err) {
    setStatus(`خطأ تسعير: ${err.message}`);
  }
});

// Save Campaign
$('camp-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await api('/rest/v1/dg_campaigns', {
      method: 'POST',
      body: JSON.stringify({
        locale: $('cmp-locale').value,
        campaign_key: $('cmp-key').value.trim(),
        channel: $('cmp-channel').value.trim(),
        cta_text: $('cmp-cta').value.trim(),
        terms_summary: $('cmp-terms').value.trim(),
        active: $('cmp-active').checked,
      }),
    });
    $('camp-form').reset();
    await loadAll();
    setStatus('تم حفظ الحملة بنجاح.');
  } catch (err) {
    setStatus(`خطأ حملة: ${err.message}`);
  }
});

// Save SEO Brief
$('seo-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await api('/rest/v1/dg_search_briefs?on_conflict=entity_id,locale', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates' },
      body: JSON.stringify({
        entity_id: $('seo-entity').value,
        locale: $('seo-locale').value,
        primary_intent: $('seo-intent').value.trim(),
        canonical_path: $('seo-path').value.trim(),
        seo_title: $('seo-title').value.trim(),
        private_notes: $('seo-notes').value.trim(),
        indexable: $('seo-indexable').checked,
      }),
    });
    await loadAll();
    setStatus('تم حفظ موجز SEO بنجاح.');
  } catch (err) {
    setStatus(`خطأ SEO: ${err.message}`);
  }
});

// Real Edge Function Staging Dispatch
$('dispatch-staging-btn').addEventListener('click', async () => {
  try {
    const res = await fetch(`${SUPA_URL}/functions/v1/dispatch-staging`, {
      method: 'POST',
      headers: { apikey: anonKey, Authorization: `Bearer ${session.access_token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ locales: ['ar', 'en'] }),
    });
    const data = await res.json();
    await loadAll();
    setStatus(`نتيجة Staging Dispatch (HTTP ${res.status}): ${JSON.stringify(data)}`);
  } catch (err) {
    setStatus(`خطأ Dispatch: ${err.message}`);
  }
});
