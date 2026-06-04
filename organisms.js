/* ============================================================================
   ORGANISMS — playgrounds + interactive specimens
   ============================================================================ */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const E = (t, c, h) => { const n = document.createElement(t); if (c) n.className = c; if (h != null) n.innerHTML = h; return n; };
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  // self-contained avatar (data URI) — purple gradient + person glyph, seeded for variety
  function avatarURI(seed) {
    const hues = ['#7d00d4', '#9900ff', '#6300a8', '#b340ff', '#49007c'];
    const c = hues[(seed || 0) % hues.length];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80">`
      + `<rect width="80" height="80" fill="${c}"/>`
      + `<circle cx="40" cy="32" r="14" fill="#fff" fill-opacity="0.92"/>`
      + `<path d="M16 70a24 24 0 0148 0z" fill="#fff" fill-opacity="0.92"/></svg>`;
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }
  // qlub logo dotted bracket mark (recolours via currentColor)
  const QL_MARK_SVG = '<svg class="ql-mark" viewBox="0 0 46 44" fill="currentColor" aria-hidden="true">'
    + '<circle cx="5" cy="5" r="3.6"/><circle cx="16" cy="5" r="3.6"/><circle cx="5" cy="22" r="3.6"/>'
    + '<circle cx="5" cy="39" r="3.6"/><circle cx="16" cy="39" r="3.6"/>'
    + '<circle cx="41" cy="5" r="3.6"/><circle cx="30" cy="5" r="3.6"/><circle cx="41" cy="22" r="3.6"/>'
    + '<circle cx="41" cy="39" r="3.6"/><circle cx="30" cy="39" r="3.6"/></svg>';
  const QL_MARK_ONLY = '<span class="ql-logo" style="font-size:14px"><span class="ql-wm">qlub</span>' + QL_MARK_SVG + '</span>';
  const S = {
    info: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 5a1.3 1.3 0 110 2.6A1.3 1.3 0 0112 7zm1.4 11h-2.8v-1.2h.7v-3.6h-.7V12h2.1v4.8h.7V18z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    warn: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3a1.4 1.4 0 011.2.7l8.6 15a1.4 1.4 0 01-1.2 2.1H3.4a1.4 1.4 0 01-1.2-2.1l8.6-15A1.4 1.4 0 0112 3zm0 5.5a1.1 1.1 0 00-1.1 1.2l.3 4a.8.8 0 001.6 0l.3-4A1.1 1.1 0 0012 8.5zm0 8.8a1.1 1.1 0 100-2.2 1.1 1.1 0 000 2.2z"/></svg>',
    err: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.7-5.1 4.6 1.4 6.8L12 17.8 5.9 20.4l1.4-6.8L2.2 9l6.9-.7L12 2z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>',
    sort: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 10l5-5 5 5M7 14l5 5 5-5"/></svg>',
    chevL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
    chevR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0"/></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>',
    table: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>',
    receipt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1z"/><path d="M8 7h8M8 11h8M8 15h5"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 016.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 00-.1-1l2-1.6-2-3.4-2.4 1a7 7 0 00-1.7-1L14.5 2h-4l-.3 2.5a7 7 0 00-1.7 1l-2.4-1-2 3.4 2 1.6a7 7 0 000 2l-2 1.6 2 3.4 2.4-1a7 7 0 001.7 1l.3 2.5h4l.3-2.5a7 7 0 001.7-1l2.4 1 2-3.4-2-1.6a7 7 0 00.1-1z"/></svg>',
  };
  const ICON = { Information: S.info, Success: S.check, Caution: S.warn, Error: S.err, Brand: S.star };
  const TYPEKEY = { Information: 'info', Success: 'success', Caution: 'caution', Error: 'error', Brand: 'brand' };
  const COPY = {
    Information: ['Information', "This is an informational message to keep you informed"],
    Success: ['Success', "Task completed successfully! You're on the right track"],
    Caution: ['Caution', 'Please be careful. This is a warning message'],
    Error: ['Error', "Oops! Something went wrong. We're here to help"],
    Brand: ['Try this with AI', 'This insight is very popular these days'],
  };

  function segControl(label, opts, current, onPick, fmt) {
    const wrap = E('div', 'pg-ctrl'); wrap.appendChild(E('label', null, label));
    const s = E('div', 'sg-seg');
    opts.forEach(o => { const b = E('button', o === current ? 'is-on' : null, fmt ? fmt(o) : o);
      b.onclick = () => { s.querySelectorAll('button').forEach(x => x.classList.remove('is-on')); b.classList.add('is-on'); onPick(o); }; s.appendChild(b); });
    wrap.appendChild(s); return wrap;
  }

  function buildAlert(style, type, action) {
    const a = E('div', `vp-alert vp-alert--${style} vp-al-${TYPEKEY[type]}` + (action === 'right' ? ' vp-alert--right' : ''));
    a.appendChild(E('span', 'al-icon', ICON[type]));
    const body = E('div', 'al-body');
    const [title, text] = COPY[type];
    body.appendChild(E('div', 'al-title', title));
    body.appendChild(E('div', 'al-text', text));
    if (action === 'bottom') body.appendChild(E('span', 'al-action', 'Try now'));
    a.appendChild(body);
    const tail = E('div', 'al-tail');
    if (action === 'right') tail.appendChild(E('span', 'al-action', 'Try now'));
    const close = E('button', 'al-close', S.close);
    close.onclick = () => { a.style.transition = 'opacity .2s, transform .2s'; a.style.opacity = '0'; a.style.transform = 'scale(.97)'; setTimeout(() => a.remove(), 200); };
    tail.appendChild(close); a.appendChild(tail);
    return a;
  }

  /* ===================== ALERT ===================== */
  function alertPlayground() {
    const host = $('#alert-playground');
    const st = { style: 'linear', type: 'Information', action: 'bottom' };
    const stage = E('div', 'pg-stage'); const ctrls = E('div', 'pg-ctrls');
    function render() { stage.innerHTML = ''; const a = buildAlert(st.style, st.type, st.action); a.style.width = '100%'; stage.appendChild(a); }
    ctrls.appendChild(segControl('Style', ['linear', 'light', 'filled'], st.style, v => { st.style = v; render(); }, cap));
    ctrls.appendChild(segControl('Type', ['Information', 'Success', 'Caution', 'Error', 'Brand'], st.type, v => { st.type = v; render(); }));
    ctrls.appendChild(segControl('Action', ['bottom', 'right'], st.action, v => { st.action = v; render(); }, cap));
    const pg = E('div', 'pg'); pg.appendChild(stage); pg.appendChild(ctrls);
    host.appendChild(pg); render();
  }
  function alertSpecimens() {
    const host = $('#alert-specimens');
    ['linear', 'light', 'filled'].forEach(style => {
      host.appendChild(E('h3', 'sg-subhead', cap(style)));
      const col = E('div'); col.style.cssText = 'display:flex;flex-direction:column;gap:12px;max-width:560px';
      ['Information', 'Success', 'Caution', 'Error', 'Brand'].forEach(t => col.appendChild(buildAlert(style, t, 'bottom')));
      host.appendChild(col);
    });
  }

  /* ===================== TABLE ===================== */
  function tableDemo() {
    const host = $('#table-demo');
    const cols = [
      { k: 'item', label: 'Merchant', sortable: true },
      { k: 'orders', label: 'Orders', sortable: true, num: true },
      { k: 'revenue', label: 'Revenue', sortable: true, num: true },
      { k: 'status', label: 'Status' },
      { k: 'trend', label: 'Trend', num: true },
      { k: 'action', label: '' },
    ];
    const data = [
      { item: 'Bella Forno', img: 65, orders: 3435, revenue: '$45,230', status: ['Settled', 'success'], trend: '+12.5%', up: true },
      { item: 'Sushi Lab', img: 12, orders: 2980, revenue: '$38,110', status: ['Pending', 'warning'], trend: '+4.2%', up: true },
      { item: 'Ramen House', img: 33, orders: 2450, revenue: '$31,540', status: ['Settled', 'success'], trend: '-2.1%', up: false },
      { item: 'Teppan Bar', img: 48, orders: 1890, revenue: '$24,870', status: ['Disputed', 'error'], trend: '+8.9%', up: true },
      { item: 'Matcha Co.', img: 5, orders: 1240, revenue: '$18,300', status: ['Refunded', 'secondary'], trend: '+1.4%', up: true },
    ];
    let sortKey = null, sortDir = 1, selected = new Set();
    const wrap = E('div', 'vp-table-wrap');
    const table = E('table', 'vp-table');
    const thead = E('thead'); const htr = E('tr');
    htr.appendChild(E('th', null, '<input type="checkbox" class="row-check" data-all>'));
    cols.forEach(c => {
      const th = E('th', c.sortable ? 'sortable' : null, c.label + (c.sortable ? `<span class="sort-ico">${S.sort}</span>` : ''));
      if (c.sortable) th.onclick = () => { sortDir = sortKey === c.k ? -sortDir : 1; sortKey = c.k; paint(); };
      htr.appendChild(th);
    });
    thead.appendChild(htr); table.appendChild(thead);
    const tbody = E('tbody'); table.appendChild(tbody);
    function paint() {
      let rows = [...data];
      if (sortKey) rows.sort((a, b) => {
        let av = a[sortKey], bv = b[sortKey];
        if (sortKey === 'revenue') { av = +av.replace(/[$,]/g, ''); bv = +bv.replace(/[$,]/g, ''); }
        if (typeof av === 'string') return av.localeCompare(bv) * sortDir;
        return (av - bv) * sortDir;
      });
      tbody.innerHTML = '';
      rows.forEach((r, i) => {
        const tr = E('tr'); if (selected.has(r.item)) tr.classList.add('is-selected');
        const ck = E('td', null, `<input type="checkbox" class="row-check"${selected.has(r.item) ? ' checked' : ''}>`);
        ck.querySelector('input').onchange = e => { e.target.checked ? selected.add(r.item) : selected.delete(r.item); paint(); };
        tr.appendChild(ck);
        tr.appendChild(E('td', null, `<div class="cell-item"><span class="vp-avatar vp-avatar--md vp-avatar--round"><img src="${avatarURI(r.img)}"></span><b>${r.item}</b></div>`));
        tr.appendChild(E('td', 'cell-num', r.orders.toLocaleString()));
        tr.appendChild(E('td', 'cell-num', r.revenue));
        tr.appendChild(E('td', null, `<span class="vp-badge vp-badge--light vp-badge--circular vp-badge--xs vp-bc-${r.status[1]}">${r.status[0]}</span>`));
        tr.appendChild(E('td', 'cell-num ' + (r.up ? 'trend-up' : 'trend-down'), r.trend));
        tr.appendChild(E('td', null, '<span class="cell-action">View</span>'));
        tbody.appendChild(tr);
      });
    }
    wrap.appendChild(table); host.appendChild(wrap);
    paint();
    htr.querySelector('[data-all]').onchange = e => { selected = new Set(e.target.checked ? data.map(d => d.item) : []); paint(); };
  }

  /* ===================== NAVIGATION ===================== */
  const RAIL = [
    ['grid', 'Dashboard'], ['bag', 'Orders'], ['card', 'Payments'],
    ['table', 'Table view', '2'], ['receipt', 'QSR orders'], ['book', 'Menus'],
  ];
  function buildRail(activeIdx) {
    const rail = E('div', 'vp-rail');
    rail.appendChild(E('div', 'rail-logo', QL_MARK_ONLY));
    const list = E('div', 'vp-rail-list');
    RAIL.forEach(([ic, label, ct], i) => {
      const it = E('button', 'vp-rail-item' + (i === activeIdx ? ' is-active' : ''));
      it.innerHTML = `<span class="ic">${S[ic]}</span><span>${label}</span>` + (ct ? `<span class="ct">${ct}</span>` : '');
      it.onclick = () => { rail.querySelectorAll('.vp-rail-item').forEach(x => x.classList.remove('is-active')); it.classList.add('is-active'); };
      list.appendChild(it);
    });
    rail.appendChild(list);
    rail.appendChild(E('div', 'rail-spacer'));
    const settings = E('button', 'vp-rail-item', `<span class="ic">${S.gear}</span><span>Settings</span>`);
    rail.appendChild(settings);
    return rail;
  }
  function buildHeader(title) {
    const h = E('div', 'vp-topnav');
    h.appendChild(E('div', 'tn-title', title));
    h.appendChild(E('div', 'tn-spacer'));
    h.appendChild(E('div', 'tn-search', `${S.search}<span>Search merchants…</span>`));
    h.appendChild(E('button', 'tn-icon', `${S.bell}<span class="dot"></span>`));
    h.appendChild(E('span', 'vp-avatar vp-avatar--md vp-avatar--round', `<img src="${avatarURI(8)}">`));
    return h;
  }
  function navigation() {
    $('#nav-rail').appendChild(buildRail(0));
    const hwrap = $('#nav-header'); const h = buildHeader('Dashboard'); h.style.border = '1px solid var(--color-border-default)'; h.style.borderRadius = 'var(--radius-xl)'; $('#nav-header').appendChild(h);
    // assembled shell
    const shell = E('div', 'vp-shell');
    shell.appendChild(buildRail(0));
    const main = E('div', 'shell-main');
    main.appendChild(buildHeader('Dashboard'));
    const content = E('div', 'shell-content');
    content.innerHTML = '<h4>Today at a glance</h4>';
    const a = buildAlert('light', 'Brand', 'right'); a.style.maxWidth = 'none'; a.style.marginBottom = '16px';
    content.appendChild(a);
    main.appendChild(content);
    shell.appendChild(main);
    $('#nav-shell').appendChild(shell);
  }

  /* ===================== EXPANDED RAIL ===================== */
  const COLLAPSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>';
  function expandedRail() {
    const host = $('#nav-expanded'); if (!host) return;
    const rail = E('div', 'vp-rail vp-rail--expanded');
    const toggle = E('button', 'vp-rail-toggle', COLLAPSE);
    rail.appendChild(toggle);
    rail.appendChild(E('div', 'rail-logo', '<span class="ql-logo" style="font-size:18px"><span class="ql-wm">qlub</span>' + QL_MARK_SVG + '</span>'));
    const list = E('div', 'vp-rail-list');
    RAIL.forEach(([ic, label, ct], i) => {
      const it = E('button', 'vp-rail-item' + (i === 0 ? ' is-active' : ''));
      it.innerHTML = `<span class="ic">${S[ic]}</span><span>${label}</span>` + (ct ? `<span class="ct">${ct}</span>` : '');
      it.onclick = () => { rail.querySelectorAll('.vp-rail-item').forEach(x => x.classList.remove('is-active')); it.classList.add('is-active'); };
      list.appendChild(it);
    });
    rail.appendChild(list);
    let expanded = true;
    toggle.onclick = () => {
      expanded = !expanded;
      rail.classList.toggle('vp-rail--expanded', expanded);
      toggle.querySelector('svg').style.transform = expanded ? '' : 'rotate(180deg)';
      rail.querySelectorAll('.vp-rail-item span:not(.ic):not(.ct)').forEach(s => s.style.display = expanded ? '' : 'none');
    };
    host.appendChild(rail);
  }

  /* ===================== MODAL ===================== */
  function modalDemo() {
    const host = $('#modal-demo'); if (!host) return;
    const opener = E('button', 'vp-btn vp-btn--solid vp-btn--md vp-c-primary', 'Open dialog');
    const frame = E('div', 'vp-modal-host');
    frame.appendChild(E('div', null, '<span style="color:var(--color-text-subtle);font-size:13px">Preview area</span>'));
    const scrim = E('div', 'vp-scrim');
    const modal = E('div', 'vp-modal');
    modal.innerHTML = `<div class="m-head"><h3>Delete menu item?</h3><button class="m-close">${S.close}</button></div>
      <div class="m-body">This will permanently remove “Wagyu Beef Set” from your menu. Customers will no longer be able to order it. This action can’t be undone.</div>
      <div class="m-foot"><button class="vp-btn vp-btn--text vp-btn--md vp-c-secondary">Cancel</button><button class="vp-btn vp-btn--solid vp-btn--md vp-c-danger">Delete item</button></div>`;
    scrim.appendChild(modal);
    frame.appendChild(scrim);
    const close = () => scrim.classList.remove('is-open');
    opener.onclick = () => scrim.classList.add('is-open');
    scrim.onclick = e => { if (e.target === scrim) close(); };
    modal.querySelector('.m-close').onclick = close;
    modal.querySelector('.m-foot .vp-btn--text').onclick = close;
    modal.querySelector('.m-foot .vp-c-danger').onclick = close;
    host.appendChild(opener); host.appendChild(frame);
  }

  /* ===================== UPLOAD ===================== */
  function uploadDemo() {
    const host = $('#upload-demo'); if (!host) return;
    const img = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>';
    const file = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5"/></svg>';
    const spin = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 3a9 9 0 1 0 9 9"/></svg>';
    const THUMB = avatarURI(24);
    const bf = '<button class="vp-btn vp-btn--outlined vp-btn--sm vp-c-primary">Browse files</button>';
    const dzText = `<div class="dz-title">Drag &amp; drop or choose files to upload</div><div class="dz-sub">Max file size 1MB</div>`;

    function dropFx(dz) {
      dz.addEventListener('dragover', e => { e.preventDefault(); dz.classList.add('is-over'); });
      dz.addEventListener('dragleave', () => dz.classList.remove('is-over'));
      dz.addEventListener('drop', e => { e.preventDefault(); dz.classList.remove('is-over'); });
    }
    function uItem(name, opts) {
      opts = opts || {};
      const it = E('div', 'vp-upload-item' + (opts.error ? ' is-error' : ''));
      const ic = opts.thumb ? `<span class="ui-ic"><img src="${THUMB}"></span>` : `<span class="ui-ic">${file}</span>`;
      if (opts.uploading) {
        it.innerHTML = `<span class="ui-ic">${file}</span><div class="ui-body"><div class="ui-up-head"><span>Uploading</span><span class="pct">50% <span class="spin">${spin}</span></span></div><div class="vp-progress vp-progress--sm"><div class="bar" style="width:50%"></div></div><div class="ui-meta">160 MB of 400MB</div></div>`;
      } else {
        const tail = opts.error ? `<button class="ui-x">${S.close}</button>` : `<button class="vp-btn vp-btn--outlined vp-btn--sm vp-c-danger">Remove</button>`;
        it.innerHTML = `${ic}<div class="ui-body"><div class="ui-name">${name}</div>${opts.meta ? `<div class="ui-meta">${opts.meta}</div>` : ''}</div>${tail}`;
      }
      const x = it.querySelector('.ui-x'); if (x) x.onclick = () => it.remove();
      const rm = it.querySelector('.vp-c-danger'); if (rm) rm.onclick = () => it.remove();
      return it;
    }
    const block = (label) => { const h = E('h3', 'sg-subhead', label); h.style.marginTop = '24px'; return h; };

    /* ---- Vertical layout ---- */
    host.appendChild(block('Uploader · vertical'));
    const vrow = E('div'); vrow.style.cssText = 'display:flex;gap:24px;flex-wrap:wrap;align-items:flex-start';
    // single default
    const vDef = E('div', 'vp-dropzone'); vDef.style.width = '320px';
    vDef.innerHTML = `<span class="vp-up-feat">${img}</span>${dzText}${bf}`; dropFx(vDef);
    // single filled
    const vFill = E('div', 'vp-dropzone'); vFill.style.width = '320px';
    vFill.innerHTML = `<div class="vp-dz-filled"><img class="thumb" src="${THUMB}"><div class="fname">Food basket.png</div><div class="actions"><button class="vp-btn vp-btn--outlined vp-btn--sm vp-c-danger">Remove</button><button class="vp-btn vp-btn--outlined vp-btn--sm vp-c-primary">Change</button></div></div>`;
    vrow.appendChild(vDef); vrow.appendChild(vFill); host.appendChild(vrow);
    // multiple
    host.appendChild(block('Uploader · multiple + file list'));
    const mwrap = E('div'); mwrap.style.maxWidth = '420px';
    const vMul = E('div', 'vp-dropzone'); vMul.innerHTML = `<span class="vp-up-feat">${img}</span>${dzText}${bf}`; dropFx(vMul);
    mwrap.appendChild(vMul);
    const list = E('div', 'vp-upload-list'); list.style.marginTop = '12px';
    list.appendChild(uItem('Food basket.png', { thumb: true }));
    list.appendChild(uItem('', { uploading: true }));
    list.appendChild(uItem('logo-old.gif', { meta: 'Unsupported file type', error: true }));
    mwrap.appendChild(list); host.appendChild(mwrap);

    /* ---- Horizontal layout ---- */
    host.appendChild(block('Uploader · horizontal (compact)'));
    const hDef = E('div', 'vp-dropzone vp-dz--h'); hDef.style.maxWidth = '520px';
    hDef.innerHTML = `<span class="vp-up-feat">${img}</span><div class="dz-body">${dzText}</div><div class="dz-tail">${bf}</div>`; dropFx(hDef);
    host.appendChild(hDef);
    const hFill = E('div', 'vp-dropzone vp-dz--h'); hFill.style.cssText = 'max-width:520px;margin-top:12px';
    hFill.innerHTML = `<span class="ui-ic" style="width:36px;height:36px;border-radius:8px;overflow:hidden;flex:none"><img src="${THUMB}" style="width:100%;height:100%;object-fit:cover"></span><div class="dz-body"><div class="dz-title" style="font-weight:600">Food basket.png</div></div><div class="dz-tail"><button class="vp-btn vp-btn--outlined vp-btn--sm vp-c-danger">Remove</button><button class="vp-btn vp-btn--outlined vp-btn--sm vp-c-primary">Change</button></div>`;
    host.appendChild(hFill);

    /* ---- Upload Item states ---- */
    host.appendChild(block('Upload item · states'));
    const ilist = E('div', 'vp-upload-list');
    ilist.appendChild(uItem('', { uploading: true }));
    ilist.appendChild(uItem('Food basket.png', { thumb: true }));
    host.appendChild(ilist);

    /* ---- Featured icons ---- */
    host.appendChild(block('Featured icon'));
    const frow = E('div', 'spec-row'); frow.style.gap = '28px';
    [['Image · default', `<span class="vp-up-feat">${img}</span>`], ['Image · filled', `<span class="vp-up-feat" style="background:transparent;padding:0"><img src="${THUMB}" style="width:48px;height:48px;border-radius:9999px;object-fit:cover"></span>`], ['File · default', `<span class="vp-up-feat vp-up-feat--file">${file}</span>`], ['File · filled', `<span class="vp-up-feat vp-up-feat--file" style="color:var(--color-icon-default)">${file}</span>`]].forEach(([l, h]) => {
      const c = E('div', 'spec-cell'); c.innerHTML = h; c.appendChild(E('span', 'spec-lbl', l)); frow.appendChild(c);
    });
    host.appendChild(frow);
  }

  /* ===================== DATE PICKER ===================== */
  function datePicker() {
    const host = $('#datepicker-demo'); if (!host) return;
    const wd = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
    const cal = E('div', 'vp-calendar');
    cal.innerHTML = `<div class="vp-cal-head"><span class="m">April 2026</span><span class="nav-group"><button class="vp-cal-nav">${S.chevL}</button><button class="vp-cal-nav">${S.chevR}</button></span></div>`;
    const grid = E('div', 'vp-cal-grid');
    wd.forEach(d => grid.appendChild(E('div', 'wd', d)));
    // April 2026 starts Wednesday — 2 leading muted days (Mar 30,31), 30 days, trailing muted
    const lead = [30, 31];
    const events = { 7: 1, 11: 1, 16: 1 };
    lead.forEach(d => grid.appendChild(E('button', 'vp-cal-day muted', String(d))));
    for (let day = 1; day <= 30; day++) {
      let cls = 'vp-cal-day';
      if (day === 16) cls += ' today';
      if (day >= 21 && day <= 25) cls += ' in-range';
      if (day === 21) cls += ' selected range-start';
      if (day === 25) cls += ' selected range-end';
      const b = E('button', cls, String(day));
      if (events[day]) b.appendChild(E('span', 'dot', ''));
      grid.appendChild(b);
    }
    for (let d = 1; d <= 5; d++) grid.appendChild(E('button', 'vp-cal-day muted', String(d)));
    cal.appendChild(grid);
    host.appendChild(cal);

    // single-select example
    const cal2 = E('div', 'vp-calendar');
    cal2.innerHTML = `<div class="vp-cal-head"><span class="m">April 2026</span><span class="nav-group"><button class="vp-cal-nav">${S.chevL}</button><button class="vp-cal-nav">${S.chevR}</button></span></div>`;
    const g2 = E('div', 'vp-cal-grid');
    wd.forEach(d => g2.appendChild(E('div', 'wd', d)));
    lead.forEach(d => g2.appendChild(E('button', 'vp-cal-day muted', String(d))));
    let selected = 16;
    const cells = {};
    for (let day = 1; day <= 30; day++) {
      const b = E('button', 'vp-cal-day' + (day === selected ? ' selected' : ''), String(day));
      if (events[day]) b.appendChild(E('span', 'dot', ''));
      b.onclick = () => { if (cells[selected]) cells[selected].classList.remove('selected'); selected = day; b.classList.add('selected'); };
      cells[day] = b; g2.appendChild(b);
    }
    for (let d = 1; d <= 5; d++) g2.appendChild(E('button', 'vp-cal-day muted', String(d)));
    cal2.appendChild(g2);
    const wrap = E('div'); wrap.style.cssText = 'display:flex;gap:32px;flex-wrap:wrap;align-items:flex-start';
    host.innerHTML = '';
    const c1 = E('div'); c1.appendChild(E('div', 'spec-lbl', 'Range selection · today + events')); c1.lastChild.style.marginBottom = '10px'; c1.appendChild(cal);
    const c2 = E('div'); c2.appendChild(E('div', 'spec-lbl', 'Single select · click a day')); c2.lastChild.style.marginBottom = '10px'; c2.appendChild(cal2);
    wrap.appendChild(c1); wrap.appendChild(c2); host.appendChild(wrap);
  }

  function boot() {
    alertPlayground(); alertSpecimens(); tableDemo(); navigation();
    expandedRail(); modalDemo(); uploadDemo(); datePicker();
    headerNav();
  }

  /* ===================== HEADER NAVIGATION ===================== */
  function headerNav() {
    const host = $('#headernav-demo'); if (!host) return;
    const burger = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>';
    const sparkle = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.6 5.4L19 9l-5.4 1.6L12 16l-1.6-5.4L5 9l5.4-1.6z"/></svg>';
    const st = { variant: 'desktop', avatar: true, action: true, desc: true };
    const stage = E('div', 'pg-stage'); stage.style.padding = '24px'; stage.style.alignItems = 'stretch';
    const ctrls = E('div', 'pg-ctrls');
    const WIDTHS = { desktop: '100%', tablet: '768px', mobile: '375px' };
    function render() {
      stage.innerHTML = '';
      const frame = E('div');
      frame.style.cssText = `width:${WIDTHS[st.variant]};max-width:100%;margin:0 auto`;
      const cls = `vp-headernav vp-headernav--${st.variant}` + (st.avatar ? '' : ' hn-no-avatar') + (st.action ? '' : ' hn-no-action') + (st.desc ? '' : ' hn-no-desc');
      const h = E('div', cls);
      const btnSize = st.variant === 'mobile' ? 'sm' : 'md';
      const avSize = st.variant === 'mobile' ? 'md' : 'lg';
      h.innerHTML = `
        <div class="hn-left">
          <span class="hn-burger">${burger}</span>
          <div class="hn-titles">
            <span class="hn-title">Navigation title</span>
            <span class="hn-desc">Description</span>
          </div>
        </div>
        <div class="hn-right">
          <button class="hn-action vp-btn vp-btn--outlined vp-btn--${btnSize} vp-c-secondary"><span class="vp-ico">${sparkle}</span><span>See what's new</span></button>
          <span class="hn-avatar vp-avatar vp-avatar--${avSize} vp-avatar--round"><img src="${avatarURI(8)}"></span>
        </div>`;
      frame.appendChild(h);
      stage.appendChild(frame);
    }
    function seg2(label, opts, cur, pick, fmt) { const w = E('div', 'pg-ctrl'); w.appendChild(E('label', null, label)); const s = E('div', 'sg-seg'); opts.forEach(o => { const b = E('button', o === cur ? 'is-on' : null, fmt ? fmt(o) : o); b.onclick = () => { s.querySelectorAll('button').forEach(x => x.classList.remove('is-on')); b.classList.add('is-on'); pick(o); }; s.appendChild(b); }); w.appendChild(s); return w; }
    ctrls.appendChild(seg2('Variant', ['desktop', 'tablet', 'mobile'], st.variant, v => { st.variant = v; render(); }, cap));
    ctrls.appendChild(seg2('Avatar', ['show', 'hide'], 'show', v => { st.avatar = v === 'show'; render(); }, cap));
    ctrls.appendChild(seg2('Action button', ['show', 'hide'], 'show', v => { st.action = v === 'show'; render(); }, cap));
    ctrls.appendChild(seg2('Description', ['show', 'hide'], 'show', v => { st.desc = v === 'show'; render(); }, cap));
    const pg = E('div', 'pg'); pg.appendChild(stage); pg.appendChild(ctrls);
    host.appendChild(pg);
    render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
