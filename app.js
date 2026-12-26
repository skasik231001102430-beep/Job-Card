/* =========================================================
   Aurum Jewels — Job Card Generator Engine
   Created by Asik
   Copyright (c) 2026 Asik. All rights reserved.
   Unauthorized copying, redistribution, or commercial use
   without permission is prohibited.
   ========================================================= */

(() => {
  'use strict';

  const DEFAULT_LOGO_URI = 'data:image/jpeg;base64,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';
  const STORAGE_KEY = 'aurum_jobcard_v3_clean';
  const MAX_PHOTO_PX = 1400;
  const PHOTO_QUALITY = 0.84;
  const INITIAL_BLANK_ROWS = 15;
  const COLS = 8; // 0:OrderNo, 1:Date, 2:Customer, 3:Purity, 4:Item, 5:Spec, 6:Qty, 7:Remarks

  const DEPARTMENTS = [
    'Melting',
    'Ball Making',
    'Ball Cutting',
    'Assembly',
    'Polish',
    'QC'
  ];

  const state = {
    activeTab: 'sheet',
    mode: 'FC',              // 'FC' (Dokiya WhatsApp) | 'BC' (BC WhatsApp)
    rows: [],
    extras: {},              // keyed by Order No. -> { photos: string[], extraNote: string }
    activeCell: { r: 0, c: 0 },
    activeOrderKey: null,
    activePhotoIdx: 0
  };

  let pdfCancelFlag = false;
  let editingCell = null;
  let storageQuotaWarned = false;

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function norm(s) {
    return String(s ?? '').trim().replace(/\s+/g, ' ');
  }

  function makeBlankRow() {
    return ['', '', '', '', '', '', '', ''];
  }

  function ensureBlankRows(minRows = INITIAL_BLANK_ROWS) {
    while (state.rows.length < minRows) state.rows.push(makeBlankRow());
  }

  function showToast(msg, type = 'info') {
    const wrap = $('#toastWrap');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s';
      setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  function getTodayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function normalizeExtra(obj) {
    if (!obj || typeof obj !== 'object') return { photos: [], extraNote: '' };
    const photos = Array.isArray(obj.photos)
      ? obj.photos.filter(p => typeof p === 'string' && p.length > 0)
      : (typeof obj.photo === 'string' && obj.photo.length > 0 ? [obj.photo] : []);
    return {
      photos,
      extraNote: typeof obj.extraNote === 'string' ? obj.extraNote : ''
    };
  }

  function getExtra(key) {
    if (!state.extras[key]) {
      state.extras[key] = { photos: [], extraNote: '' };
    } else if (!Array.isArray(state.extras[key].photos)) {
      state.extras[key] = normalizeExtra(state.extras[key]);
    }
    return state.extras[key];
  }

  // ========== LOCAL STORAGE (WITH GRACEFUL MULTI-PHOTO FALLBACK) ==========
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        mode: state.mode,
        rows: state.rows,
        extras: state.extras
      }));
    } catch (_) {
      try {
        const lightExtras = {};
        for (const [k, v] of Object.entries(state.extras)) {
          lightExtras[k] = { photos: [], extraNote: v.extraNote || '' };
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          mode: state.mode,
          rows: state.rows,
          extras: lightExtras
        }));
        if (!storageQuotaWarned) {
          storageQuotaWarned = true;
          showToast('Browser storage is full — all photos remain ready in memory until you download the PDF.', 'info');
        }
      } catch (__) {}
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const p = JSON.parse(raw);
      state.mode = p.mode === 'BC' ? 'BC' : 'FC';
      state.rows = Array.isArray(p.rows) ? p.rows.map(r => {
        const out = makeBlankRow();
        for (let i = 0; i < COLS; i++) out[i] = r && r[i] !== undefined ? String(r[i]) : '';
        return out;
      }) : [];
      state.extras = {};
      if (p.extras && typeof p.extras === 'object') {
        for (const [k, v] of Object.entries(p.extras)) {
          state.extras[k] = normalizeExtra(v);
        }
      }
      ensureBlankRows();
      return true;
    } catch (_) {
      return false;
    }
  }

  // ========== CLIPBOARD PARSERS (HTML rowspan/colspan + TSV/CSV) ==========
  function parseHtmlTable(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const table = doc.querySelector('table');
    if (!table) return null;
    const trList = Array.from(table.querySelectorAll('tr'));
    if (!trList.length) return null;

    const grid = [];
    const occupied = {};
    let maxCol = 0;

    trList.forEach((tr, r) => {
      if (!grid[r]) grid[r] = [];
      let c = 0;
      const cells = Array.from(tr.children).filter(el => el.tagName === 'TD' || el.tagName === 'TH');
      cells.forEach(cell => {
        while (occupied[`${r},${c}`]) c++;
        const rawText = (cell.innerText !== undefined ? cell.innerText : cell.textContent) || '';
        const text = rawText.replace(/\u00a0/g, ' ').replace(/\r?\n+/g, ' ').trim();
        const rowspan = Math.max(1, parseInt(cell.getAttribute('rowspan') || '1', 10) || 1);
        const colspan = Math.max(1, parseInt(cell.getAttribute('colspan') || '1', 10) || 1);

        for (let dr = 0; dr < rowspan; dr++) {
          for (let dc = 0; dc < colspan; dc++) {
            const rr = r + dr;
            const cc = c + dc;
            if (!grid[rr]) grid[rr] = [];
            occupied[`${rr},${cc}`] = true;
            // Expand vertically merged cells across spanned rows
            grid[rr][cc] = (dc === 0) ? text : '';
            if (cc + 1 > maxCol) maxCol = cc + 1;
          }
        }
        c += colspan;
      });
    });

    let lastNonEmpty = grid.length - 1;
    while (lastNonEmpty >= 0 && !(grid[lastNonEmpty] || []).some(v => String(v || '').trim() !== '')) {
      lastNonEmpty--;
    }
    const cleanRows = [];
    for (let r = 0; r <= lastNonEmpty; r++) {
      const out = [];
      for (let i = 0; i < maxCol; i++) out.push(grid[r] && grid[r][i] !== undefined ? String(grid[r][i]) : '');
      cleanRows.push(out);
    }
    return cleanRows.length ? cleanRows : null;
  }

  function parseDelimited(text, delimiter) {
    const rows = [];
    let row = [];
    let cell = '';
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const next = text[i + 1];
      if (inQuotes) {
        if (ch === '"' && next === '"') { cell += '"'; i++; }
        else if (ch === '"') inQuotes = false;
        else cell += ch;
      } else {
        if (ch === '"' && cell === '') inQuotes = true;
        else if (ch === delimiter) { row.push(cell.trim()); cell = ''; }
        else if (ch === '\r' && next === '\n') { row.push(cell.trim()); rows.push(row); row = []; cell = ''; i++; }
        else if (ch === '\n' || ch === '\r') { row.push(cell.trim()); rows.push(row); row = []; cell = ''; }
        else cell += ch;
      }
    }
    row.push(cell.trim());
    if (row.some(v => v !== '') || !rows.length) rows.push(row);

    while (rows.length && rows[rows.length - 1].every(v => v === '')) rows.pop();
    const maxCol = rows.reduce((m, r) => Math.max(m, r.length), 0);
    return rows.map(r => {
      const out = r.slice();
      while (out.length < maxCol) out.push('');
      return out;
    });
  }

  function parseClipboard(clipboardData) {
    const html = clipboardData ? clipboardData.getData('text/html') : '';
    const plain = clipboardData ? clipboardData.getData('text/plain') : '';
    if (html && html.includes('<table')) {
      const t = parseHtmlTable(html);
      if (t && t.length) return t;
    }
    if (plain && plain.trim()) {
      return parseDelimited(plain, plain.includes('\t') ? '\t' : ',');
    }
    return null;
  }

  // ========== SMART EXTRACTOR INTO 8 PERMANENT COLUMNS ==========
  function isDateVal(v) {
    return /^\d{1,2}[./-]\d{1,2}[./-]\d{2,4}$/.test(norm(v));
  }

  function isPurityVal(v) {
    const s = norm(v);
    if (!s) return false;
    return /^(99\.?9|92(\.0{1,2})?|91\.6(0)?|84(\.0{1,2})?|83\.5(0)?|80(\.0{1,2})?|75(\.[05]0?)?|70(\.0{1,2})?|65(\.0{1,2})?|58\.5(0)?|24|22|18|14|\d{2}(\.\d{1,2})?)\s*(%|KT|K)?$/i.test(s);
  }

  function isOrderNoVal(v) {
    const s = norm(v);
    return /^[A-Z]{1,6}[-/]?\d{4,}[A-Z0-9-]*$/i.test(s);
  }

  function isKnownProjectVal(v) {
    const u = norm(v).toUpperCase();
    return ['DOKIYA', 'MACHINE CHAIN', 'CHAIN', 'CASTING', 'BOX CHAIN', 'ANCHOR', 'ANCHOR CHAIN'].includes(u);
  }

  function stripLeadingFactoryCol(rows) {
    const nonEmpty = rows.filter(r => r.some(v => norm(v) !== ''));
    if (!nonEmpty.length) return rows;
    const sample = nonEmpty.slice(0, Math.min(nonEmpty.length, 15));
    const col0EmptyOrFactory = sample.every(r => {
      const v = norm(r[0]).toUpperCase();
      return v === '' || v === 'FACTORY USE';
    });
    const col1OrderHits = sample.filter(r => isOrderNoVal(r[1]) || /^order\s*(no|num|#|id)/i.test(norm(r[1]))).length;
    const col2DateHits = sample.filter(r => isDateVal(r[2]) || /(order\s*)?date/i.test(norm(r[2]))).length;
    if (col0EmptyOrFactory && (col1OrderHits > 0 || col2DateHits > 0)) {
      return rows.map(r => r.slice(1));
    }
    return rows;
  }

  function detectMode(rawRows) {
    const slice = rawRows.slice(0, Math.min(rawRows.length, 10));
    const blob = slice.map(r => r.join(' ')).join(' ').toUpperCase();
    if (/\bB\.?\s*C\.?\s*(WHATSAPP|ORDER)\b/.test(blob) || /\bBCW\d+/i.test(blob) || blob.includes('SPECIFICATION 1')) {
      return 'BC';
    }
    if (/DOKIYA\s+WHATSAPP/.test(blob) || /\bWP\d{4,}/i.test(blob)) {
      return 'FC';
    }
    return null;
  }

  function scoreHeaderRow(row) {
    const keys = ['order no', 'order date', 'customer', 'purity', 'item name', 'specification', 'spec', 'qty', 'quantity', 'remarks', 'weight', 'status', 'project'];
    let score = 0;
    row.forEach(c => {
      const l = String(c || '').toLowerCase().trim();
      if (l && keys.some(k => l.includes(k))) score++;
    });
    return score;
  }

  function isTotalOrEmptyRow(row, orderIdx) {
    const nonEmpty = row.filter(v => norm(v) !== '');
    if (!nonEmpty.length) return true;
    const hasTotal = row.some(v => /^(grand\s+)?total$/i.test(norm(v)));
    const ordVal = orderIdx >= 0 ? norm(row[orderIdx]) : norm(row[0]);
    if (hasTotal && (!ordVal || /^(grand\s+)?total$/i.test(ordVal))) return true;
    return false;
  }

  function mapHeaderIndices(headerRow) {
    const idx = { orderNo: -1, date: -1, customer: -1, purity: -1, item: -1, spec: -1, spec2: -1, qty: -1, remarks: -1 };
    headerRow.forEach((raw, i) => {
      const l = String(raw || '').toLowerCase().trim().replace(/[.]/g, '');
      if (!l) return;
      if (idx.orderNo < 0 && /order\s*(no|num|#|id)/.test(l)) idx.orderNo = i;
      else if (idx.date < 0 && /(order\s*)?date/.test(l)) idx.date = i;
      else if (idx.customer < 0 && /customer|party/.test(l)) idx.customer = i;
      else if (idx.purity < 0 && /purity|touch|karat|kt/.test(l)) idx.purity = i;
      else if (idx.item < 0 && /item|design|product/.test(l)) idx.item = i;
      else if (idx.spec2 < 0 && /spec(ification)?\s*2/.test(l)) idx.spec2 = i;
      else if (idx.spec < 0 && (/spec(ification)?\s*1?/.test(l) || l === 'size')) idx.spec = i;
      else if (idx.qty < 0 && (/^(qty|quantity|pcs|pieces?)$/.test(l) || l.includes('qty'))) idx.qty = i;
      else if (idx.remarks < 0 && /remark|comment|note/.test(l)) idx.remarks = i;
    });
    return idx;
  }

  function detectRawLayout(dataRows, detectedMode) {
    const sample = dataRows.slice(0, Math.min(dataRows.length, 20));
    const n = sample.length;
    if (!n) return { kind: 'clean8' };

    const maxCols = dataRows.reduce((m, r) => Math.max(m, r.length), 0);
    const col1Dates = sample.filter(r => isDateVal(r[1])).length;
    const col2KnownProj = sample.filter(r => isKnownProjectVal(r[2])).length;
    const col1KnownProj = sample.filter(r => isKnownProjectVal(r[1])).length;
    const col3Purity = sample.filter(r => isPurityVal(r[3])).length;
    const col4Purity = sample.filter(r => isPurityVal(r[4])).length;
    const col2Purity = sample.filter(r => isPurityVal(r[2])).length;
    const col3NotPurity = sample.filter(r => norm(r[3]) !== '' && !isPurityVal(r[3])).length;

    // Edge case: Order Date omitted (Order No. | Project | Customer | Purity | Item | Spec | Qty | ...)
    if (col1Dates === 0 && col1KnownProj >= Math.ceil(n * 0.6) && col3Purity >= col2Purity && col3Purity > 0) {
      return { kind: 'projNoDate' };
    }

    // Main case: Project column sitting at index 2 (works for ANY column count: 8, 9, 10, 11, 12!)
    const hasProjectAt2 =
      (col2KnownProj >= 1 && col3NotPurity >= 1 && col4Purity >= col3Purity) ||
      (col2KnownProj === n && col1Dates >= 1 && col3Purity === 0) ||
      (maxCols >= 6 && col1Dates >= Math.ceil(n * 0.5) && col4Purity > col3Purity && col3NotPurity >= Math.ceil(n * 0.5));

    if (hasProjectAt2) {
      const bcOrderHits = sample.filter(r => /^BCW/i.test(norm(r[0]))).length;
      const fcOrderHits = sample.filter(r => /^WP/i.test(norm(r[0]))).length;

      // Distinguish BC (Spec1, Spec2, blank Qty, numeric Weight, Remarks) vs FC (Spec, Qty, Gross Weight, Remarks)
      const col8Blank = sample.filter(r => norm(r[8]) === '').length;
      const col7Numeric = sample.filter(r => /^\d+(\.\d+)?$/.test(norm(r[7]))).length;
      const col9WeightLike = sample.filter(r => /^\d+(\.\d+)?(\s*G(M|MS)?)?$/i.test(norm(r[9]))).length;
      const col8WeightWithGm = sample.filter(r => /G(M|MS)\b/i.test(norm(r[8]))).length;

      const looksLikeBC =
        bcOrderHits > 0 ||
        detectedMode === 'BC' ||
        (fcOrderHits === 0 && maxCols >= 10 && col8Blank >= Math.ceil(n * 0.6) && col7Numeric >= Math.ceil(n * 0.6) && col9WeightLike >= Math.ceil(n * 0.6) && col8WeightWithGm === 0);

      if (looksLikeBC) return { kind: 'rawBC' };
      return { kind: 'rawFC' };
    }

    return { kind: 'clean8' };
  }

  function applyPastedTable(rawRows, fromModal = false) {
    if (!rawRows || !rawRows.length) {
      showToast('No valid rows found to paste.', 'err');
      return;
    }

    // Strip optional leading FACTORY USE / empty column A when pasting from FC Google Sheet
    const rows = stripLeadingFactoryCol(rawRows);
    const maxCols = rows.reduce((m, r) => Math.max(m, r.length), 0);

    // 1. Single-column paste into active column (unless from modal)
    if (!fromModal && maxCols === 1) {
      const startR = state.activeCell.r;
      const targetC = state.activeCell.c;
      let written = 0;
      rows.forEach(r => {
        const val = norm(r[0]);
        if (written === 0 && scoreHeaderRow(r) > 0) return;
        const rr = startR + written;
        while (state.rows.length <= rr) state.rows.push(makeBlankRow());
        state.rows[rr][targetC] = val;
        written++;
      });
      ensureBlankRows();
      saveState();
      renderAll();
      showToast(`Updated ${written} cell(s).`, 'ok');
      return;
    }

    // 2. Quietly detect FC / BC mode
    const detected = detectMode(rows);
    if (detected && detected !== state.mode) {
      state.mode = detected;
    }

    // 3. Look for header row inside first 6 rows
    let hdrIdx = -1;
    let bestScore = 1;
    for (let r = 0; r < Math.min(rows.length, 6); r++) {
      const sc = scoreHeaderRow(rows[r]);
      if (sc > bestScore) { bestScore = sc; hdrIdx = r; }
    }

    if (hdrIdx >= 0) {
      const m = mapHeaderIndices(rows[hdrIdx]);
      const extracted = [];
      for (let r = hdrIdx + 1; r < rows.length; r++) {
        const row = rows[r];
        if (isTotalOrEmptyRow(row, m.orderNo)) continue;
        const get = (i) => (i >= 0 && row[i] !== undefined ? norm(row[i]) : '');
        const orderNo = get(m.orderNo);
        if (!orderNo && row.filter(v => norm(v) !== '').length < 3) continue;

        const spec1 = get(m.spec);
        const spec2 = get(m.spec2);
        const rawQty = get(m.qty);
        let qty = rawQty;
        let spec = spec1;
        if (!qty && spec2) qty = spec2;
        else if (spec1 && spec2) spec = `${spec1} / ${spec2}`;

        extracted.push([orderNo, get(m.date), get(m.customer), get(m.purity), get(m.item), spec, qty, get(m.remarks)]);
      }
      state.rows = extracted;
    } else {
      // Data-only paste (no header row): auto-detect & strip Project / Gross Weight / Status
      const nonEmptyData = rows.filter(r => !isTotalOrEmptyRow(r, 0));
      const layout = detectRawLayout(nonEmptyData, detected);

      if (layout.kind === 'rawBC') {
        // BC: 0:OrderNo, 1:Date, 2:Project(skip), 3:Customer, 4:Purity, 5:Item, 6:Spec1, 7:Spec2, 8:Qty, 9:Weight(skip), 10:Remarks
        state.rows = nonEmptyData.map(r => {
          const g = (i) => norm(r[i]);
          const spec1 = g(6), spec2 = g(7), rawQty = g(8);
          return [g(0), g(1), g(3), g(4), g(5), (rawQty && spec2) ? `${spec1} / ${spec2}` : spec1, rawQty || spec2, g(10)];
        });
      } else if (layout.kind === 'rawFC') {
        // FC: 0:OrderNo, 1:Date, 2:Project(skip), 3:Customer, 4:Purity, 5:Item, 6:Spec, 7:Qty, 8:GrossWt(skip), 9:Remarks
        state.rows = nonEmptyData.map(r => {
          const g = (i) => norm(r[i]);
          return [g(0), g(1), g(3), g(4), g(5), g(6), g(7), g(9)];
        });
      } else if (layout.kind === 'projNoDate') {
        // Edge case: 0:OrderNo, 1:Project(skip), 2:Customer, 3:Purity, 4:Item, 5:Spec, 6:Qty, 7:GrossWt(skip), 8:Remarks
        state.rows = nonEmptyData.map(r => {
          const g = (i) => norm(r[i]);
          return [g(0), '', g(2), g(3), g(4), g(5), g(6), g(8)];
        });
      } else {
        // Direct 8-column paste matching permanent headings
        const gridHasData = state.rows.some(r => r.some(v => norm(v) !== ''));
        if (fromModal || !gridHasData || maxCols >= 7) {
          state.rows = nonEmptyData.map(r => {
            const out = makeBlankRow();
            for (let i = 0; i < COLS; i++) out[i] = norm(r[i]);
            return out;
          });
        } else {
          const startR = state.activeCell.r;
          const startC = maxCols >= 6 ? 0 : state.activeCell.c;
          nonEmptyData.forEach((r, idx) => {
            const rr = startR + idx;
            while (state.rows.length <= rr) state.rows.push(makeBlankRow());
            for (let i = 0; i < r.length && (startC + i) < COLS; i++) {
              state.rows[rr][startC + i] = norm(r[i]);
            }
          });
        }
      }
    }

    ensureBlankRows(Math.max(INITIAL_BLANK_ROWS, state.rows.length + 2));
    const orders = getOrders();
    if (orders.length && !orders.some(o => o.key === state.activeOrderKey)) {
      state.activeOrderKey = orders[0].key;
      state.activePhotoIdx = 0;
    }

    saveState();
    renderAll();
    showToast(`Loaded ${orders.length} order(s) (${state.mode}).`, 'ok');
  }

  function getOrders() {
    const out = [];
    state.rows.forEach((row, r) => {
      if (!row.some(v => norm(v) !== '')) return;
      const orderNo = norm(row[0]) || `ROW-${r + 1}`;
      out.push({
        key: orderNo,
        rowIdx: r,
        mode: state.mode,
        orderNo,
        date: norm(row[1]),
        customer: norm(row[2]),
        purity: norm(row[3]),
        item: norm(row[4]),
        spec: norm(row[5]),
        qty: norm(row[6]),
        remarks: norm(row[7]),
        extra: getExtra(orderNo)
      });
    });
    return out;
  }

  function getTotalPages(orders) {
    return orders.reduce((sum, o) => sum + Math.max(1, o.extra.photos.length), 0);
  }

  function getTotalPhotos(orders) {
    return orders.reduce((sum, o) => sum + o.extra.photos.length, 0);
  }

  // ========== RENDER: TOPBAR ==========
  function renderTopbar() {
    $('#topbarLogo').src = DEFAULT_LOGO_URI;
    $$('.mode-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.mode === state.mode));
    $$('.tab-btn').forEach(btn => {
      const act = btn.dataset.tab === state.activeTab;
      btn.classList.toggle('active', act);
      btn.setAttribute('aria-selected', act ? 'true' : 'false');
    });
    $$('.tab-panel').forEach(p => p.classList.toggle('active', p.id === `tab-${state.activeTab}`));

    const orders = getOrders();
    const totalPhotos = getTotalPhotos(orders);
    const totalPages = getTotalPages(orders);
    $('#badgeOrders').textContent = orders.length;
    $('#badgePhotos').textContent = totalPhotos;
    $('#badgePrint').textContent = `${totalPages}p`;
  }

  // ========== RENDER: TAB 1 EXCEL GRID ==========
  function renderExcelGrid() {
    ensureBlankRows();
    $('#statOrders').textContent = getOrders().length;

    const tbody = $('#excelTbody');
    const frag = document.createDocumentFragment();
    state.rows.forEach((row, r) => {
      const tr = document.createElement('tr');
      const th = document.createElement('th');
      th.className = 'sticky-col-0';
      th.innerHTML = `<div class="row-head-inner"><span>${r + 1}</span><button class="row-del" data-row="${r}" title="Delete row">&times;</button></div>`;
      tr.appendChild(th);

      for (let c = 0; c < COLS; c++) {
        const val = row[c] || '';
        const td = document.createElement('td');
        const div = document.createElement('div');
        div.className = `grid-cell${state.activeCell.r === r && state.activeCell.c === c ? ' active' : ''}`;
        div.dataset.r = r;
        div.dataset.c = c;
        div.title = val;
        div.textContent = val;
        td.appendChild(div);
        tr.appendChild(td);
      }
      frag.appendChild(tr);
    });
    tbody.innerHTML = '';
    tbody.appendChild(frag);
  }

  function startCellEdit(r, c) {
    if (editingCell) finishCellEdit(true);
    const cellDiv = document.querySelector(`.grid-cell[data-r="${r}"][data-c="${c}"]`);
    if (!cellDiv) return;
    state.activeCell = { r, c };
    const orig = (state.rows[r] && state.rows[r][c]) || '';
    const inp = document.createElement('input');
    inp.type = 'text';
    inp.className = 'cell-editor';
    inp.value = orig;
    cellDiv.textContent = '';
    cellDiv.appendChild(inp);
    inp.focus();
    inp.select();
    editingCell = { r, c, inp, orig };

    inp.addEventListener('blur', () => finishCellEdit(true));
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        finishCellEdit(true);
        state.activeCell.r = Math.min(state.rows.length - 1, r + 1);
        renderExcelGrid();
      } else if (e.key === 'Tab') {
        e.preventDefault();
        finishCellEdit(true);
        state.activeCell.c = e.shiftKey ? Math.max(0, c - 1) : Math.min(COLS - 1, c + 1);
        renderExcelGrid();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        finishCellEdit(false);
      }
    });
  }

  function finishCellEdit(commit) {
    if (!editingCell) return;
    const { r, c, inp, orig } = editingCell;
    editingCell = null;
    if (!state.rows[r]) state.rows[r] = makeBlankRow();
    state.rows[r][c] = commit ? inp.value : orig;
    saveState();
    renderAll();
  }

  // ========== RENDER: TAB 2 MULTI-PHOTO & EXTRA NOTE ==========
  function renderMiniPreviews(active) {
    const pages = buildOrderPages(active);
    $('#miniPreviewTitle').textContent = pages.length > 1
      ? `Live Preview (${pages.length} pages)`
      : 'Live Preview';

    $('#miniCardStage').innerHTML = pages.map((pageHtml, idx) => `
      <div class="mini-page-wrap">
        <span class="mini-page-lbl">Page ${idx + 1} of ${pages.length}${idx === 0 ? ' · Main' : ' · Extra Photo'}</span>
        <div class="mini-scaler"><div class="a4-sheet">${pageHtml}</div></div>
      </div>
    `).join('');
  }

  function renderPhotosTab() {
    const orders = getOrders();
    const totalOrders = orders.length;
    const ordersWithPhotos = orders.filter(o => o.extra.photos.length > 0).length;
    const totalPhotos = getTotalPhotos(orders);

    $('#queueProgressText').textContent = `${ordersWithPhotos}/${totalOrders} · ${totalPhotos} photo${totalPhotos === 1 ? '' : 's'}`;
    $('#queueProgressFill').style.width = totalOrders ? `${(ordersWithPhotos / totalOrders) * 100}%` : '0%';

    if (!orders.length) {
      $('#editorEmpty').style.display = '';
      $('#editorBody').style.display = 'none';
      $('#queueList').innerHTML = `<div style="padding:14px;color:#6b7280;font-size:12px;text-align:center;">No orders yet</div>`;
      $('#miniCardStage').innerHTML = '';
      $('#miniPreviewTitle').textContent = 'Live Preview';
      return;
    }

    if (!orders.some(o => o.key === state.activeOrderKey)) {
      state.activeOrderKey = orders[0].key;
      state.activePhotoIdx = 0;
    }

    $('#queueList').innerHTML = orders.map(o => {
      const cnt = o.extra.photos.length;
      const badge = cnt > 1 ? cnt : (cnt === 1 ? '&#10003;' : '&bull;');
      const title = cnt ? `${cnt} photo${cnt === 1 ? '' : 's'} attached` : 'No photo yet';
      return `
        <div class="queue-item ${o.key === state.activeOrderKey ? 'active' : ''}" data-key="${esc(o.key)}">
          <div class="qi-main">
            <div class="qi-top">
              <span class="${o.mode === 'FC' ? 'tag-fc' : 'tag-bc'}">${o.mode}</span>
              <span>${esc(o.orderNo)}</span>
            </div>
            <div class="qi-sub">${esc(o.customer || '—')} &middot; ${esc(o.item || '—')}</div>
          </div>
          <div class="qi-status ${cnt > 0 ? 'done' : ''}" title="${title}">${badge}</div>
        </div>
      `;
    }).join('');

    const active = orders.find(o => o.key === state.activeOrderKey) || orders[0];
    $('#editorEmpty').style.display = 'none';
    $('#editorBody').style.display = 'flex';

    const typePill = $('#activeTypePill');
    typePill.textContent = active.mode;
    typePill.className = `type-pill ${active.mode === 'BC' ? 'bc' : ''}`;
    $('#activeOrderNo').textContent = active.orderNo;
    $('#activeOrderMeta').textContent = [active.customer, active.purity, active.spec, active.qty ? `Qty ${active.qty}` : ''].filter(Boolean).join(' · ');

    const photos = active.extra.photos;
    if (state.activePhotoIdx >= photos.length) state.activePhotoIdx = Math.max(0, photos.length - 1);
    if (state.activePhotoIdx < 0) state.activePhotoIdx = 0;

    const dropZone = $('#photoDropZone');
    const imgEl = $('#editorPhotoImg');
    const ph = $('#pastePlaceholder');
    const badgeEl = $('#activePhotoBadge');
    const thumbSection = $('#thumbSection');
    const thumbStrip = $('#thumbStrip');

    if (photos.length > 0) {
      const selIdx = state.activePhotoIdx;
      dropZone.classList.add('has-photo');
      ph.style.display = 'none';
      imgEl.style.display = 'block';
      imgEl.src = photos[selIdx];

      badgeEl.style.display = 'block';
      badgeEl.textContent = selIdx === 0
        ? `Photo 1 of ${photos.length} · Prints on Page 1 (Main)`
        : `Photo ${selIdx + 1} of ${photos.length} · Prints on Page ${selIdx + 1}`;

      thumbSection.style.display = 'flex';
      $('#thumbSummary').textContent = `${photos.length} photo${photos.length === 1 ? '' : 's'} attached (${photos.length} PDF page${photos.length === 1 ? '' : 's'})`;

      const cardsHtml = photos.map((src, i) => `
        <div class="thumb-card ${i === selIdx ? 'active' : ''}" data-pidx="${i}" title="Select photo #${i + 1}">
          <img src="${src}" alt="Photo ${i + 1}" />
          <div class="thumb-label">${i === 0 ? '#1 · Main' : `#${i + 1} · P${i + 1}`}</div>
        </div>
      `).join('');

      thumbStrip.innerHTML = `${cardsHtml}
        <button class="thumb-add" id="btnThumbAdd" type="button" title="Add more photo(s)">
          <span class="plus">+</span>
          <span>Add</span>
        </button>`;
    } else {
      dropZone.classList.remove('has-photo');
      ph.style.display = 'flex';
      imgEl.style.display = 'none';
      imgEl.removeAttribute('src');
      badgeEl.style.display = 'none';
      thumbSection.style.display = 'none';
      thumbStrip.innerHTML = '';
    }

    // Enable / disable photo controls accurately
    const hasPhoto = photos.length > 0;
    $('#btnRotLeft').disabled = !hasPhoto;
    $('#btnRotRight').disabled = !hasPhoto;
    $('#btnRemovePhoto').disabled = !hasPhoto;
    $('#btnMoveLeft').disabled = !hasPhoto || state.activePhotoIdx === 0;
    $('#btnMoveRight').disabled = !hasPhoto || state.activePhotoIdx >= photos.length - 1;

    $('#extraNoteInput').value = active.extra.extraNote || '';
    renderMiniPreviews(active);
  }

  // ========== IMAGE PROCESSING (APPENDS UNLIMITED PHOTOS TO CURRENT ORDER) ==========
  function compressBlobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          let w = img.naturalWidth, h = img.naturalHeight;
          const maxSide = Math.max(w, h);
          if (maxSide > MAX_PHOTO_PX) {
            const ratio = MAX_PHOTO_PX / maxSide;
            w = Math.round(w * ratio);
            h = Math.round(h * ratio);
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL('image/jpeg', PHOTO_QUALITY));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(blob);
    });
  }

  async function addPhotoBlobs(blobList, targetOrderKey) {
    const blobs = Array.from(blobList).filter(b => b && b.type && b.type.startsWith('image/'));
    if (!blobs.length || !targetOrderKey) return;

    const ex = getExtra(targetOrderKey);
    let addedCount = 0;

    for (const blob of blobs) {
      try {
        const dataUrl = await compressBlobToDataUrl(blob);
        ex.photos.push(dataUrl);
        addedCount++;
      } catch (_) {
        showToast('Could not read one of the selected images.', 'err');
      }
    }

    if (addedCount > 0) {
      state.activePhotoIdx = ex.photos.length - 1;
      saveState();
      renderAll();
      if (addedCount === 1) {
        showToast(`Added Photo #${ex.photos.length} to ${targetOrderKey}.`, 'ok');
      } else {
        showToast(`Added ${addedCount} photos to ${targetOrderKey} (${ex.photos.length} total).`, 'ok');
      }
    }
  }

  function rotateSelectedPhoto(orderKey, photoIdx, deg) {
    const ex = getExtra(orderKey);
    const src = ex.photos[photoIdx];
    if (!src) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalHeight;
      canvas.height = img.naturalWidth;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate((deg * Math.PI) / 180);
      ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
      ex.photos[photoIdx] = canvas.toDataURL('image/jpeg', PHOTO_QUALITY);
      saveState();
      renderAll();
    };
    img.src = src;
  }

  function moveSelectedPhoto(orderKey, delta) {
    const ex = getExtra(orderKey);
    const i = state.activePhotoIdx;
    const j = i + delta;
    if (j < 0 || j >= ex.photos.length) return;
    const tmp = ex.photos[i];
    ex.photos[i] = ex.photos[j];
    ex.photos[j] = tmp;
    state.activePhotoIdx = j;
    saveState();
    renderAll();
  }

  // ========== BUILD A4 PAGES (PAGE 1: FULL DETAILS + PHOTO #1 | PAGE 2+: BORDERED EXTRA PHOTOS) ==========
  function buildMainPageHtml(o) {
    const orderTypeTitle = o.mode === 'FC' ? 'DOKIYA WHATSAPP ORDER' : 'BC WHATSAPP ORDER';
    const noteText = (o.extra.extraNote || '').trim();
    const photos = o.extra.photos;
    const totalPhotos = photos.length;

    const photoTagHtml = totalPhotos > 1 ? `<div class="jc-photo-tag">Photo 1 / ${totalPhotos}</div>` : '';
    const photoHtml = totalPhotos > 0
      ? `<img src="${photos[0]}" alt="${esc(o.orderNo)} - Photo 1" />`
      : `<div class="jc-photo-empty">NO PHOTO ATTACHED<br><span style="font-size:7pt;font-weight:400;">Order: ${esc(o.orderNo)}</span></div>`;

    const deptRowsHtml = DEPARTMENTS.map(dept => `
      <tr>
        <td></td>
        <td class="dept-name">${dept}</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
    `).join('');

    return `
      <div class="job-card" data-order="${esc(o.orderNo)}">
        <!-- 1. Header Table (Logo + FC/BC Type + Order Meta) -->
        <table class="jc-header-tbl">
          <tr>
            <td class="jc-logo-box"><img src="${DEFAULT_LOGO_URI}" alt="Aurum Jewels Limited" /></td>
            <td class="jc-title-box">
              <div class="jc-title">JOB CARD</div>
              <div class="jc-subtitle">${orderTypeTitle}</div>
            </td>
            <td class="jc-type-box"><div class="jc-type-code">${o.mode}</div></td>
            <td class="jc-meta-box">
              <table class="jc-meta-tbl">
                <tr><td class="mlbl">Order No.</td><td class="mval">${esc(o.orderNo)}</td></tr>
                <tr><td class="mlbl">Date</td><td class="mval date-val">${esc(o.date || '—')}</td></tr>
              </table>
            </td>
          </tr>
        </table>

        <!-- 2. Order Details Table -->
        <table class="jc-details">
          <thead>
            <tr>
              <th style="width:19%;">Customer Name</th>
              <th style="width:10%;">Purity</th>
              <th style="width:35%;">Item Name</th>
              <th style="width:24%;">Specification</th>
              <th style="width:12%;">Qty</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>${esc(o.customer || '—')}</td>
              <td style="font-family:'JetBrains Mono','Courier New',monospace;">${esc(o.purity || '—')}</td>
              <td>${esc(o.item || '—')}</td>
              <td>${esc(o.spec || '—')}</td>
              <td style="font-family:'JetBrains Mono','Courier New',monospace;">${esc(o.qty || '—')}</td>
            </tr>
            <tr>
              <td colspan="3" class="remarks-cell">
                <span class="cell-inline-lbl">Remarks:</span>${esc(o.remarks || '')}
              </td>
              <td colspan="2" class="note-cell">
                <span class="cell-inline-lbl">Extra Note:</span>${esc(noteText)}
              </td>
            </tr>
          </tbody>
        </table>

        <!-- 3. Main Photo Frame -->
        <div class="jc-photo-frame">
          ${photoTagHtml}
          <div class="jc-photo-box">${photoHtml}</div>
        </div>

        <!-- 4. Crisp & Legible Department Tracking Table -->
        <table class="jc-dept-table">
          <thead>
            <tr>
              <th style="width:11%;">Date</th>
              <th style="width:17%;">Department</th>
              <th style="width:10%;">Loss</th>
              <th style="width:10%;">Scrap</th>
              <th style="width:15%;">Finishing Wt</th>
              <th style="width:16%;">Finishing Date</th>
              <th style="width:21%;">Sign</th>
            </tr>
          </thead>
          <tbody>
            ${deptRowsHtml}
          </tbody>
        </table>
      </div>
    `;
  }

  function buildContinuationPageHtml(o, photoSrc, photoNumber, totalPhotos) {
    return `
      <div class="job-card jc-cont-card" data-order="${esc(o.orderNo)}" data-page="${photoNumber}">
        <table class="jc-cont-tbl">
          <tr>
            <td class="jc-cont-logo"><img src="${DEFAULT_LOGO_URI}" alt="Aurum Jewels Limited" /></td>
            <td class="jc-cont-type">${o.mode}</td>
            <td class="jc-cont-order">ORDER NO.: <strong>${esc(o.orderNo)}</strong></td>
            <td class="jc-cont-page">Photo ${photoNumber} of ${totalPhotos}</td>
          </tr>
        </table>
        <div class="jc-photo-frame jc-cont-photo">
          <div class="jc-photo-box"><img src="${photoSrc}" alt="${esc(o.orderNo)} - Photo ${photoNumber}" /></div>
        </div>
      </div>
    `;
  }

  function buildOrderPages(o) {
    const pages = [buildMainPageHtml(o)];
    const photos = o.extra.photos;
    for (let i = 1; i < photos.length; i++) {
      pages.push(buildContinuationPageHtml(o, photos[i], i + 1, photos.length));
    }
    return pages;
  }

  function renderPreviewTab() {
    const orders = getOrders();
    const stage = $('#previewStage');
    if (!orders.length) {
      $('#previewCountPill').textContent = '0 Orders · 0 Pages';
      stage.innerHTML = `<div class="no-print" style="padding:40px;color:#9ca3af;text-align:center;">Go to Tab 1 (Excel Data) and paste rows from Google Sheets or Excel.</div>`;
      return;
    }

    const allSheets = [];
    orders.forEach(o => {
      buildOrderPages(o).forEach(cardHtml => {
        allSheets.push(`<div class="a4-sheet">${cardHtml}</div>`);
      });
    });

    const pCount = allSheets.length;
    $('#previewCountPill').textContent = `${orders.length} Order${orders.length === 1 ? '' : 's'} · ${pCount} A4 Page${pCount === 1 ? '' : 's'}`;
    stage.innerHTML = allSheets.join('');
  }

  function renderAll() {
    renderTopbar();
    renderExcelGrid();
    renderPhotosTab();
    renderPreviewTab();
  }

  // ========== BATCH PDF DOWNLOAD ==========
  async function downloadBatchPdf() {
    const sheets = $$('#previewStage .a4-sheet');
    if (!sheets.length) {
      showToast('No Job Cards available to export.', 'err');
      return;
    }
    if (typeof window.html2canvas !== 'function' || !window.jspdf || !window.jspdf.jsPDF) {
      showToast('Direct PDF library unavailable — opening Print / Save PDF.', 'info');
      window.print();
      return;
    }

    pdfCancelFlag = false;
    $('#pdfModal').style.display = 'flex';
    $('#pdfProgressFill').style.width = '0%';
    $('#pdfStatusText').textContent = `Preparing ${sheets.length} page(s)...`;

    try {
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });

      for (let i = 0; i < sheets.length; i++) {
        if (pdfCancelFlag) {
          showToast('PDF cancelled.', 'info');
          $('#pdfModal').style.display = 'none';
          return;
        }
        $('#pdfStatusText').textContent = `Rendering page ${i + 1} of ${sheets.length}...`;
        $('#pdfProgressFill').style.width = `${Math.round(((i + 0.5) / sheets.length) * 100)}%`;

        await Promise.all(Array.from(sheets[i].querySelectorAll('img')).map(img =>
          img.complete ? Promise.resolve() : new Promise(res => { img.onload = res; img.onerror = res; })
        ));

        // Fit each photo to exact aspect-ratio pixel dimensions for html2canvas (avoids object-fit distortion)
        const restoredImgs = [];
        sheets[i].querySelectorAll('.jc-photo-box img').forEach(img => {
          const box = img.parentElement;
          const bw = box ? box.clientWidth : 0;
          const bh = box ? box.clientHeight : 0;
          const nw = img.naturalWidth || 0;
          const nh = img.naturalHeight || 0;
          if (bw > 0 && bh > 0 && nw > 0 && nh > 0) {
            restoredImgs.push({
              img,
              width: img.style.width,
              height: img.style.height,
              objectFit: img.style.objectFit
            });
            const imgRatio = nw / nh;
            const boxRatio = bw / bh;
            let fw, fh;
            if (imgRatio > boxRatio) {
              fw = bw;
              fh = Math.round((bw / imgRatio) * 100) / 100;
            } else {
              fh = bh;
              fw = Math.round((bh * imgRatio) * 100) / 100;
            }
            img.style.width = `${fw}px`;
            img.style.height = `${fh}px`;
            img.style.objectFit = 'fill';
          }
        });

        let canvas;
        try {
          canvas = await window.html2canvas(sheets[i], {
            scale: 2,
            useCORS: true,
            scrollX: 0,
            scrollY: 0,
            backgroundColor: '#ffffff',
            logging: false
          });
        } finally {
          restoredImgs.forEach(item => {
            item.img.style.width = item.width;
            item.img.style.height = item.height;
            item.img.style.objectFit = item.objectFit;
          });
        }
        if (i > 0) pdf.addPage('a4', 'portrait');
        pdf.addImage(canvas.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, 210, 297);
        $('#pdfProgressFill').style.width = `${Math.round(((i + 1) / sheets.length) * 100)}%`;
      }

      const fileName = `Aurum_JobCards_${state.mode}_${getTodayStr()}.pdf`;
      pdf.save(fileName);
      showToast(`Downloaded ${fileName}`, 'ok');
    } catch (_) {
      showToast('Direct PDF export failed — opening Print / Save PDF.', 'err');
      window.print();
    } finally {
      $('#pdfModal').style.display = 'none';
    }
  }

  // ========== EVENT WIRING ==========
  function wireEvents() {
    $$('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (editingCell) finishCellEdit(true);
        state.activeTab = btn.dataset.tab;
        renderAll();
      });
    });

    $$('.mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.mode = btn.dataset.mode;
        saveState();
        renderAll();
      });
    });

    $('#btnGoPhotos').addEventListener('click', () => { state.activeTab = 'photos'; renderAll(); });
    $('#btnGoPreview').addEventListener('click', () => { state.activeTab = 'preview'; renderAll(); });
    $('#btnBackToSheetEmpty').addEventListener('click', () => { state.activeTab = 'sheet'; renderAll(); });

    $('#btnOpenPasteModal').addEventListener('click', () => {
      $('#pasteCatcher').innerHTML = '';
      $('#pasteModal').style.display = 'flex';
      setTimeout(() => $('#pasteCatcher').focus(), 40);
    });
    $('#btnClosePasteModal').addEventListener('click', () => { $('#pasteModal').style.display = 'none'; });
    $('#btnCancelPasteModal').addEventListener('click', () => { $('#pasteModal').style.display = 'none'; });

    let modalCache = null;
    $('#pasteCatcher').addEventListener('paste', (e) => { modalCache = parseClipboard(e.clipboardData); });
    $('#btnApplyPasteModal').addEventListener('click', () => {
      let rows = modalCache;
      if (!rows) {
        const c = $('#pasteCatcher');
        if (c.querySelector('table')) rows = parseHtmlTable(c.innerHTML);
        else if (c.innerText.trim()) rows = parseDelimited(c.innerText, c.innerText.includes('\t') ? '\t' : ',');
      }
      modalCache = null;
      if (rows && rows.length) {
        applyPastedTable(rows, true);
        $('#pasteModal').style.display = 'none';
      } else {
        showToast('Paste data into the box using Ctrl + V first.', 'err');
      }
    });

    $('#btnAddRow').addEventListener('click', () => {
      state.rows.push(makeBlankRow());
      saveState();
      renderExcelGrid();
    });
    $('#btnClearGrid').addEventListener('click', () => {
      if (!getOrders().length) return;
      if (!confirm('Clear all order data and attached photos?')) return;
      state.rows = [];
      state.extras = {};
      state.activeOrderKey = null;
      state.activePhotoIdx = 0;
      state.activeCell = { r: 0, c: 0 };
      ensureBlankRows();
      saveState();
      renderAll();
    });

    $('#excelTbody').addEventListener('click', (e) => {
      const del = e.target.closest('.row-del');
      if (del) {
        state.rows.splice(Number(del.dataset.row), 1);
        ensureBlankRows();
        saveState();
        renderAll();
        return;
      }
      const cell = e.target.closest('.grid-cell');
      if (cell) {
        state.activeCell = { r: Number(cell.dataset.r), c: Number(cell.dataset.c) };
        renderExcelGrid();
      }
    });
    $('#excelTbody').addEventListener('dblclick', (e) => {
      const cell = e.target.closest('.grid-cell');
      if (cell) startCellEdit(Number(cell.dataset.r), Number(cell.dataset.c));
    });

    // Clear selected cell with Delete/Backspace when not typing
    document.addEventListener('keydown', (e) => {
      if (state.activeTab !== 'sheet' || editingCell) return;
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if ($('#pasteModal').style.display !== 'none') return;
      if (e.key === 'Delete' || e.key === 'Backspace') {
        const { r, c } = state.activeCell;
        if (state.rows[r] && state.rows[r][c]) {
          e.preventDefault();
          state.rows[r][c] = '';
          saveState();
          renderAll();
        }
      }
    });

    // Global Smart Ctrl+V (Tab 1 -> Excel rows, Tab 2 -> Append WhatsApp Photo!)
    document.addEventListener('paste', (e) => {
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if ($('#pasteModal').style.display !== 'none') return;

      if (state.activeTab === 'sheet') {
        const rows = parseClipboard(e.clipboardData);
        if (rows && rows.length) {
          e.preventDefault();
          applyPastedTable(rows, false);
        }
      } else if (state.activeTab === 'photos' && state.activeOrderKey) {
        const items = e.clipboardData && e.clipboardData.items ? Array.from(e.clipboardData.items) : [];
        const blobs = items
          .filter(it => it.type && it.type.startsWith('image/'))
          .map(it => it.getAsFile())
          .filter(Boolean);
        if (blobs.length) {
          e.preventDefault();
          addPhotoBlobs(blobs, state.activeOrderKey);
        }
      }
    });

    // Order selection in left queue
    $('#queueList').addEventListener('click', (e) => {
      const item = e.target.closest('.queue-item');
      if (!item) return;
      state.activeOrderKey = item.dataset.key;
      state.activePhotoIdx = 0;
      renderPhotosTab();
    });

    function stepOrder(delta) {
      const orders = getOrders();
      if (!orders.length) return;
      const idx = orders.findIndex(o => o.key === state.activeOrderKey);
      state.activeOrderKey = orders[(idx + delta + orders.length) % orders.length].key;
      state.activePhotoIdx = 0;
      renderPhotosTab();
    }
    $('#btnPrevOrder').addEventListener('click', () => stepOrder(-1));
    $('#btnNextOrder').addEventListener('click', () => stepOrder(1));

    // Photo drop zone (supports dropping multiple images!)
    const dropZone = $('#photoDropZone');
    dropZone.addEventListener('click', () => {
      if (state.activeOrderKey) $('#photoFileInput').click();
    });
    dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('dragover'); });
    dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
    dropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropZone.classList.remove('dragover');
      if (state.activeOrderKey && e.dataTransfer.files && e.dataTransfer.files.length) {
        addPhotoBlobs(e.dataTransfer.files, state.activeOrderKey);
      }
    });

    // Thumbnail strip interactions
    $('#thumbStrip').addEventListener('click', (e) => {
      if (e.target.closest('#btnThumbAdd')) {
        if (state.activeOrderKey) $('#photoFileInput').click();
        return;
      }
      const card = e.target.closest('.thumb-card');
      if (!card) return;
      state.activePhotoIdx = Number(card.dataset.pidx);
      renderPhotosTab();
    });

    // Multi-file upload button
    $('#btnUploadPhoto').addEventListener('click', () => {
      if (state.activeOrderKey) $('#photoFileInput').click();
    });
    $('#photoFileInput').addEventListener('change', (e) => {
      if (state.activeOrderKey && e.target.files && e.target.files.length) {
        addPhotoBlobs(e.target.files, state.activeOrderKey);
      }
      e.target.value = '';
    });

    // Rotate / Move / Remove active photo
    $('#btnRotLeft').addEventListener('click', () => {
      if (state.activeOrderKey) rotateSelectedPhoto(state.activeOrderKey, state.activePhotoIdx, -90);
    });
    $('#btnRotRight').addEventListener('click', () => {
      if (state.activeOrderKey) rotateSelectedPhoto(state.activeOrderKey, state.activePhotoIdx, 90);
    });
    $('#btnMoveLeft').addEventListener('click', () => {
      if (state.activeOrderKey) moveSelectedPhoto(state.activeOrderKey, -1);
    });
    $('#btnMoveRight').addEventListener('click', () => {
      if (state.activeOrderKey) moveSelectedPhoto(state.activeOrderKey, 1);
    });
    $('#btnRemovePhoto').addEventListener('click', () => {
      if (!state.activeOrderKey) return;
      const ex = getExtra(state.activeOrderKey);
      if (!ex.photos.length) return;
      ex.photos.splice(state.activePhotoIdx, 1);
      state.activePhotoIdx = Math.max(0, Math.min(state.activePhotoIdx, ex.photos.length - 1));
      saveState();
      renderAll();
      showToast('Removed selected photo.', 'info');
    });

    // Extra note live update
    $('#extraNoteInput').addEventListener('input', (e) => {
      if (!state.activeOrderKey) return;
      getExtra(state.activeOrderKey).extraNote = e.target.value;
      saveState();
      const active = getOrders().find(o => o.key === state.activeOrderKey);
      if (active) renderMiniPreviews(active);
      renderPreviewTab();
    });

    $('#btnPrintPdf').addEventListener('click', () => window.print());
    $('#btnDownloadPdf').addEventListener('click', downloadBatchPdf);
    $('#btnCancelPdf').addEventListener('click', () => { pdfCancelFlag = true; });
  }

  function init() {
    wireEvents();
    if (!loadState()) ensureBlankRows();
    const first = getOrders()[0];
    state.activeOrderKey = first ? first.key : null;
    state.activePhotoIdx = 0;
    renderAll();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
