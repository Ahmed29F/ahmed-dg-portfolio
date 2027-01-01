// V8.5 Complete 23-Block Localized Visual Page Builder
// Fixes D01 (zero overflow), D07/D08 (100% AR/EN UI), D09 (image/video gallery controls), D10 (complete CTA controls).
import { BLOCK_TYPES, BLOCK_LABELS, sanitizeBlock } from '../lib/cms-schema.mjs';

export function createBuilderController(locale, containerId, trashId, onStatus) {
  let items = [];
  let trash = [];
  let past = [];
  let future = [];
  let uiLang = locale;
  let projectOptions = [];
  let pageOptions = [];

  const t = (ar, en) => (uiLang === 'ar' ? ar : en);

  function snapshot() {
    past.push(structuredClone(items));
    if (past.length > 40) past.shift();
    future = [];
  }
  function setUiLang(lang) { uiLang = lang === 'en' ? 'en' : 'ar'; render(); }
  function setContextData({ projects = [], pages = [] } = {}) {
    projectOptions = projects;
    pageOptions = pages;
    render();
  }
  function setItems(raw) {
    items = Array.isArray(raw) ? raw.map((b, i) => sanitizeBlock(b, i)).filter(Boolean) : [];
    trash = []; past = []; future = [];
    render();
  }
  function getItems() { return structuredClone(items); }
  function add(type, text, extra = {}) {
    snapshot();
    const blk = sanitizeBlock({ id: `blk-${Date.now()}-${items.length}`, type, text, visible: true, ...extra }, items.length);
    if (blk) items.push(blk);
    render();
    onStatus?.(t(`تمت إضافة قسم «${BLOCK_LABELS[type]?.ar || type}».`, `Added "${BLOCK_LABELS[type]?.en || type}" block.`));
  }
  function undo() {
    if (!past.length) { onStatus?.(t('لا توجد خطوة للتراجع عنها.', 'Nothing to undo.')); return; }
    future.push(structuredClone(items));
    items = past.pop();
    render();
    onStatus?.(t('تم التراجع بنجاح.', 'Undo applied.'));
  }
  function redo() {
    if (!future.length) { onStatus?.(t('لا توجد خطوة للإعادة.', 'Nothing to redo.')); return; }
    past.push(structuredClone(items));
    items = future.pop();
    render();
    onStatus?.(t('تمت الإعادة بنجاح.', 'Redo applied.'));
  }
  function restoreTrash(tIdx) {
    const [restored] = trash.splice(tIdx, 1);
    if (!restored) return;
    snapshot(); items.push(restored); render();
    onStatus?.(t('تمت استعادة القسم من السلة.', 'Block restored from trash.'));
  }
  function populateTypeSelect(selectEl) {
    if (!selectEl) return;
    const prev = selectEl.value;
    selectEl.innerHTML = '';
    for (const tp of BLOCK_TYPES) {
      const opt = document.createElement('option');
      opt.value = tp;
      opt.textContent = BLOCK_LABELS[tp]?.[uiLang] || tp;
      selectEl.appendChild(opt);
    }
    if (prev && BLOCK_TYPES.includes(prev)) selectEl.value = prev;
  }

  function mkInput(val, placeholder, onChange, type = 'text') {
    const inp = document.createElement('input');
    inp.type = type; inp.value = val || ''; inp.placeholder = placeholder;
    inp.style.cssText = 'margin-top:6px;width:100%;min-width:0;max-width:100%;';
    inp.addEventListener('change', () => { snapshot(); onChange(inp.value); });
    return inp;
  }
  function mkSelect(options, current, onChange) {
    const sel = document.createElement('select');
    sel.style.cssText = 'margin-top:6px;width:100%;min-width:0;max-width:100%;';
    options.forEach(([v, lbl]) => {
      const o = document.createElement('option'); o.value = v; o.textContent = lbl;
      if (String(v) === String(current)) o.selected = true;
      sel.appendChild(o);
    });
    sel.addEventListener('change', () => { snapshot(); onChange(sel.value); });
    return sel;
  }
  function mkBtn(label, aria, onClick, cls = 'btn btn-sm') {
    const b = document.createElement('button');
    b.type = 'button'; b.className = cls; b.textContent = label;
    b.setAttribute('aria-label', aria); b.addEventListener('click', onClick);
    return b;
  }
  function mkSubBox(title) {
    const wrap = document.createElement('div');
    wrap.style.cssText = 'margin-top:8px;padding:10px;border:1px solid rgba(16,27,32,0.14);border-radius:8px;background:#F4F2EC;min-width:0;';
    const h = document.createElement('div');
    h.style.cssText = 'font-size:12.5px;font-weight:700;color:#28695F;margin-bottom:6px;';
    h.textContent = title;
    wrap.appendChild(h);
    return wrap;
  }

  function renderStructuredList(info, blk, title, fields, newTemplate) {
    const box = mkSubBox(title);
    if (!Array.isArray(blk.items)) blk.items = [];
    blk.items.forEach((it, idx) => {
      const card = document.createElement('div');
      card.style.cssText = 'display:grid;gap:4px;padding:8px;margin-bottom:8px;border:1px solid rgba(16,27,32,0.12);border-radius:6px;background:#fff;min-width:0;';
      const itemObj = typeof it === 'string' ? { url: it, title: '' } : it;
      fields.forEach(([key, ph]) => {
        card.appendChild(mkInput(itemObj[key] || '', ph, (v) => {
          if (typeof blk.items[idx] === 'string') blk.items[idx] = { url: blk.items[idx] };
          blk.items[idx][key] = v;
        }));
      });
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;';
      row.append(
        mkBtn('↑', t('أعلى', 'Up'), () => { if (idx === 0) return; snapshot(); [blk.items[idx - 1], blk.items[idx]] = [blk.items[idx], blk.items[idx - 1]]; render(); }),
        mkBtn('↓', t('أسفل', 'Down'), () => { if (idx >= blk.items.length - 1) return; snapshot(); [blk.items[idx + 1], blk.items[idx]] = [blk.items[idx], blk.items[idx + 1]]; render(); }),
        mkBtn(t('حذف', 'Remove'), t('حذف العنصر', 'Remove item'), () => { snapshot(); blk.items.splice(idx, 1); render(); }),
      );
      card.appendChild(row);
      box.appendChild(card);
    });
    box.appendChild(mkBtn(t('+ إضافة عنصر', '+ Add item'), t('إضافة عنصر جديد', 'Add new item'), () => {
      snapshot();
      blk.items.push(structuredClone(newTemplate));
      render();
    }, 'btn btn-sm btn-accent'));
    info.appendChild(box);
  }

  function render() {
    const list = document.getElementById(containerId);
    const trashBox = document.getElementById(trashId);
    if (!list) return;
    list.innerHTML = '';

    items.forEach((blk, idx) => {
      const row = document.createElement('div');
      row.className = 'builder-item';
      row.draggable = true;
      row.dataset.idx = String(idx);
      row.dataset.blockId = blk.id;
      if (!blk.visible) row.style.opacity = '0.58';

      const info = document.createElement('div');
      info.className = 'builder-item-info';
      const head = document.createElement('div');
      head.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;align-items:center;';
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = BLOCK_LABELS[blk.type]?.[uiLang] || blk.type;
      head.appendChild(badge);
      info.appendChild(head);

      info.appendChild(mkInput(blk.text, t('العنوان أو النص الرئيسي', 'Heading or main text'), (v) => { blk.text = v; }));

      // Universal alignment & spacing controls inside compact row
      const opts = document.createElement('div');
      opts.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:6px;margin-top:4px;';
      opts.append(
        mkSelect([['start', t('محاذاة للبداية', 'Start')], ['center', t('توسيط', 'Center')], ['end', t('محاذاة للنهاية', 'End')]], blk.align || 'start', (v) => { blk.align = v; }),
        mkSelect([['compact', t('مسافة ضيقة', 'Compact')], ['normal', t('مسافة متزنة', 'Normal')], ['spacious', t('مسافة واسعة', 'Spacious')]], blk.spacing || 'normal', (v) => { blk.spacing = v; }),
        mkSelect([['off', t('حركة مغلقة', 'No motion')], ['subtle', t('هادئة', 'Subtle')], ['editorial', t('تحريرية', 'Editorial')], ['cinematic', t('سينمائية', 'Cinematic')]], blk.motionMode || 'subtle', (v) => { blk.motionMode = v; }),
      );
      info.appendChild(opts);

      // Type-specific full editing controls (ALL 23 blocks covered!)
      if (['hero', 'positioning', 'capabilities', 'solutions', 'why-ahmed', 'trust-proof', 'about', 'contact-closing', 'heading', 'paragraph'].includes(blk.type)) {
        info.appendChild(mkInput(blk.subtext, t('وصف أو نص داعم (اختياري)', 'Supporting text (optional)'), (v) => { blk.subtext = v; }));
      }
      if (blk.type === 'hero') {
        info.appendChild(mkInput(blk.primaryCta, t('نص الزر الأساسي', 'Primary button label'), (v) => { blk.primaryCta = v; }));
        info.appendChild(mkInput(blk.secondaryCta, t('نص الزر الثانوي', 'Secondary button label'), (v) => { blk.secondaryCta = v; }));
        info.appendChild(mkInput(blk.mediaUrl, t('صورة بديلة مخصصة (اختياري)', 'Custom poster URL (optional)'), (v) => { blk.mediaUrl = v; }));
      }
      // D10 Fix: complete CTA controls!
      if (blk.type === 'cta') {
        const box = mkSubBox(t('إعدادات زر الدعوة', 'Button destination settings'));
        box.appendChild(mkInput(blk.subtext, t('سطر توضيحي فوق الزر', 'Helper copy above button'), (v) => { blk.subtext = v; }));
        box.appendChild(mkSelect([
          ['whatsapp', t('واتساب برسالة جاهزة', 'WhatsApp prefilled chat')],
          ['internal', t('صفحة داخل الموقع', 'Internal page')],
          ['external', t('رابط خارجي', 'External URL')],
        ], blk.href?.startsWith('https://wa.me') ? 'whatsapp' : (blk.href?.startsWith('/') ? 'internal' : 'external'), (mode) => {
          if (mode === 'whatsapp') blk.href = 'https://wa.me/966507432678?text=' + encodeURIComponent(blk.subtext || blk.text || '');
          else if (mode === 'internal' && pageOptions[0]) blk.href = pageOptions[0][0];
          render();
        }));
        box.appendChild(mkInput(blk.href, t('الرابط أو رسالة واتساب', 'Target URL or WhatsApp link'), (v) => { blk.href = v; }));
        if (pageOptions.length > 0) {
          box.appendChild(mkSelect([['', t('— اختر صفحة داخلية —', '— Pick internal page —')], ...pageOptions], '', (v) => { if (v) { blk.href = v; render(); } }));
        }
        info.appendChild(box);
      }
      if (['full-bleed-image', 'video', 'before-after'].includes(blk.type)) {
        info.appendChild(mkInput(blk.mediaUrl, blk.type === 'before-after' ? t('رابط صورة قبل', 'Before image URL') : t('رابط الملف الأساسي', 'Primary media URL'), (v) => { blk.mediaUrl = v; }));
        if (blk.type === 'before-after' || blk.type === 'video') {
          info.appendChild(mkInput(blk.secondaryUrl, blk.type === 'video' ? t('رابط صورة الغلاف (Poster)', 'Poster image URL') : t('رابط صورة بعد', 'After image URL'), (v) => { blk.secondaryUrl = v; }));
        }
      }
      // D09 Fix: complete Image Gallery & Video Gallery management!
      if (blk.type === 'image-gallery') {
        renderStructuredList(info, blk, t('صور المعرض', 'Gallery images'), [
          ['url', t('رابط الصورة', 'Image URL')],
          ['alt', t('نص بديل وصفي', 'Alt text')],
          ['caption', t('تعليق اختياري', 'Caption (optional)')],
        ], { url: '', alt: '', caption: '' });
      }
      if (blk.type === 'video-gallery') {
        renderStructuredList(info, blk, t('مقاطع الفيديو', 'Gallery videos'), [
          ['url', t('رابط الفيديو (MP4/WebM)', 'Video URL (MP4/WebM)')],
          ['poster', t('صورة الغلاف (Poster)', 'Poster image URL')],
          ['title', t('عنوان المقطع', 'Video title')],
        ], { url: '', poster: '', title: '' });
      }
      if (blk.type === 'faq') {
        renderStructuredList(info, blk, t('الأسئلة والأجوبة', 'Questions & answers'), [
          ['q', t('السؤال', 'Question')],
          ['a', t('الإجابة', 'Answer')],
        ], { q: '', a: '' });
      }
      if (blk.type === 'timeline') {
        renderStructuredList(info, blk, t('مراحل العمل', 'Process stages'), [
          ['n', t('الرقم (01)', 'Step # (01)')],
          ['title', t('عنوان المرحلة', 'Stage title')],
          ['body', t('وصف مختصر', 'Short description')],
        ], { n: String((blk.items?.length || 0) + 1).padStart(2, '0'), title: '', body: '' });
      }
      if (blk.type === 'offers') {
        renderStructuredList(info, blk, t('العروض والباقات', 'Offers & packages'), [
          ['title', t('اسم العرض', 'Offer title')],
          ['price', t('السعر المعروض (مثال: 150 ريال)', 'Display price (e.g. 150 SAR)')],
          ['desc', t('تفاصيل العرض', 'Details')],
          ['cta', t('نص الزر', 'Button text')],
        ], { title: '', price: '', desc: '', cta: t('اطلب العرض', 'Request offer') });
      }
      if (blk.type === 'testimonials') {
        renderStructuredList(info, blk, t('آراء العملاء الموثّقة', 'Verified testimonials'), [
          ['quote', t('نص الرأي الموثّق', 'Verified quote')],
          ['author', t('الاسم أو الجهة', 'Author / brand')],
        ], { quote: '', author: '' });
      }
      if (blk.type === 'layout-group') {
        renderStructuredList(info, blk, t('عناصر المجموعة', 'Group cards'), [
          ['title', t('العنوان', 'Title')],
          ['body', t('المحتوى', 'Content')],
        ], { title: '', body: '' });
      }
      if (blk.type === 'featured-portfolio') {
        const box = mkSubBox(t('اختر المشاريع المختارة', 'Choose featured projects'));
        if (projectOptions.length > 0) {
          const grid = document.createElement('div');
          grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:6px;';
          const curSet = new Set(blk.featuredIds || []);
          projectOptions.forEach(([id, label]) => {
            const lbl = document.createElement('label');
            lbl.className = 'inline-check';
            lbl.style.fontWeight = '500';
            const cb = document.createElement('input');
            cb.type = 'checkbox'; cb.checked = curSet.has(id);
            cb.addEventListener('change', () => {
              snapshot();
              const next = new Set(blk.featuredIds || []);
              if (cb.checked) next.add(id); else next.delete(id);
              blk.featuredIds = Array.from(next);
            });
            const sp = document.createElement('span'); sp.textContent = label;
            lbl.append(cb, sp); grid.appendChild(lbl);
          });
          box.appendChild(grid);
        } else {
          box.appendChild(mkInput((blk.featuredIds || []).join(', '), t('معرّفات المشاريع', 'Project IDs'), (v) => {
            blk.featuredIds = v.split(',').map((s) => s.trim()).filter(Boolean);
          }));
        }
        info.appendChild(box);
      }

      const ctrls = document.createElement('div');
      ctrls.style.cssText = 'display:flex;flex-wrap:wrap;gap:5px;align-items:center;';
      ctrls.append(
        mkBtn('↑', t('نقل لأعلى', 'Move up'), () => { if (idx === 0) return; snapshot(); [items[idx - 1], items[idx]] = [items[idx], items[idx - 1]]; render(); }),
        mkBtn('↓', t('نقل لأسفل', 'Move down'), () => { if (idx >= items.length - 1) return; snapshot(); [items[idx + 1], items[idx]] = [items[idx], items[idx + 1]]; render(); }),
        mkBtn(blk.visible ? t('إخفاء', 'Hide') : t('إظهار', 'Show'), t('تبديل الظهور', 'Toggle visibility'), () => { snapshot(); blk.visible = !blk.visible; render(); }),
        mkBtn(t('نسخ', 'Duplicate'), t('نسخ القسم', 'Duplicate block'), () => { snapshot(); items.splice(idx + 1, 0, { ...structuredClone(blk), id: `blk-${Date.now()}-${items.length}` }); render(); }),
        mkBtn('✕', t('نقل للسلة', 'Move to trash'), () => { snapshot(); const [removed] = items.splice(idx, 1); trash.push(removed); render(); })
      );

      row.addEventListener('dragstart', (e) => { row.classList.add('dragging'); e.dataTransfer.setData('text/plain', String(idx)); });
      row.addEventListener('dragend', () => row.classList.remove('dragging'));
      row.addEventListener('dragover', (e) => e.preventDefault());
      row.addEventListener('drop', (e) => {
        e.preventDefault();
        const from = Number(e.dataTransfer.getData('text/plain'));
        if (!Number.isInteger(from) || from === idx) return;
        snapshot(); const [moved] = items.splice(from, 1); items.splice(idx, 0, moved); render();
      });

      row.append(info, ctrls);
      list.appendChild(row);
    });

    if (trashBox) {
      trashBox.innerHTML = '';
      if (trash.length > 0) {
        const hdr = document.createElement('p');
        hdr.style.cssText = 'font-size:13px;color:#3F5053;margin-bottom:6px;';
        hdr.textContent = t(`الأقسام المحذوفة (${trash.length}) — اضغط للاستعادة:`, `Trash (${trash.length}) — click to restore:`);
        trashBox.appendChild(hdr);
        trash.forEach((tb, tIdx) => {
          const rBtn = mkBtn(`↺ ${BLOCK_LABELS[tb.type]?.[uiLang] || tb.type}`, t('استعادة', 'Restore'), () => restoreTrash(tIdx));
          rBtn.style.marginInlineEnd = '6px';
          trashBox.appendChild(rBtn);
        });
      }
    }
  }

  return { setItems, getItems, add, undo, redo, setUiLang, setContextData, populateTypeSelect, render };
}
