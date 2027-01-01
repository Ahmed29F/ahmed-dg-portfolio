// AHMED DG V8.4 — Minimal Auth-Only Gate Controller (/studio-gate/)
// Contains ZERO CMS workspace HTML, ZERO builder code, ZERO privileged data.
// Only after real Supabase AAL2 (TOTP) verification does it fetch the owner-only
// workspace bundle from the authenticated Edge Function, verify its SHA-256,
// and mount it into #app-mount. Revokes the Blob URL cleanly on sign-out.
import {
  clearSensitiveFormInputs,
  normalizeDigits,
  playCheckingState,
  playOtpErrorShake,
  playOtpSuccessSequence,
  resetCheckingState,
} from './admin-auth-v8.js';

const SUPA_URL = (document.body.dataset.supabaseUrl || '').trim();
const ANON_KEY = (document.body.dataset.supabaseAnon || '').trim();
const LOGOUT_KEY = 'ahmed_dg_admin_logout_ts';

let uiLang = 'ar';
let pendingMfa = null;
let enrollSession = null;
let otpCode = '';
let otpBusy = false;
let currentBlobUrl = null;
let activeToken = null;

const $ = (id) => document.getElementById(id);

async function sha256Hex(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

function setAuthError(msg) {
  const el = $('auth-error');
  if (el) el.textContent = msg;
}

async function clearGateSession({ notifyRemote = true } = {}) {
  const tok = activeToken || pendingMfa?.token || enrollSession?.token || null;
  activeToken = null; pendingMfa = null; enrollSession = null; otpCode = ''; otpBusy = false;
  if (currentBlobUrl) { try { URL.revokeObjectURL(currentBlobUrl); } catch (_) {} currentBlobUrl = null; }
  const mount = $('app-mount'); if (mount) { mount.innerHTML = ''; mount.classList.add('hidden'); }
  const styleEl = $('dg-ws-style'); if (styleEl) styleEl.remove();
  const qrWrap = $('totp-qr-wrap'); if (qrWrap) qrWrap.innerHTML = '';
  const enrollBox = $('totp-enroll-box'); if (enrollBox) enrollBox.hidden = true;
  clearSensitiveFormInputs();

  document.body.classList.add('auth-mode');
  $('login-section').hidden = false;
  $('verify').hidden = true; $('verify').classList.remove('success');
  $('mfa-required').hidden = true;
  $('auth-view').classList.remove('hidden');
  resetCheckingState($('go'), uiLang);
  try { localStorage.setItem(LOGOUT_KEY, String(Date.now())); } catch (_) {}

  if (notifyRemote && tok && SUPA_URL && ANON_KEY) {
    try {
      await fetch(`${SUPA_URL}/auth/v1/logout`, {
        method: 'POST',
        headers: { apikey: ANON_KEY, Authorization: `Bearer ${tok}` },
      });
    } catch (_) {}
  }
}

async function loadProtectedWorkspace(verifiedSession) {
  activeToken = verifiedSession?.access_token || null;
  if (!activeToken || !SUPA_URL || !ANON_KEY) {
    setAuthError(uiLang === 'ar' ? 'تعذّر التحقق من الجلسة.' : 'Session verification failed.');
    return;
  }
  const errTarget = !$('verify').hidden ? $('otp-error') : $('totp-enroll-err');
  try {
    const res = await fetch(`${SUPA_URL}/functions/v1/admin-workspace`, {
      method: 'POST',
      headers: {
        apikey: ANON_KEY,
        Authorization: `Bearer ${activeToken}`,
        'Content-Type': 'application/json',
      },
    });
    const data = await res.json();
    if (!res.ok || !data?.ok || !data.html || !data.script || !data.sha256) {
      throw new Error(data?.error || `HTTP_${res.status}`);
    }
    // Verify integrity digest before mounting workspace
    const actualHash = await sha256Hex(`${data.style || ''}\n${data.html}\n${data.script}`);
    if (actualHash !== data.sha256) {
      throw new Error('INTEGRITY_MISMATCH');
    }

    // Mount workspace style & HTML inside private container
    if (data.style) {
      const st = document.createElement('style');
      st.id = 'dg-ws-style';
      st.textContent = data.style;
      document.head.appendChild(st);
    }
    const mount = $('app-mount');
    mount.innerHTML = data.html;
    mount.classList.remove('hidden');
    $('auth-view').classList.add('hidden');
    document.body.classList.remove('auth-mode');
    clearSensitiveFormInputs();

    // Pass verified session & config via ephemeral bridge consumed immediately and cleared
    window.__dgGateBoot = {
      supabaseUrl: SUPA_URL,
      supabaseAnon: ANON_KEY,
      session: verifiedSession,
      onSignOut: () => clearGateSession({ notifyRemote: true }),
    };

    const blob = new Blob([data.script], { type: 'text/javascript' });
    currentBlobUrl = URL.createObjectURL(blob);
    await import(/* @vite-ignore */ currentBlobUrl);
    if (typeof window.__dgMountAdminWorkspace === 'function') {
      await window.__dgMountAdminWorkspace(verifiedSession);
    }
    URL.revokeObjectURL(currentBlobUrl);
    currentBlobUrl = null;
  } catch (err) {
    if (errTarget) {
      errTarget.textContent = uiLang === 'ar'
        ? `تعذّر تحميل لوحة الإدارة المحمية (${err?.message || 'error'}).`
        : `Failed to load protected workspace (${err?.message || 'error'}).`;
    }
    otpBusy = false;
  }
}

function toggleUiLang() {
  uiLang = uiLang === 'ar' ? 'en' : 'ar';
  const html = $('admin-html');
  html.lang = uiLang; html.dir = uiLang === 'ar' ? 'rtl' : 'ltr';
  const lbl = uiLang === 'ar' ? 'EN UI' : 'AR UI';
  if ($('auth-lang-toggle')) $('auth-lang-toggle').textContent = lbl;
  document.querySelectorAll('[data-ui-ar]').forEach((el) => {
    el.textContent = el.getAttribute(`data-ui-${uiLang}`) || el.textContent;
  });
}

function renderOtpCells() {
  document.querySelectorAll('#boxes .cell').forEach((c, i) => {
    c.classList.toggle('hot', i === otpCode.length);
    const ch = otpCode[i] || '';
    if (c.textContent !== ch) c.innerHTML = ch ? `<span>${ch}</span>` : '';
  });
}

async function submitOtpCode() {
  if (!pendingMfa || otpBusy || otpCode.length !== 6) return;
  otpBusy = true;
  const box = $('boxes'), card = $('verify'), copy = $('copy'), errEl = $('otp-error');
  if (box) box.classList.add('scanning');
  if (errEl) errEl.textContent = '';
  try {
    const chRes = await fetch(`${SUPA_URL}/auth/v1/factors/${pendingMfa.factorId}/challenge`, {
      method: 'POST',
      headers: { apikey: ANON_KEY, Authorization: `Bearer ${pendingMfa.token}`, 'Content-Type': 'application/json' },
    });
    const chData = await chRes.json();
    if (!chRes.ok) throw new Error('challenge_failed');
    const vfRes = await fetch(`${SUPA_URL}/auth/v1/factors/${pendingMfa.factorId}/verify`, {
      method: 'POST',
      headers: { apikey: ANON_KEY, Authorization: `Bearer ${pendingMfa.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ challenge_id: chData.id, code: otpCode }),
    });
    const vfData = await vfRes.json();
    if (!vfRes.ok) throw new Error('invalid_code');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cells = Array.from(document.querySelectorAll('#boxes .cell'));
    const nextSess = vfData.session || { access_token: vfData.access_token, user: vfData.user || pendingMfa.user };
    playOtpSuccessSequence({
      cardEl: card, boxEl: box, copyEl: copy, cells, reduced, lang: uiLang,
      onComplete: () => { loadProtectedWorkspace(nextSess); },
    });
  } catch (_) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    playOtpErrorShake(box, reduced);
    if (errEl) errEl.textContent = uiLang === 'ar' ? 'الرمز غير صحيح أو منتهي الصلاحية.' : 'Invalid or expired code.';
    setTimeout(() => { otpBusy = false; otpCode = ''; if ($('otp-hidden-input')) $('otp-hidden-input').value = ''; renderOtpCells(); box?.classList.remove('scanning'); }, 520);
  }
}

$('auth-lang-toggle')?.addEventListener('click', toggleUiLang);
$('eye')?.addEventListener('click', () => { const pw = $('login-password'); if (pw) pw.type = pw.type === 'password' ? 'text' : 'password'; });
$('boxes')?.addEventListener('click', () => $('otp-hidden-input')?.focus());
$('otp-hidden-input')?.addEventListener('input', (e) => {
  otpCode = normalizeDigits(e.target.value).slice(0, 6);
  e.target.value = otpCode;
  renderOtpCells();
  if (otpCode.length === 6) submitOtpCode();
});
$('otp-back')?.addEventListener('click', () => clearGateSession({ notifyRemote: true }));
$('mfa-req-logout')?.addEventListener('click', () => clearGateSession({ notifyRemote: true }));
window.addEventListener('storage', (ev) => { if (ev.key === LOGOUT_KEY && activeToken) clearGateSession({ notifyRemote: false }); });

$('login-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const goBtn = $('go');
  setAuthError('');
  if (!SUPA_URL || !ANON_KEY) {
    setAuthError(uiLang === 'ar' ? 'إعداد الاتصال العام غير مكتمل في هذا البناء.' : 'Public client configuration missing.');
    return;
  }
  const email = $('login-email').value.trim();
  const password = $('login-password').value;
  if (!email || !password) return;
  playCheckingState(goBtn, 'جاري التحقق', 'Verifying', uiLang);
  try {
    const res = await fetch(`${SUPA_URL}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: { apikey: ANON_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error('auth_failed');
    $('login-password').value = '';

    const totpFactor = (data.user?.factors || []).find((f) => f.factor_type === 'totp' && f.status === 'verified');
    resetCheckingState(goBtn, uiLang);
    if (totpFactor) {
      pendingMfa = { factorId: totpFactor.id, token: data.access_token, user: data.user };
      otpCode = ''; otpBusy = false;
      $('login-section').hidden = true;
      $('verify').hidden = false;
      renderOtpCells();
      $('otp-hidden-input')?.focus();
      return;
    }
    enrollSession = { token: data.access_token, user: data.user, factorId: null };
    $('login-section').hidden = true;
    $('mfa-required').hidden = false;
  } catch (_) {
    resetCheckingState(goBtn, uiLang);
    setAuthError(uiLang === 'ar' ? 'بيانات الدخول غير صحيحة أو تعذّر الاتصال.' : 'Invalid credentials or connection failed.');
  }
});

$('totp-start-enroll-btn')?.addEventListener('click', async () => {
  const errEl = $('totp-enroll-err');
  if (!enrollSession?.token) return;
  if (errEl) errEl.textContent = '';
  try {
    const res = await fetch(`${SUPA_URL}/auth/v1/factors`, {
      method: 'POST',
      headers: { apikey: ANON_KEY, Authorization: `Bearer ${enrollSession.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ factor_type: 'totp', friendly_name: 'AHMED DG Owner' }),
    });
    const d = await res.json();
    if (!res.ok || !d.id || !d.totp?.qr_code) throw new Error('enroll_failed');
    enrollSession.factorId = d.id;
    const qrWrap = $('totp-qr-wrap');
    if (qrWrap) {
      const raw = String(d.totp.qr_code);
      const img = document.createElement('img');
      img.src = raw.startsWith('data:image/') ? raw : `data:image/svg+xml;utf8,${encodeURIComponent(raw)}`;
      img.width = 180; img.height = 180; img.alt = 'TOTP QR';
      qrWrap.innerHTML = ''; qrWrap.appendChild(img);
    }
    $('totp-enroll-box').hidden = false;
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
      method: 'POST', headers: { apikey: ANON_KEY, Authorization: `Bearer ${enrollSession.token}`, 'Content-Type': 'application/json' },
    });
    const ch = await chRes.json();
    if (!chRes.ok || !ch.id) throw new Error('ch_fail');
    const vfRes = await fetch(`${SUPA_URL}/auth/v1/factors/${enrollSession.factorId}/verify`, {
      method: 'POST', headers: { apikey: ANON_KEY, Authorization: `Bearer ${enrollSession.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ challenge_id: ch.id, code }),
    });
    const vf = await vfRes.json();
    if (!vfRes.ok) throw new Error('vf_fail');
    const qrWrap = $('totp-qr-wrap'); if (qrWrap) qrWrap.innerHTML = '';
    const nextSess = vf.session || { access_token: vf.access_token, user: vf.user || enrollSession.user };
    enrollSession = null;
    $('mfa-required').hidden = true;
    await loadProtectedWorkspace(nextSess);
  } catch (_) {
    if (errEl) errEl.textContent = uiLang === 'ar' ? 'رمز التحقق غير صحيح أو منتهي.' : 'Invalid or expired verification code.';
  }
});
