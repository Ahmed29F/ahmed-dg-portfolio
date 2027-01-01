// Modular 21-Block Visual Page Builder with Undo/Redo, Duplicate, Hide/Show & Trash Restore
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
    trash = [];
    past = [];
    future = [];
    render();
  }

  function getItems() {
    return structuredClone(items);
  }

  function add(type, text) {
    snapshot();
    const blk = sanitizeBlock({ id: `blk-${Date.now()}-${items.length}`, type, text, visible: true }, items.length);
    if (blk) items.push(blk);
    render();
    onStatus?.(`Added ${type} block (${locale.toUpperCase()}).`);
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
    snapshot();
    items.push(restored);
    render();
    onStatus?.(`Restored block "${restored.type}" from trash.`);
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
      if (!blk.visible) row.style.opacity = '0.62';

      const info = document.createElement('div');
      info.className = 'builder-item-info';
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = blk.type;
      const txt = document.createElement('input');
      txt.type = 'text';
      txt.value = blk.text || '';
      txt.style.marginBlockStart = '6px';
      txt.setAttribute('aria-label', `${blk.type} text`);
      txt.addEventListener('change', () => {
        snapshot();
        blk.text = txt.value;
      });
      const meta = document.createElement('div');
      meta.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;';
      const motionSel = document.createElement('select');
      motionSel.style.cssText = 'width:auto;min-height:34px;font-size:13px;padding:2px 6px;';
      for (const m of ['off', 'subtle', 'editorial', 'cinematic']) {
        const o = document.createElement('option');
        o.value = m;
        o.textContent = `motion:${m}`;
        if (blk.motionMode === m) o.selected = true;
        motionSel.appendChild(o);
      }
      motionSel.addEventListener('change', () => { snapshot(); blk.motionMode = motionSel.value; });
      const spaceSel = document.createElement('select');
      spaceSel.style.cssText = 'width:auto;min-height:34px;font-size:13px;padding:2px 6px;';
      for (const sp of ['compact', 'normal', 'spacious']) {
        const o = document.createElement('option');
        o.value = sp;
        o.textContent = `space:${sp}`;
        if (blk.spacing === sp) o.selected = true;
        spaceSel.appendChild(o);
      }
      spaceSel.addEventListener('change', () => { snapshot(); blk.spacing = spaceSel.value; });
      meta.append(motionSel, spaceSel);
      info.append(badge, txt, meta);

      const ctrls = document.createElement('div');
      ctrls.style.cssText = 'display:flex;flex-wrap:wrap;gap:5px;align-items:center;';
      const mkBtn = (label, aria, onClick) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'btn btn-sm';
        b.textContent = label;
        b.setAttribute('aria-label', aria);
        b.addEventListener('click', onClick);
        return b;
      };
      ctrls.append(
        mkBtn('↑', 'Move up', () => {
          if (idx === 0) return;
          snapshot();
          [items[idx - 1], items[idx]] = [items[idx], items[idx - 1]];
          render();
        }),
        mkBtn('↓', 'Move down', () => {
          if (idx >= items.length - 1) return;
          snapshot();
          [items[idx + 1], items[idx]] = [items[idx], items[idx + 1]];
          render();
        }),
        mkBtn(blk.visible ? 'إخفاء' : 'إظهار', 'Toggle visibility', () => {
          snapshot();
          blk.visible = !blk.visible;
          render();
        }),
        mkBtn('نسخ', 'Duplicate block', () => {
          snapshot();
          const copy = { ...structuredClone(blk), id: `blk-${Date.now()}-${items.length}` };
          items.splice(idx + 1, 0, copy);
          render();
        }),
        mkBtn('✕', 'Delete to trash', () => {
          snapshot();
          const [removed] = items.splice(idx, 1);
          trash.push(removed);
          render();
        })
      );

      row.addEventListener('dragstart', (e) => {
        row.classList.add('dragging');
        e.dataTransfer.setData('text/plain', String(idx));
      });
      row.addEventListener('dragend', () => row.classList.remove('dragging'));
      row.addEventListener('dragover', (e) => e.preventDefault());
      row.addEventListener('drop', (e) => {
        e.preventDefault();
        const from = Number(e.dataTransfer.getData('text/plain'));
        if (!Number.isInteger(from) || from === idx) return;
        snapshot();
        const [moved] = items.splice(from, 1);
        items.splice(idx, 0, moved);
        render();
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
          rBtn.type = 'button';
          rBtn.className = 'btn btn-sm';
          rBtn.style.marginInlineEnd = '6px';
          rBtn.textContent = `↺ ${tb.type}`;
          rBtn.addEventListener('click', () => restoreTrash(tIdx));
          trashBox.appendChild(rBtn);
        });
      }
    }
  }

  return { setItems, getItems, add, undo, redo, populateTypeSelect, render };
}
