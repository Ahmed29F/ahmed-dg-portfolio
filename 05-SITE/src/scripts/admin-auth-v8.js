// AHMED DG V8.1 — Exact Auth UI + Animation + Real Security Hygiene (Login + OTP v4)
// Matches refs/AHMED_DG_Login_OTP_v4.html timings & keyframes with zero demo bypasses.

export function normalizeDigits(str) {
  return String(str || '')
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06F0))
    .replace(/[^0-9]/g, '');
}

export function playCheckingState(btn, labelAr = 'جاري التحقق', labelEn = 'Verifying', lang = 'ar') {
  if (!btn) return;
  btn.disabled = true;
  btn.classList.add('checking');
  btn.innerHTML = `<b aria-hidden="true"><em></em><em></em><em></em><em></em></b><strong>${lang === 'ar' ? labelAr : labelEn}</strong>`;
}

export function resetCheckingState(btn, lang = 'ar') {
  if (!btn) return;
  btn.disabled = false;
  btn.classList.remove('checking');
  btn.textContent = lang === 'ar' ? 'متابعة' : 'Continue';
}

export function playOtpErrorShake(boxEl, reduced = false) {
  if (!boxEl || reduced) return;
  boxEl.animate(
    [{ transform: 'translateX(-7px)' }, { transform: 'translateX(7px)' }, { transform: 'translateX(0)' }],
    { duration: 140, iterations: 2 }
  );
}

// Exact success() keyframes from AHMED_DG_Login_OTP_v4.html (offset 0.54 & 0.77, 485ms merge to center)
export function playOtpSuccessSequence({ cardEl, boxEl, copyEl, cells, reduced = false, lang = 'ar', onComplete }) {
  if (!cardEl || !boxEl || !copyEl || !cells.length) { onComplete?.(); return; }
  const n = cells.length;
  const boxRect = boxEl.getBoundingClientRect();
  const center = boxRect.left + boxRect.width / 2;

  cells.forEach((c, i) => {
    const r = c.getBoundingClientRect();
    const dx = center - (r.left + r.width / 2);
    c.textContent = '';
    c.style.background = '#e9505e';
    c.animate(
      [
        { transform: 'translateX(0) rotate(0)', opacity: 1 },
        { transform: `translateX(${dx * 0.94}px) rotate(${i * 5 + 8}deg)`, background: '#e9505e', offset: 0.54 },
        { transform: `translateX(${dx}px) rotate(${12 - i * 7}deg)`, background: '#42db83', offset: 0.77 },
        { transform: `translateX(${dx}px) rotate(0) scale(1.08)`, background: '#42db83', opacity: 1 },
      ],
      { duration: reduced ? 1 : 485, fill: 'forwards', easing: 'ease-in-out' }
    );
  });

  const t = (ms) => (reduced ? 1 : ms);
  setTimeout(() => { boxEl.classList.remove('scanning'); }, t(280));
  setTimeout(() => {
    cardEl.classList.add('success');
    cells.forEach((c) => { c.style.visibility = 'hidden'; });
  }, t(470));
  setTimeout(() => { copyEl.style.opacity = '0'; }, t(665));
  setTimeout(() => {
    copyEl.innerHTML = lang === 'ar'
      ? '<h1>تم التحقق بنجاح</h1><p>تم تأكيد هويّتك.</p>'
      : '<h1>Verified</h1><p>Your identity is confirmed.</p>';
    copyEl.style.opacity = '1';
  }, t(885));
  setTimeout(() => { onComplete?.(); }, t(1280));
}

export function clearSensitiveFormInputs() {
  const email = document.getElementById('login-email');
  const pw = document.getElementById('login-password');
  const otp = document.getElementById('otp-hidden-input');
  if (email) { email.value = ''; email.closest('.v8-field')?.classList.remove('filled', 'active'); }
  if (pw) { pw.value = ''; pw.type = 'password'; pw.closest('.v8-field')?.classList.remove('filled', 'active'); }
  if (otp) otp.value = '';
}
