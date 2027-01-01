// Unified AHMED DG Vision 6 Admin Studio Client
// Strictly public anon key + Supabase Auth JWT + server-enforced RLS.
import { createBuilderController } from './admin-builder.js';
import { SAFE_PALETTES, checkCategoryCycle, sanitizePlacement, validateSlug } from '../lib/cms-schema.mjs';
import {
  clearSensitiveFormInputs,
  normalizeDigits,
  playCheckingState,
  playOtpErrorShake,
  playOtpSuccessSequence,
  resetCheckingState,
} from './admin-auth-v8.js';

const WA_PHONE = '966507432678';
const _gateBoot = window.__dgGateBoot || null;
if (window.__dgGateBoot) { try { delete window.__dgGateBoot; } catch (_) { window.__dgGateBoot = null; } }
const SUPA_URL = (_gateBoot?.supabaseUrl || document.body.dataset.supabaseUrl || '').trim();
const anonKey = (_gateBoot?.supabaseAnon || document.body.dataset.supabaseAnon || '').trim();
const LOGOUT_KEY = 'ahmed_dg_admin_logout_ts';
let pendingMfa = null;
let enrollSession = null;
let placements = [];
let otpCode = '';
let otpBusy = false;
let uiLang = 'ar';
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

const $ = (id) => document.getElementById(id);
const setStatus = (msg) => { const el = $('status-msg'); if (el) el.textContent = msg; };
const waPreview = (draft) => (draft || '').trim() ? `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(draft.trim())}` : '(empty)';

const builders = {
  ar: createBuilderController('ar', 'ar-builder-list', 'ar-trash-box', setStatus),
  en: createBuilderController('en', 'en-builder-list', 'en-trash-box', setStatus),
};
builders.ar.populateTypeSelect($('ar-block-type'));
builders.en.populateTypeSelect($('en-block-type'));

async function api(route, opts = {}) {
  const headers = {
    apikey: anonKey,
    'Content-Type': 'application/json',
    ...(session?.access_token ? { Authorization: `Bearer ${session.access_token}` } : {}),
    ...(opts.headers || {}),
  };
  const res = await fetch(`${SUPA_URL}${route}`, { ...opts, headers });
  const text = await res.text();
  if (!res.ok) throw new Error(`${res.status}: ${text.slice(0, 220)}`);
  return text ? JSON.parse(text) : null;
}

async function clearSession({ notifyRemote = true } = {}) {
  const token = session?.access_token || null;
  let remoteConfirmed = false;
  let remoteErr = '';
  // Always wipe in-memory state and form inputs FIRST (safe even if offline)
  session = null; pendingMfa = null; enrollSession = null; otpCode = ''; otpBusy = false; role = null;
  entities = []; translations = []; pointers = []; placements = [];
  categories = []; offers = []; campaigns = []; seoBriefs = []; releases = [];
  builders.ar.setItems([]); builders.en.setItems([]);
  const qrWrap = $('totp-qr-wrap'); if (qrWrap) qrWrap.innerHTML = '';
  const enrollBox = $('totp-enroll-box'); if (enrollBox) enrollBox.hidden = true;
  clearSensitiveFormInputs();

  document.body.classList.add('auth-mode');
  const loginSec = $('login-section'); const verifySec = $('verify'); const mfaReqSec = $('mfa-required');
  if (loginSec) loginSec.hidden = false;
  if (verifySec) { verifySec.hidden = true; verifySec.classList.remove('success'); }
  if (mfaReqSec) mfaReqSec.hidden = true;
  $('app-view').classList.add('hidden');
  $('auth-view').classList.remove('hidden');
  $('logout-btn').classList.add('hidden');
  $('role-badge').classList.add('hidden');
  resetCheckingState($('go'), uiLang);

  try { localStorage.setItem(LOGOUT_KEY, String(Date.now())); } catch (_) {}

  if (notifyRemote && token && anonKey) {
    try {
      const r = await fetch(`${SUPA_URL}/auth/v1/logout`, {
        method: 'POST',
        headers: { apikey: anonKey, Authorization: `Bearer ${token}` },
      });
      remoteConfirmed = r.ok;
      if (!r.ok) remoteErr = `HTTP ${r.status}`;
    } catch (err) {
      remoteErr = err?.message || 'network';
    }
  }
  if (_gateBoot?.onSignOut && notifyRemote) {
    _gateBoot.onSignOut();
    return;
  }
  const errEl = $('auth-error');
  if (errEl) {
    if (notifyRemote && token && !remoteConfirmed) {
      errEl.textContent = uiLang === 'ar'
        ? `تم إغلاق الواجهة ومسح الحقول محليًا، لكن لم يتأكد إنهاء الجلسة البعيدة (${remoteErr}).`
        : `Signed out locally, but remote session termination was not confirmed (${remoteErr}).`;
    } else {
      errEl.textContent = '';
    }
  }
  setStatus(remoteConfirmed ? 'تم تسجيل الخروج من الخادم ومسح جميع البيانات.' : 'تم إغلاق الجلسة محليًا ومسح البيانات الخاصة.');
}

async function loadAll() {
  const [prof, ent, tr, ptr, cats, off, cmp, seo, rel, settingsArr] = await Promise.all([
    api(`/rest/v1/dg_profiles?user_id=eq.${session.user.id}&select=role,display_name`),
    api('/rest/v1/dg_entities?select=id,legacy_id,entity_kind,site_category,category_id,platform,is_concept&order=legacy_id.asc'),
    api('/rest/v1/dg_entity_translations?select=id,entity_id,locale,revision,state,slug,title,short_name,description,cta_text,whatsapp_template,body,content_hash&order=revision.desc'),
    api('/rest/v1/dg_locale_live_pointers?select=entity_id,locale,published_revision,parent_hash'),
    api('/rest/v1/dg_categories?select=id,parent_id,slug,title_ar,title_en,sort_order&order=sort_order.asc'),
    api('/rest/v1/dg_offer_terms?select=id,entity_id,package_key,locale,revision,mode,currency,minor_units,approved'),
    api('/rest/v1/dg_campaigns?select=id,locale,campaign_key,channel,cta_text,terms_summary,active'),
    api('/rest/v1/dg_search_briefs?select=id,entity_id,locale,primary_intent,canonical_path,seo_title,private_notes,indexable'),
    api('/rest/v1/dg_releases?select=id,target_env,locales_included,status,created_at&order=created_at.desc&limit=10').catch(() => []),
    api('/rest/v1/dg_site_settings?id=eq.default&select=*').catch(() => []),
  ]);
  role = prof?.[0]?.role || 'viewer';
  entities = ent || []; translations = tr || []; pointers = ptr || [];
  categories = cats || []; offers = off || []; campaigns = cmp || [];
  seoBriefs = seo || []; releases = rel || [];
  const s = settingsArr?.[0];
  if (s) {
    $('set-brand-name').value = s.brand_name || 'AHMED DG';
    $('set-logo-text').value = s.logo_text || 'DG';
    $('set-font-size').value = String(s.typography?.baseSizePx || 17);
    $('set-3d-enabled').checked = s.hero_3d_config?.enabled !== false;
    $('set-3d-light').value = String(s.hero_3d_config?.lightIntensity ?? 1.2);
    $('set-3d-speed').value = String(s.hero_3d_config?.speed ?? 1.0);
    if ($('set-featured-ids')) $('set-featured-ids').value = Array.isArray(s.hero_3d_config?.featuredIds) ? s.hero_3d_config.featuredIds.join(',') : '';
    placements = Array.isArray(s.placements) ? s.placements.map((p, i) => sanitizePlacement(p, i)).filter(Boolean) : [];
    renderPlacementsList();
    if ($('set-topics-ar')) $('set-topics-ar').value = Array.isArray(s.contact_topics?.ar) ? s.contact_topics.ar.join(',') : '';
    if ($('set-topics-en')) $('set-topics-en').value = Array.isArray(s.contact_topics?.en) ? s.contact_topics.en.join(',') : '';
    if ($('set-synonyms')) $('set-synonyms').value = Array.isArray(s.search_synonyms) ? s.search_synonyms.map((g) => g.join(',')).join('\n') : '';
    $('set-motion-enabled').checked = s.motion_config?.enabled !== false;
    $('set-scroll-deg').value = String(s.motion_config?.scrollTurnDeg ?? 18);
    $('set-motion-preset').value = s.motion_config?.preset || 'editorial';
  }
  const rb = $('role-badge'); rb.textContent = `Role: ${role}`; rb.classList.remove('hidden');
  renderSelectors(); renderCategoryTree(); renderMultiCatBoxes(); renderTables();
  setStatus(`تم تحميل ${entities.length} كيانًا، ${categories.length} تصنيفًا، و${translations.length} نسخة لغوية من Staging.`);
}

function revisionsFor(entityId, locale) {
  return translations.filter((t) => t.entity_id === entityId && t.locale === locale).sort((a, b) => b.revision - a.revision);
}
function latestFor(entityId, locale) { return revisionsFor(entityId, locale)[0] || null; }

function fillEditor(locale) {
  const entityId = $(`${locale}-entity`).value;
  const row = latestFor(entityId, locale);
  $(`${locale}-slug`).value = row?.slug || '';
  $(`${locale}-title`).value = row?.title || '';
  $(`${locale}-desc`).value = row?.description || '';
  $(`${locale}-cta`).value = row?.cta_text || '';
  $(`${locale}-wa`).value = row?.whatsapp_template || '';
  $(`${locale}-wa-preview`).textContent = waPreview(row?.whatsapp_template);
  builders[locale].setItems(Array.isArray(row?.body) ? row.body : []);
}

function calcDepth(id, seen = new Set()) {
  if (!id || seen.has(id)) return 0;
  seen.add(id);
  const c = categories.find((x) => x.id === id);
  return c?.parent_id ? 1 + calcDepth(c.parent_id, seen) : 0;
}

function renderSelectors() {
  for (const locale of ['ar', 'en']) {
    const sel = $(`${locale}-entity`); const prev = sel.value;
    sel.innerHTML = '';
    for (const e of entities) {
      const opt = document.createElement('option');
      opt.value = e.id; opt.textContent = `${e.legacy_id || e.id.slice(0, 8)} (${e.entity_kind})`;
      sel.appendChild(opt);
    }
    if (prev && entities.some((e) => e.id === prev)) sel.value = prev;
    fillEditor(locale);
  }
  const offSel = $('off-entity'); offSel.innerHTML = '';
  for (const e of entities.filter((x) => x.entity_kind === 'service')) {
    const o = document.createElement('option'); o.value = e.id; o.textContent = e.legacy_id || e.id.slice(0, 8); offSel.appendChild(o);
  }
  const seoSel = $('seo-entity'); seoSel.innerHTML = '';
  for (const e of entities) {
    const o = document.createElement('option'); o.value = e.id; o.textContent = `${e.legacy_id || e.id.slice(0, 8)} (${e.entity_kind})`; seoSel.appendChild(o);
  }
  const catParent = $('cat-parent');
  catParent.innerHTML = '<option value="">— رئيسي (بدون أب) —</option>';
  for (const c of categories) {
    const o = document.createElement('option');
    o.value = c.id;
    o.textContent = `${'↳ '.repeat(calcDepth(c.id))}${c.title_ar} (${c.slug})`;
    catParent.appendChild(o);
  }
}

function renderMultiCatBoxes() {
  const box = $('prj-cats-multi'); if (!box) return;
  box.innerHTML = '';
  for (const c of categories) {
    const lbl = document.createElement('label');
    lbl.className = 'inline-check';
    lbl.innerHTML = `<input type="checkbox" value="${c.id}" data-cat-check /> <span>${'↳'.repeat(calcDepth(c.id))} ${c.title_ar}</span>`;
    box.appendChild(lbl);
  }
}

function renderCategoryTree() {
  const ul = $('cat-tree'); ul.innerHTML = '';
  const walk = (parentId, depth) => {
    for (const c of categories.filter((x) => (x.parent_id || null) === parentId)) {
      const li = document.createElement('li');
      li.style.marginInlineStart = `${depth * 20}px`;
      const span = document.createElement('span');
      span.textContent = `${c.title_ar} / ${c.title_en} (${c.slug})`;
      const del = document.createElement('button');
      del.type = 'button'; del.className = 'btn btn-sm'; del.textContent = 'حذف آمن';
      del.addEventListener('click', async () => {
        try {
          const children = categories.filter((x) => x.parent_id === c.id);
          if (children.length > 0) { setStatus(`لا يمكن حذف "${c.slug}" قبل إعادة إسناد التصنيفات الفرعية (${children.length}).`); return; }
          await api(`/rest/v1/dg_categories?id=eq.${c.id}`, { method: 'DELETE' });
          await loadAll();
          setStatus(`تم حذف التصنيف "${c.slug}".`);
        } catch (err) { setStatus(`خطأ حذف: ${err.message}`); }
      });
      li.append(span, del);
      ul.appendChild(li);
      walk(c.id, depth + 1);
    }
  };
  walk(null, 0);
}

function renderTables() {
  const entMap = new Map(entities.map((e) => [e.id, e.legacy_id || e.id.slice(0, 8)]));
  const sharedTb = $('shared-tbody'); sharedTb.innerHTML = '';
  for (const e of entities) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${e.legacy_id || ''}</td><td>${e.entity_kind}</td><td>${e.site_category || '-'}</td><td>${e.platform || '-'}</td><td>${e.is_concept ? 'مستقل' : 'عميل'}</td>`;
    sharedTb.appendChild(tr);
  }
  const offTb = $('offers-tbody'); offTb.innerHTML = '';
  for (const o of offers) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${entMap.get(o.entity_id) || ''}</td><td>${o.locale}</td><td>${o.mode}</td><td>${o.currency || '-'}</td><td>${o.minor_units ?? '-'}</td><td>${o.approved ? 'approved' : 'quote'}</td>`;
    offTb.appendChild(tr);
  }
  const cmpTb = $('camps-tbody'); cmpTb.innerHTML = '';
  for (const c of campaigns) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${c.campaign_key}</td><td>${c.locale}</td><td>${c.channel}</td><td>${c.cta_text}</td><td>${c.active ? 'active' : 'paused'}</td>`;
    cmpTb.appendChild(tr);
  }
  const seoTb = $('seo-tbody'); seoTb.innerHTML = '';
  for (const s of seoBriefs) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td class="bidi-ltr">${s.canonical_path}</td><td>${s.locale}</td><td>${s.primary_intent}</td><td>${s.indexable ? 'index' : 'noindex'}</td>`;
    seoTb.appendChild(tr);
  }
  const funTb = $('funnel-tbody'); funTb.innerHTML = '';
  for (const e of entities.filter((x) => x.entity_kind === 'service')) {
    for (const loc of ['ar', 'en']) {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${e.legacy_id}</td><td>${loc}</td><td>لا توجد بيانات خارجية مربوطة</td>`;
      funTb.appendChild(tr);
    }
  }
  const relTb = $('releases-tbody'); relTb.innerHTML = '';
  for (const r of releases) {
    const tr = document.createElement('tr');
    const st = r.status || 'draft';
    tr.innerHTML = `<td class="bidi-ltr">${(r.id || '').slice(0, 8)}</td><td>${r.target_env}</td><td>${(r.locales_included || []).join(',')}</td><td><span class="badge badge-${st === 'published' ? 'published' : st === 'approved' ? 'approved' : 'draft'}">${st}</span></td><td class="bidi-ltr">${(r.created_at || '').slice(0, 19)}</td>`;
    relTb.appendChild(tr);
  }
}

async function saveDraft(locale) {
  const entityId = $(`${locale}-entity`).value;
  const slug = $(`${locale}-slug`).value.trim();
  if (!validateSlug(slug)) { setStatus('خطأ: الرابط المختصر غير صالح أو محجوز.'); return; }
  const latest = latestFor(entityId, locale);
  const nextRev = (latest?.revision || 0) + 1;
  const body = builders[locale].getItems();
  await api('/rest/v1/dg_entity_translations', {
    method: 'POST',
    headers: { Prefer: 'return=representation' },
    body: JSON.stringify({
      entity_id: entityId, locale, revision: nextRev, state: 'draft', slug,
      title: $(`${locale}-title`).value.trim(),
      description: $(`${locale}-desc`).value.trim(),
      cta_text: $(`${locale}-cta`).value.trim(),
      whatsapp_template: $(`${locale}-wa`).value.trim(),
      body, section_order: body.map((_, i) => i), created_by: session.user.id,
    }),
  });
  await loadAll();
  setStatus(`تم حفظ مسودة #${nextRev} (${locale.toUpperCase()}) — الحالة: draft.`);
}

async function approveLatest(locale) {
  const latest = latestFor($(`${locale}-entity`).value, locale);
  if (!latest) return;
  await api('/rest/v1/rpc/dg_approve_translation', { method: 'POST', body: JSON.stringify({ target_id: latest.id }) });
  await loadAll();
  setStatus(`تم اعتماد النسخة #${latest.revision} (${locale.toUpperCase()}) — الحالة: approved (ليس نشرًا للعامة بعد).`);
}

async function publishPointer(locale) {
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
  setStatus(`تم تحديث مؤشر الإصدار ${locale.toUpperCase()} للنسخة #${latest.revision} — الحالة: approved (يتطلب بناء لإظهاره للعامة).`);
}

async function rollbackLocale(locale) {
  const entityId = $(`${locale}-entity`).value;
  const curPtr = pointers.find((p) => p.entity_id === entityId && p.locale === locale);
  const prev = revisionsFor(entityId, locale).find((r) => r.revision < (curPtr?.published_revision || 0) && ['approved', 'published'].includes(r.state));
  if (!curPtr || !prev) { setStatus(`لا توجد نسخة سابقة معتمدة في ${locale.toUpperCase()}.`); return; }
  await api(`/rest/v1/dg_locale_live_pointers?entity_id=eq.${entityId}&locale=eq.${locale}`, {
    method: 'PATCH',
    body: JSON.stringify({ published_revision: prev.revision, expected_parent_hash: curPtr.parent_hash, published_by: session.user.id }),
  });
  await loadAll();
  setStatus(`تم التراجع في ${locale.toUpperCase()} إلى النسخة #${prev.revision}.`);
}

// UI Language Toggle (independent from content locale!)
function toggleUiLang() {
  uiLang = uiLang === 'ar' ? 'en' : 'ar';
  const html = $('admin-html');
  html.lang = uiLang; html.dir = uiLang === 'ar' ? 'rtl' : 'ltr';
  const label = uiLang === 'ar' ? 'EN UI' : 'AR UI';
  if ($('ui-lang-toggle')) $('ui-lang-toggle').textContent = label;
  if ($('auth-lang-toggle')) $('auth-lang-toggle').textContent = label;
  document.querySelectorAll('[data-ui-ar]').forEach((el) => {
    el.textContent = el.getAttribute(`data-ui-${uiLang}`) || el.textContent;
  });
}
$('ui-lang-toggle')?.addEventListener('click', toggleUiLang);
$('auth-lang-toggle')?.addEventListener('click', toggleUiLang);

// Password eye toggle without layout shift
$('eye')?.addEventListener('click', () => {
  const pw = $('login-password');
  if (!pw) return;
  pw.type = pw.type === 'password' ? 'text' : 'password';
});

// Cross-tab logout sync
window.addEventListener('storage', (ev) => {
  if (ev.key === LOGOUT_KEY && session) clearSession({ notifyRemote: false });
});

async function enterWorkspace(activeSession) {
  session = activeSession;
  clearSensitiveFormInputs();
  document.body.classList.remove('auth-mode');
  $('auth-view')?.classList.add('hidden');
  $('app-view')?.classList.remove('hidden');
  $('logout-btn')?.classList.remove('hidden');
  await loadAll();
}
window.__dgMountAdminWorkspace = enterWorkspace;

function renderOtpCells() {
  const cells = Array.from(document.querySelectorAll('#boxes .cell'));
  cells.forEach((c, i) => {
    c.classList.toggle('hot', i === otpCode.length);
    const ch = otpCode[i] || '';
    if (c.textContent !== ch) c.innerHTML = ch ? `<span>${ch}</span>` : '';
  });
}

async function submitOtpCode() {
  if (!pendingMfa || otpBusy || otpCode.length !== 6) return;
  otpBusy = true;
  const box = $('boxes'); const card = $('verify'); const copy = $('copy'); const errEl = $('otp-error');
  if (box) box.classList.add('scanning');
  if (errEl) errEl.textContent = '';
  try {
    const chRes = await fetch(`${SUPA_URL}/auth/v1/factors/${pendingMfa.factorId}/challenge`, {
      method: 'POST',
      headers: { apikey: anonKey, Authorization: `Bearer ${pendingMfa.token}`, 'Content-Type': 'application/json' },
    });
    const chData = await chRes.json();
    if (!chRes.ok) throw new Error('challenge_failed');
    const vfRes = await fetch(`${SUPA_URL}/auth/v1/factors/${pendingMfa.factorId}/verify`, {
      method: 'POST',
      headers: { apikey: anonKey, Authorization: `Bearer ${pendingMfa.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ challenge_id: chData.id, code: otpCode }),
    });
    const vfData = await vfRes.json();
    if (!vfRes.ok) throw new Error('invalid_code');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cells = Array.from(document.querySelectorAll('#boxes .cell'));
    playOtpSuccessSequence({
      cardEl: card, boxEl: box, copyEl: copy, cells, reduced, lang: uiLang,
      onComplete: () => { enterWorkspace(vfData.session || { access_token: vfData.access_token, user: vfData.user || pendingMfa.user }); },
    });
  } catch (_) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    playOtpErrorShake(box, reduced);
    if (errEl) errEl.textContent = uiLang === 'ar' ? 'الرمز غير صحيح أو منتهي الصلاحية.' : 'Invalid or expired code.';
    setTimeout(() => { otpBusy = false; otpCode = ''; if ($('otp-hidden-input')) $('otp-hidden-input').value = ''; renderOtpCells(); box?.classList.remove('scanning'); }, 520);
  }
}

$('boxes')?.addEventListener('click', () => $('otp-hidden-input')?.focus());
$('otp-hidden-input')?.addEventListener('input', (e) => {
  otpCode = normalizeDigits(e.target.value).slice(0, 6);
  e.target.value = otpCode;
  renderOtpCells();
  if (otpCode.length === 6) submitOtpCode();
});
$('otp-back')?.addEventListener('click', () => { clearSession({ notifyRemote: true }); });

// Real Password Login + TOTP Factor Discovery (standalone local dist-admin mode only)
$('login-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const goBtn = $('go'); const errEl = $('auth-error');
  if (errEl) errEl.textContent = '';
  if (!anonKey) {
    if (errEl) errEl.textContent = uiLang === 'ar' ? 'إعداد الخادم غير مكتمل في هذا البناء.' : 'Public client key missing in this build.';
    return;
  }
  const email = $('login-email').value.trim();
  const password = $('login-password').value;
  if (!email || !password) return;
  playCheckingState(goBtn, 'جاري التحقق', 'Verifying', uiLang);
  try {
    const res = await fetch(`${SUPA_URL}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: { apikey: anonKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error('auth_failed');

    // Clear password immediately once authenticated
    $('login-password').value = '';

    // Check real enrolled MFA TOTP factors on server
    const totpFactor = (data.user?.factors || []).find((f) => f.factor_type === 'totp' && f.status === 'verified');
    if (totpFactor) {
      pendingMfa = { factorId: totpFactor.id, token: data.access_token, user: data.user };
      otpCode = ''; otpBusy = false;
      $('login-section').hidden = true;
      $('verify').hidden = false;
      renderOtpCells();
      $('otp-hidden-input')?.focus();
      resetCheckingState(goBtn, uiLang);
      return;
    }
    // R20 strict MFA gate: NEVER bypass to enterWorkspace without a verified TOTP factor!
    // Hold temporary AAL1 token ONLY inside enrollSession so owner can enroll TOTP once in-browser.
    // Workspace data stays strictly hidden and unfetched until AAL2 verification succeeds.
    enrollSession = { token: data.access_token, user: data.user, factorId: null };
    resetCheckingState(goBtn, uiLang);
    $('login-section').hidden = true;
    const mfaReq = $('mfa-required');
    if (mfaReq) {
      mfaReq.hidden = false;
    } else if (errEl) {
      errEl.textContent = uiLang === 'ar'
        ? 'يلزم تفعيل عامل التحقق الثنائي (TOTP) قبل فتح لوحة الإدارة.'
        : 'A verified TOTP authenticator factor is required before opening the admin workspace.';
    }
    return;
  } catch (_) {
    resetCheckingState(goBtn, uiLang);
    if (errEl) errEl.textContent = uiLang === 'ar' ? 'بيانات الدخول غير صحيحة أو تعذّر الاتصال.' : 'Invalid credentials or connection failed.';
  }
});

$('mfa-req-logout')?.addEventListener('click', () => { clearSession({ notifyRemote: true }); });
$('totp-start-enroll-btn')?.addEventListener('click', async () => {
  const errEl = $('totp-enroll-err');
  if (!enrollSession?.token || !SUPA_URL || !anonKey) return;
  if (errEl) errEl.textContent = '';
  try {
    const res = await fetch(`${SUPA_URL}/auth/v1/factors`, {
      method: 'POST',
      headers: { apikey: anonKey, Authorization: `Bearer ${enrollSession.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ factor_type: 'totp', friendly_name: 'AHMED DG Owner' }),
    });
    const d = await res.json();
    if (!res.ok || !d.id || !d.totp?.qr_code) throw new Error('enroll_failed');
    enrollSession.factorId = d.id;
    const qrWrap = $('totp-qr-wrap');
    if (qrWrap) {
      // Render SVG strictly inside authenticated user session (never logged/stored/screenshotted).
      const raw = String(d.totp.qr_code);
      if (raw.startsWith('data:image/')) {
        const img = document.createElement('img'); img.src = raw; img.width = 180; img.height = 180; img.alt = 'TOTP QR';
        qrWrap.innerHTML = ''; qrWrap.appendChild(img);
      } else {
        qrWrap.innerHTML = '';
        const img = document.createElement('img'); img.src = `data:image/svg+xml;utf8,${encodeURIComponent(raw)}`; img.width = 180; img.height = 180; img.alt = 'TOTP QR';
        qrWrap.appendChild(img);
      }
    }
    const box = $('totp-enroll-box'); if (box) box.hidden = false;
    $('totp-enroll-code')?.focus();
  } catch (_) {
    if (errEl) errEl.textContent = uiLang === 'ar' ? 'تعذّر بدء تسجيل TOTP.' : 'Could not start TOTP enrollment.';
  }
});
$('totp-enroll-verify-btn')?.addEventListener('click', async () => {
  const errEl = $('totp-enroll-err');
  const code = normalizeDigits($('totp-enroll-code')?.value || '').slice(0, 6);
  if (!enrollSession?.factorId || code.length !== 6) {
    if (errEl) errEl.textContent = uiLang === 'ar' ? 'أدخل 6 أرقام صحيحة.' : 'Enter a valid 6-digit code.';
    return;
  }
  try {
    const chRes = await fetch(`${SUPA_URL}/auth/v1/factors/${enrollSession.factorId}/challenge`, {
      method: 'POST', headers: { apikey: anonKey, Authorization: `Bearer ${enrollSession.token}`, 'Content-Type': 'application/json' },
    });
    const ch = await chRes.json();
    if (!chRes.ok || !ch.id) throw new Error('ch_fail');
    const vfRes = await fetch(`${SUPA_URL}/auth/v1/factors/${enrollSession.factorId}/verify`, {
      method: 'POST', headers: { apikey: anonKey, Authorization: `Bearer ${enrollSession.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ challenge_id: ch.id, code }),
    });
    const vf = await vfRes.json();
    if (!vfRes.ok) throw new Error('vf_fail');
    const qrWrap = $('totp-qr-wrap'); if (qrWrap) qrWrap.innerHTML = '';
    const nextSession = vf.session || { access_token: vf.access_token, user: vf.user || enrollSession.user };
    enrollSession = null;
    $('mfa-required').hidden = true;
    await enterWorkspace(nextSession);
  } catch (_) {
    if (errEl) errEl.textContent = uiLang === 'ar' ? 'رمز التحقق غير صحيح أو منتهي.' : 'Invalid or expired verification code.';
  }
});
function renderPlacementsList() {
  const ul = $('placements-list');
  if (!ul) return;
  ul.innerHTML = '';
  placements.forEach((p, idx) => {
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.textContent = `${p.entityKind}:${p.entityId} → [${p.targetPages.join(', ')}] (${p.slot}, ${p.locale}, #${p.order})`;
    const del = document.createElement('button');
    del.type = 'button'; del.className = 'btn btn-sm'; del.textContent = 'حذف';
    del.addEventListener('click', async () => {
      placements.splice(idx, 1);
      await savePlacements();
    });
    li.append(span, del); ul.appendChild(li);
  });
}
async function savePlacements() {
  await api('/rest/v1/dg_site_settings?id=eq.default', {
    method: 'PATCH',
    body: JSON.stringify({ placements, updated_by: session.user.id }),
  });
  renderPlacementsList();
  setStatus(`تم حفظ ${placements.length} موضع ظهور في الإعدادات.`);
}
$('placement-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const item = sanitizePlacement({
      entityId: $('pl-entity').value.trim(),
      entityKind: $('pl-kind').value,
      targetPages: $('pl-pages').value.split(',').map((x) => x.trim()).filter(Boolean),
      slot: $('pl-slot').value,
      locale: $('pl-locale').value,
      order: Number($('pl-order').value) || 0,
      visible: $('pl-visible').checked,
    }, placements.length);
    if (!item) { setStatus('بيانات موضع الظهور غير صالحة.'); return; }
    placements.push(item);
    await savePlacements();
    $('placement-form').reset();
  } catch (err) { setStatus(`خطأ مواضع: ${err.message}`); }
});
$('logout-btn').addEventListener('click', () => { clearSession({ notifyRemote: true }); });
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
    builders[loc].add($(`${loc}-block-type`).value, txt);
    $(`${loc}-block-text`).value = '';
  });
  $(`${loc}-undo`).addEventListener('click', () => builders[loc].undo());
  $(`${loc}-redo`).addEventListener('click', () => builders[loc].redo());
  $(`${loc}-preview-mob`).addEventListener('click', () => { const w = $(`${loc}-preview-wrap`); w.classList.remove('hidden'); w.dataset.mode = 'mobile'; });
  $(`${loc}-preview-desk`).addEventListener('click', () => { const w = $(`${loc}-preview-wrap`); w.classList.remove('hidden'); w.dataset.mode = 'desktop'; });
  $(`${loc}-save-draft`).addEventListener('click', () => saveDraft(loc).catch((err) => setStatus(`خطأ: ${err.message}`)));
  $(`${loc}-approve`).addEventListener('click', () => approveLatest(loc).catch((err) => setStatus(`خطأ: ${err.message}`)));
  $(`${loc}-publish`).addEventListener('click', () => publishPointer(loc).catch((err) => setStatus(`خطأ: ${err.message}`)));
  $(`${loc}-rollback`).addEventListener('click', () => rollbackLocale(loc).catch((err) => setStatus(`خطأ: ${err.message}`)));
}

// Brand, 3D & Motion Settings
$('brand-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const palKey = $('set-palette').value;
    await api('/rest/v1/dg_site_settings?id=eq.default', {
      method: 'PATCH',
      body: JSON.stringify({
        brand_name: $('set-brand-name').value.trim() || 'AHMED DG',
        logo_text: $('set-logo-text').value.trim() || 'DG',
        palette: SAFE_PALETTES[palKey] || SAFE_PALETTES.petrolDark,
        typography: { ar: 'IBM Plex Sans Arabic', en: 'Plus Jakarta Sans', baseSizePx: Number($('set-font-size').value) || 17 },
        hero_3d_config: {
          enabled: $('set-3d-enabled').checked, model: 'crystal-metal-dg',
          lightIntensity: Number.isFinite(Number($('set-3d-light').value)) ? Number($('set-3d-light').value) : 1.0,
          speed: Number.isFinite(Number($('set-3d-speed').value)) ? Number($('set-3d-speed').value) : 1.0,
          featuredIds: ($('set-featured-ids')?.value || '').split(',').map((x) => x.trim()).filter(Boolean),
        },
        contact_topics: {
          ar: ($('set-topics-ar')?.value || '').split(',').map((x) => x.trim()).filter(Boolean),
          en: ($('set-topics-en')?.value || '').split(',').map((x) => x.trim()).filter(Boolean),
        },
        search_synonyms: ($('set-synonyms')?.value || '').split('\n').map((line) => line.split(',').map((w) => w.trim()).filter(Boolean)).filter((g) => g.length > 0),
        motion_config: { enabled: $('set-motion-enabled').checked, preset: $('set-motion-preset').value, scrollTurnDeg: Number($('set-scroll-deg').value) || 18 },
        updated_by: session.user.id,
      }),
    });
    setStatus('تم حفظ إعدادات الهوية والمشهد ثلاثي الأبعاد والحركة بنجاح.');
  } catch (err) { setStatus(`خطأ إعدادات: ${err.message}`); }
});

// Media Upload
$('media-upload-btn').addEventListener('click', async () => {
  try {
    const file = $('media-file-input').files?.[0];
    if (!file) { setStatus('اختر ملفًا أولًا.'); return; }
    if (file.size > 20 * 1024 * 1024) { setStatus('حجم الملف يتجاوز حد 20MB.'); return; }
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const objPath = `uploads/${Date.now()}-${safeName}`;
    setStatus('جارٍ رفع الملف إلى dg-media...');
    const res = await fetch(`${SUPA_URL}/storage/v1/object/dg-media/${objPath}`, {
      method: 'POST',
      headers: { apikey: anonKey, Authorization: `Bearer ${session.access_token}`, 'Content-Type': file.type || 'application/octet-stream' },
      body: file,
    });
    if (!res.ok) throw new Error(`Storage ${res.status}: ${(await res.text()).slice(0, 120)}`);
    const pubUrl = `${SUPA_URL}/storage/v1/object/public/dg-media/${objPath}`;
    $('media-public-url').value = pubUrl;
    $('prj-hero').value = pubUrl;
    await api('/rest/v1/dg_media_assets', {
      method: 'POST',
      body: JSON.stringify({
        storage_path: `dg-media/${objPath}`, public_url: pubUrl,
        kind: (file.type || '').startsWith('video') ? 'video' : 'image',
        mime_type: file.type || 'image/png', byte_size: file.size,
        alt_ar: $('media-alt-ar').value.trim(), alt_en: $('media-alt-en').value.trim(),
        created_by: session.user.id,
      }),
    });
    setStatus(`تم رفع الملف وحفظ بياناته في dg-media: ${objPath}`);
  } catch (err) { setStatus(`خطأ وسائط: ${err.message}`); }
});

// Create Nested Category with cycle guard
$('cat-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const slug = $('cat-slug').value.trim();
    const parentId = $('cat-parent').value || null;
    if (!validateSlug(slug)) { setStatus('Slug التصنيف غير صالح.'); return; }
    if (categories.some((c) => c.slug === slug)) { setStatus('Slug التصنيف مكرر.'); return; }
    if (checkCategoryCycle(categories, null, parentId)) { setStatus('خطأ: تداخل دائري مرفوض.'); return; }
    await api('/rest/v1/dg_categories', {
      method: 'POST',
      body: JSON.stringify({ slug, parent_id: parentId, title_ar: $('cat-ar').value.trim(), title_en: $('cat-en').value.trim(), sort_order: categories.length + 1 }),
    });
    $('cat-form').reset(); await loadAll();
    setStatus(`تم إنشاء التصنيف "${slug}".`);
  } catch (err) { setStatus(`خطأ تصنيف: ${err.message}`); }
});

// Create Project with multi-categories + gallery/video arrays
$('project-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const slug = $('prj-slug').value.trim();
    if (!validateSlug(slug)) { setStatus('Slug المشروع غير صالح.'); return; }
    const checkedCatIds = Array.from(document.querySelectorAll('[data-cat-check]:checked')).map((el) => el.value);
    const primaryCatId = checkedCatIds[0] || null;
    const catObj = categories.find((x) => x.id === primaryCatId);
    const heroUrl = $('prj-hero').value.trim() || '/media/luxury-arabic-fragrance-house/hero.webp';
    const gallery = $('prj-gallery').value.split(',').map((s) => s.trim()).filter(Boolean);
    const videoUrl = $('prj-video').value.trim();
    const [ent] = await api('/rest/v1/dg_entities', {
      method: 'POST', headers: { Prefer: 'return=representation' },
      body: JSON.stringify({
        legacy_id: $('prj-id').value.trim(), entity_kind: 'project',
        site_category: catObj?.slug || 'stores', category_id: primaryCatId,
        platform: $('prj-platform').value.trim(), is_concept: $('prj-concept').checked,
        proof_approved: true, exposure_rights: 'owner_portfolio_existing',
        factual_proof: { gallery, videos: videoUrl ? [videoUrl] : [] },
      }),
    });
    for (const cid of checkedCatIds) {
      await api('/rest/v1/dg_project_categories', { method: 'POST', body: JSON.stringify({ entity_id: ent.id, category_id: cid }) });
    }
    for (const loc of ['ar', 'en']) {
      const title = $(`prj-title-${loc}`).value.trim();
      const desc = $(`prj-desc-${loc}`).value.trim();
      await api('/rest/v1/dg_entity_translations', {
        method: 'POST',
        body: JSON.stringify({
          entity_id: ent.id, locale: loc, revision: 1, state: 'approved', slug, title, short_name: title, description: desc,
          hero: { imageUrl: heroUrl }, body: [{ type: 'paragraph', text: desc }],
          cta_text: loc === 'ar' ? 'اطلب مثله' : 'Request similar',
          whatsapp_template: loc === 'ar' ? `هلا أحمد، شفت مشروع ${title} وأبغى مثله لنشاطي.` : `Hi Ahmed, I saw ${title} and would like a similar project.`,
          created_by: session.user.id,
        }),
      });
      await api('/rest/v1/dg_locale_live_pointers', { method: 'POST', body: JSON.stringify({ entity_id: ent.id, locale: loc, published_revision: 1, published_by: session.user.id }) });
    }
    $('project-form').reset(); await loadAll();
    setStatus(`تم إنشاء المشروع "${slug}" مع ${checkedCatIds.length} تصنيف و${gallery.length} صور معرض.`);
  } catch (err) { setStatus(`خطأ مشروع: ${err.message}`); }
});

// Create Dynamic Bilingual Service (independent AR/EN slugs)
$('service-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const arSlug = $('svc-slug-ar').value.trim();
    const enSlug = $('svc-slug-en').value.trim();
    if (!validateSlug(arSlug) || !validateSlug(enSlug)) { setStatus('أحد روابط الخدمة غير صالح.'); return; }
    const [ent] = await api('/rest/v1/dg_entities', {
      method: 'POST', headers: { Prefer: 'return=representation' },
      body: JSON.stringify({
        legacy_id: $('svc-id').value.trim(), entity_kind: 'service', site_category: 'web',
        platform: $('svc-platform').value.trim(), is_concept: false, proof_approved: true, exposure_rights: 'owner_portfolio_existing',
        factual_proof: { family: $('service-family')?.value || 'websites', parentServiceId: $('svc-parent')?.value.trim() || null },
      }),
    });
    for (const loc of ['ar', 'en']) {
      const title = $(`svc-title-${loc}`).value.trim();
      const desc = $(`svc-desc-${loc}`).value.trim();
      const slug = loc === 'ar' ? arSlug : enSlug;
      await api('/rest/v1/dg_entity_translations', {
        method: 'POST',
        body: JSON.stringify({
          entity_id: ent.id, locale: loc, revision: 1, state: 'approved', slug, title, short_name: title, description: desc,
          cta_text: loc === 'ar' ? 'اطلب الخدمة' : 'Request service',
          whatsapp_template: loc === 'ar' ? `هلا أحمد، أبغى خدمة ${title} لنشاطي.` : `Hi Ahmed, I would like a quote for ${title}.`,
          created_by: session.user.id,
        }),
      });
      await api('/rest/v1/dg_locale_live_pointers', { method: 'POST', body: JSON.stringify({ entity_id: ent.id, locale: loc, published_revision: 1, published_by: session.user.id }) });
    }
    $('service-form').reset(); await loadAll();
    setStatus(`تم إنشاء الخدمة الديناميكية "${arSlug}" / "${enSlug}" بنجاح.`);
  } catch (err) { setStatus(`خطأ خدمة: ${err.message}`); }
});

// Create Standalone Bilingual Page (/ar/p/<slug>/ and /en/p/<slug>/)
$('page-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const slug = $('pg-slug').value.trim();
    if (!validateSlug(slug)) { setStatus('Slug الصفحة غير صالح.'); return; }
    const [ent] = await api('/rest/v1/dg_entities', {
      method: 'POST', headers: { Prefer: 'return=representation' },
      body: JSON.stringify({ legacy_id: $('pg-id').value.trim(), entity_kind: 'page', site_category: 'web', platform: 'Page', is_concept: false, proof_approved: true, exposure_rights: 'owner_portfolio_existing' }),
    });
    for (const loc of ['ar', 'en']) {
      const title = $(`pg-title-${loc}`).value.trim();
      const desc = $(`pg-desc-${loc}`).value.trim();
      await api('/rest/v1/dg_entity_translations', {
        method: 'POST',
        body: JSON.stringify({
          entity_id: ent.id, locale: loc, revision: 1, state: 'approved', slug, title, short_name: title, description: desc,
          body: [{ type: 'paragraph', text: desc }],
          cta_text: loc === 'ar' ? 'ابدأ مشروعك' : 'Start a project',
          whatsapp_template: loc === 'ar' ? `هلا أحمد، اطلعت على صفحة ${title}.` : `Hi Ahmed, I viewed ${title}.`,
          created_by: session.user.id,
        }),
      });
      await api('/rest/v1/dg_locale_live_pointers', { method: 'POST', body: JSON.stringify({ entity_id: ent.id, locale: loc, published_revision: 1, published_by: session.user.id }) });
    }
    $('page-form').reset(); await loadAll();
    setStatus(`تم إنشاء الصفحة المستقلة "/ar/p/${slug}/" و"/en/p/${slug}/".`);
  } catch (err) { setStatus(`خطأ صفحة: ${err.message}`); }
});

// Export safe JSON backup
$('export-backup-btn')?.addEventListener('click', () => {
  const blob = new Blob([JSON.stringify({ exported_at: new Date().toISOString(), entities, categories, offers, campaigns, seoBriefs }, null, 2)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'ahmed-dg-v7-backup.json'; a.click();
  setStatus('تم تصدير النسخة الاحتياطية JSON.');
});

// Offers, Campaigns, SEO & Dispatch
$('offer-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const mode = $('off-mode').value;
    await api('/rest/v1/dg_offer_terms', {
      method: 'POST',
      body: JSON.stringify({
        entity_id: $('off-entity').value, package_key: 'standard', locale: $('off-locale').value,
        revision: offers.length + 2, mode, currency: mode === 'quote' ? null : $('off-currency').value,
        minor_units: mode === 'quote' ? null : Number($('off-minor').value || 0), approved: $('off-approved').checked,
      }),
    });
    await loadAll(); setStatus('تم حفظ العرض بنجاح.');
  } catch (err) { setStatus(`خطأ عرض: ${err.message}`); }
});
$('camp-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await api('/rest/v1/dg_campaigns', {
      method: 'POST',
      body: JSON.stringify({
        locale: $('cmp-locale').value, campaign_key: $('cmp-key').value.trim(), channel: $('cmp-channel').value.trim(),
        cta_text: $('cmp-cta').value.trim(), terms_summary: $('cmp-terms').value.trim(), active: $('cmp-active').checked,
      }),
    });
    $('camp-form').reset(); await loadAll(); setStatus('تم حفظ الحملة.');
  } catch (err) { setStatus(`خطأ حملة: ${err.message}`); }
});
$('seo-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await api('/rest/v1/dg_search_briefs?on_conflict=entity_id,locale', {
      method: 'POST', headers: { Prefer: 'resolution=merge-duplicates' },
      body: JSON.stringify({
        entity_id: $('seo-entity').value, locale: $('seo-locale').value, primary_intent: $('seo-intent').value.trim(),
        canonical_path: $('seo-path').value.trim(), seo_title: $('seo-title').value.trim(), private_notes: $('seo-notes').value.trim(), indexable: $('seo-indexable').checked,
      }),
    });
    await loadAll(); setStatus('تم حفظ موجز SEO.');
  } catch (err) { setStatus(`خطأ SEO: ${err.message}`); }
});
async function triggerDispatch(targetEnv) {
  try {
    setStatus(targetEnv === 'production' ? 'جارٍ النشر إلى الإنتاج...' : 'جاهز للمعاينة — جارٍ إطلاق Staging...');
    const res = await fetch(`${SUPA_URL}/functions/v1/dispatch-staging`, {
      method: 'POST',
      headers: { apikey: anonKey, Authorization: `Bearer ${session.access_token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ target_env: targetEnv, locales: ['ar', 'en'] }),
    });
    const data = await res.json();
    await loadAll();
    if (res.ok && (data.status === 'dispatched' || data.deduplicated)) {
      setStatus(data.deduplicated ? 'تم النشر بنجاح (إصدار مطابق سابقاً — لا تكرار).' : 'جارٍ التحقق من الموقع بعد إطلاق النشر...');
    } else if (data.status === 'BLOCKED') {
      setStatus(`تعذر النشر: ينتظر ضبط أسرار الخادم (${data.reason || 'BLOCKED'}).`);
    } else {
      setStatus(`تعذر النشر (HTTP ${res.status}): ${data.error || data.reason || 'خطأ غير معروف'}`);
    }
  } catch (err) { setStatus(`تعذر النشر: ${err.message}`); }
}
$('dispatch-staging-btn').addEventListener('click', () => triggerDispatch('staging'));
$('dispatch-production-btn')?.addEventListener('click', () => triggerDispatch('production'));
