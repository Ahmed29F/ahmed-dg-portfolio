// V7 Typed Visual Page Builder — supports real fields for hero, faq Q&A, featuredIds, media, before/after, Undo/Redo & Trash Restore
import { BLOCK_TYPES, BLOCK_LABELS, sanitizeBlock } from '../lib/cms-schema.mjs';

export function createBuilderController(locale, containerId, trashId, onStatus) {
  let items = [];
  let trash = [];
  let past = [];
  let future = [];

  function snapshot() {
    past.push(structuredClone(items));
    if (past.length > 40) past.shift();
    future = [];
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
    onStatus?.(`Added ${type} (${locale.toUpperCase()}).`);
  }
  function undo() {
    if (!past.length) { onStatus?.('Nothing to undo.'); return; }
    future.push(structuredClone(items));
    items = past.pop();
    render();
    onStatus?.(`Undo applied (${locale.toUpperCase()}).`);
  }
  function redo() {
    if (!future.length) { onStatus?.('Nothing to redo.'); return; }
    past.push(structuredClone(items));
    items = future.pop();
    render();
    onStatus?.(`Redo applied (${locale.toUpperCase()}).`);
  }
  function restoreTrash(tIdx) {
    const [restored] = trash.splice(tIdx, 1);
    if (!restored) return;
    snapshot(); items.push(restored); render();
    onStatus?.(`Restored ${restored.type} from trash.`);
  }
  function populateTypeSelect(selectEl) {
    if (!selectEl) return;
    selectEl.innerHTML = '';
    for (const t of BLOCK_TYPES) {
      const opt = document.createElement('option');
      opt.value = t;
      opt.textContent = `${BLOCK_LABELS[t]?.[locale] || t} (${t})`;
      selectEl.appendChild(opt);
    }
  }

  function mkInput(val, placeholder, onChange) {
    const inp = document.createElement('input');
    inp.type = 'text'; inp.value = val || ''; inp.placeholder = placeholder;
    inp.style.marginBlockStart = '6px';
    inp.addEventListener('change', () => { snapshot(); onChange(inp.value); });
    return inp;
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
      if (!blk.visible) row.style.opacity = '0.6';

      const info = document.createElement('div');
      info.className = 'builder-item-info';
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = blk.type;
      info.appendChild(badge);
      info.appendChild(mkInput(blk.text, 'Heading / main text', (v) => { blk.text = v; }));

      // Type-specific real editable fields (fixes V6-BUG-01, 03, 04, 10)
      if (blk.type === 'hero' || blk.type === 'positioning' || blk.type === 'contact-closing') {
        info.appendChild(mkInput(blk.subtext, 'Subtext / supporting line', (v) => { blk.subtext = v; }));
      }
      if (blk.type === 'hero') {
        info.appendChild(mkInput(blk.primaryCta, 'Primary CTA label', (v) => { blk.primaryCta = v; }));
        info.appendChild(mkInput(blk.secondaryCta, 'Secondary CTA label', (v) => { blk.secondaryCta = v; }));
      }
      if (blk.type === 'featured-portfolio') {
        info.appendChild(mkInput((blk.featuredIds || []).join(','), 'featuredIds (comma-separated slugs/IDs)', (v) => {
          blk.featuredIds = v.split(',').map((s) => s.trim()).filter(Boolean);
        }));
      }
      if (blk.type === 'full-bleed-image' || blk.type === 'video' || blk.type === 'before-after') {
        info.appendChild(mkInput(blk.mediaUrl, 'Primary media URL', (v) => { blk.mediaUrl = v; }));
        if (blk.type === 'before-after' || blk.type === 'video') {
          info.appendChild(mkInput(blk.secondaryUrl, blk.type === 'video' ? 'Poster URL' : 'After image URL', (v) => { blk.secondaryUrl = v; }));
        }
      }
      if (blk.type === 'faq') {
        const qaWrap = document.createElement('div');
        qaWrap.style.cssText = 'margin-top:8px;padding:8px;border:1px solid #D7D7CF;border-radius:4px;background:#F8F7F4;';
        (blk.items || []).forEach((qa, qi) => {
          const line = document.createElement('div');
          line.style.cssText = 'display:grid;gap:4px;margin-bottom:6px;';
          line.appendChild(mkInput(qa.q, 'Question', (v) => { qa.q = v; }));
          line.appendChild(mkInput(qa.a, 'Answer', (v) => { qa.a = v; }));
          const delQ = document.createElement('button');
          delQ.type = 'button'; delQ.className = 'btn btn-sm'; delQ.textContent = 'حذف السؤال';
          delQ.addEventListener('click', () => { snapshot(); blk.items.splice(qi, 1); render(); });
          line.appendChild(delQ);
          qaWrap.appendChild(line);
        });
        const addQ = document.createElement('button');
        addQ.type = 'button'; addQ.className = 'btn btn-sm'; addQ.textContent = '+ إضافة سؤال FAQ';
        addQ.addEventListener('click', () => {
          snapshot();
          if (!Array.isArray(blk.items)) blk.items = [];
          blk.items.push({ q: '', a: '' });
          render();
        });
        qaWrap.appendChild(addQ);
        info.appendChild(qaWrap);
      }

      const ctrls = document.createElement('div');
      ctrls.style.cssText = 'display:flex;flex-wrap:wrap;gap:5px;align-items:center;';
      const mkBtn = (label, aria, onClick) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'btn btn-sm'; b.textContent = label;
        b.setAttribute('aria-label', aria); b.addEventListener('click', onClick);
        return b;
      };
      ctrls.append(
        mkBtn('↑', 'Move up', () => { if (idx === 0) return; snapshot(); [items[idx - 1], items[idx]] = [items[idx], items[idx - 1]]; render(); }),
        mkBtn('↓', 'Move down', () => { if (idx >= items.length - 1) return; snapshot(); [items[idx + 1], items[idx]] = [items[idx], items[idx + 1]]; render(); }),
        mkBtn(blk.visible ? 'إخفاء' : 'إظهار', 'Toggle visibility', () => { snapshot(); blk.visible = !blk.visible; render(); }),
        mkBtn('نسخ', 'Duplicate block', () => { snapshot(); items.splice(idx + 1, 0, { ...structuredClone(blk), id: `blk-${Date.now()}-${items.length}` }); render(); }),
        mkBtn('✕', 'Delete to trash', () => { snapshot(); const [removed] = items.splice(idx, 1); trash.push(removed); render(); })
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
        hdr.style.cssText = 'font-size:13px;color:var(--ink-quiet);margin-bottom:6px;';
        hdr.textContent = locale === 'ar' ? `سلة المحذوفات (${trash.length}):` : `Trash (${trash.length}):`;
        trashBox.appendChild(hdr);
        trash.forEach((tb, tIdx) => {
          const rBtn = document.createElement('button');
          rBtn.type = 'button'; rBtn.className = 'btn btn-sm'; rBtn.style.marginInlineEnd = '6px';
          rBtn.textContent = `↺ ${tb.type}`;
          rBtn.addEventListener('click', () => restoreTrash(tIdx));
          trashBox.appendChild(rBtn);
        });
      }
    }
  }

  return { setItems, getItems, add, undo, redo, populateTypeSelect, render };
}
