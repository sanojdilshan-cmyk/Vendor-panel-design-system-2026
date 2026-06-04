/* ============================================================================
   MOLECULES — playgrounds + interactive specimens
   ============================================================================ */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const E = (t, c, h) => { const n = document.createElement(t); if (c) n.className = c; if (h != null) n.innerHTML = h; return n; };
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const SVG = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/></svg>',
    chevDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    chevR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    chevL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
    tick: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 7 19.4a1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0-1.1-2.7H1a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 2.6 7a1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H7a1.6 1.6 0 0 0 1-1.5V1a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V7a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/></svg>',
  };

  function segControl(label, opts, current, onPick, fmt) {
    const wrap = E('div', 'pg-ctrl'); wrap.appendChild(E('label', null, label));
    const s = E('div', 'sg-seg');
    opts.forEach(o => { const b = E('button', o === current ? 'is-on' : null, fmt ? fmt(o) : o);
      b.onclick = () => { s.querySelectorAll('button').forEach(x => x.classList.remove('is-on')); b.classList.add('is-on'); onPick(o); }; s.appendChild(b); });
    wrap.appendChild(s); return wrap;
  }

  /* ===================== INPUT PLAYGROUND ===================== */
  function inputPlayground() {
    const host = $('#input-playground');
    const st = { size: 'md', state: 'default', icon: false };
    const stage = E('div', 'pg-stage'); const ctrls = E('div', 'pg-ctrls');
    function render() {
      stage.innerHTML = '';
      const f = E('div', 'vp-field' + (st.state === 'error' ? ' vp-field--error' : st.state === 'disabled' ? ' vp-field--disabled' : ''));
      f.appendChild(E('label', null, 'Label'));
      const box = E('div', `vp-input vp-input--${st.size}`);
      if (st.icon) box.appendChild(E('span', 'vp-ico', SVG.search));
      const inp = E('input'); inp.placeholder = 'Placeholder text';
      if (st.state === 'filled') inp.value = 'orders@bellaforno.com';
      if (st.state === 'disabled') inp.disabled = true;
      box.appendChild(inp);
      f.appendChild(box);
      f.appendChild(E('div', 'helper', st.state === 'error' ? 'This field is required.' : 'Helper text for guidance.'));
      stage.appendChild(f);
      if (st.state === 'focus') setTimeout(() => inp.focus(), 0);
    }
    ctrls.appendChild(segControl('Size', ['sm', 'md'], st.size, v => { st.size = v; render(); }, s => s.toUpperCase()));
    ctrls.appendChild(segControl('State', ['default', 'focus', 'filled', 'error', 'disabled'], st.state, v => { st.state = v; render(); }, cap));
    ctrls.appendChild(segControl('Leading icon', ['off', 'on'], 'off', v => { st.icon = v === 'on'; render(); }, cap));
    const pg = E('div', 'pg'); pg.appendChild(stage); pg.appendChild(ctrls);
    host.appendChild(pg);
    render();
  }

  function inputSpecimens() {
    const host = $('#input-specimens');
    host.appendChild(E('h3', 'sg-subhead', 'Textarea'));
    const f = E('div', 'vp-field'); f.style.maxWidth = '420px';
    f.appendChild(E('label', null, 'Notes'));
    const box = E('div', 'vp-input vp-textarea');
    const ta = E('textarea'); ta.placeholder = 'Write a note for this merchant…';
    box.appendChild(ta); f.appendChild(box);
    f.appendChild(E('div', 'helper', 'Up to 500 characters.'));
    host.appendChild(f);
  }

  /* ===================== SELECT ===================== */
  function selectDemo() {
    const host = $('#select-demo');
    const opts = ['All transactions', 'Settled', 'Pending', 'Refunded', 'Disputed'];
    let value = null;
    const wrap = E('div', 'vp-select'); wrap.style.maxWidth = '320px';
    const box = E('div', 'vp-input vp-input--md');
    const val = E('span', 'value placeholder', 'Select status');
    const chev = E('span', 'vp-ico chev', SVG.chevDown);
    box.appendChild(val); box.appendChild(chev);
    const menu = E('div', 'vp-menu');
    opts.forEach(o => {
      const it = E('div', 'vp-menu-item', `<span>${o}</span><span class="tick">${SVG.tick}</span>`);
      it.onclick = (e) => { e.stopPropagation(); value = o; val.textContent = o; val.classList.remove('placeholder');
        menu.querySelectorAll('.vp-menu-item').forEach(m => m.classList.remove('is-selected')); it.classList.add('is-selected');
        wrap.classList.remove('is-open'); };
      menu.appendChild(it);
    });
    box.onclick = () => wrap.classList.toggle('is-open');
    document.addEventListener('click', e => { if (!wrap.contains(e.target)) wrap.classList.remove('is-open'); });
    wrap.appendChild(box); wrap.appendChild(menu);
    host.appendChild(wrap);
  }

  /* ===================== TABS ===================== */
  function tabsPlayground() {
    const host = $('#tabs-playground');
    const st = { type: 'line', size: 'md', orient: 'horizontal' };
    const stage = E('div', 'pg-stage'); const ctrls = E('div', 'pg-ctrls');
    const items = ['Summary', 'Transactions', 'Orders', 'History', 'Payments'];
    function render() {
      stage.innerHTML = '';
      const cls = `vp-tabs vp-tabs--${st.type} vp-tabs--${st.size}` + (st.orient === 'vertical' ? ' vp-tabs--vertical' : '');
      const tabs = E('div', cls);
      items.forEach((label, i) => {
        const t = E('button', 'vp-tab' + (i === 0 ? ' is-active' : ''), label);
        t.onclick = () => { tabs.querySelectorAll('.vp-tab').forEach(x => x.classList.remove('is-active')); t.classList.add('is-active'); };
        tabs.appendChild(t);
      });
      stage.appendChild(tabs);
    }
    ctrls.appendChild(segControl('Type', ['line', 'shadow'], st.type, v => { st.type = v; if (v === 'shadow') st.orient = 'horizontal'; render(); }, cap));
    ctrls.appendChild(segControl('Size', ['sm', 'md', 'lg'], st.size, v => { st.size = v; render(); }, s => s.toUpperCase()));
    ctrls.appendChild(segControl('Orientation', ['horizontal', 'vertical'], st.orient, v => { st.orient = v; render(); }, cap));
    const pg = E('div', 'pg'); pg.appendChild(stage); pg.appendChild(ctrls);
    host.appendChild(pg);
    render();
  }

  /* ===================== TOOLTIP ===================== */
  function tooltips() {
    const host = $('#tooltip-specimens');
    const row = E('div', 'spec-row'); row.style.gap = '40px'; row.style.padding = '24px 0';
    [['top', 'Top'], ['bottom', 'Bottom'], ['left', 'Left'], ['right', 'Right']].forEach(([pos, label]) => {
      const cell = E('div', 'spec-cell');
      const w = E('span', 'vp-tip-wrap is-open');
      w.appendChild(E('button', 'vp-btn vp-btn--outlined vp-btn--md vp-c-primary', 'Hover me'));
      w.appendChild(E('span', `vp-tip vp-tip--${pos}`, 'Tooltip · ' + label));
      cell.appendChild(w); cell.appendChild(E('span', 'spec-lbl', label));
      row.appendChild(cell);
    });
    host.appendChild(row);
  }

  /* ===================== BREADCRUMB ===================== */
  function breadcrumb() {
    const host = $('#breadcrumb-specimens');
    const bc = E('nav', 'vp-breadcrumb');
    const crumbs = ['Dashboard', 'Merchants', 'Bella Forno'];
    crumbs.forEach((c, i) => {
      if (i < crumbs.length - 1) { const a = E('a'); a.href = '#'; a.textContent = c; bc.appendChild(a); bc.appendChild(E('span', 'sep', SVG.chevR)); }
      else bc.appendChild(E('span', 'current', c));
    });
    host.appendChild(bc);
  }

  /* ===================== PAGINATION ===================== */
  function pagination() {
    const host = $('#pagination-specimens');
    let page = 1; const total = 5;
    const wrap = E('div', 'vp-pagination');
    const rows = E('div', 'rows', 'Rows per page: <b>10</b>');
    const range = E('span', 'range', '1–10 of 48');
    const pages = E('div', 'vp-pg-pages');
    const prev = E('button', 'vp-pg-btn', SVG.chevL);
    const next = E('button', 'vp-pg-btn', SVG.chevR);
    function paint() {
      pages.innerHTML = '';
      for (let i = 1; i <= total; i++) { const p = E('button', 'vp-pg-page' + (i === page ? ' is-active' : ''), String(i));
        p.onclick = () => { page = i; paint(); }; pages.appendChild(p); }
      prev.disabled = page === 1; next.disabled = page === total;
      range.textContent = `${(page - 1) * 10 + 1}–${page * 10} of 48`;
    }
    prev.onclick = () => { if (page > 1) { page--; paint(); } };
    next.onclick = () => { if (page < total) { page++; paint(); } };
    wrap.appendChild(rows); wrap.appendChild(range); wrap.appendChild(prev); wrap.appendChild(pages); wrap.appendChild(next);
    host.appendChild(wrap); paint();
  }

  /* ===================== BUTTON GROUP ===================== */
  function buttonGroup() {
    const host = $('#button-group-specimens'); if (!host) return;
    const items = ['Day', 'Week', 'Month'];
    const st = { variant: 'solid', size: 'md', orient: 'horizontal' };
    const stage = E('div'); stage.style.cssText = 'background:var(--color-surface-default);border:1px solid var(--color-border-default);border-radius:var(--radius-card);padding:32px;display:grid;place-items:center;min-height:160px';
    const ctrls = E('div'); ctrls.style.cssText = 'display:flex;flex-wrap:wrap;gap:16px;margin-bottom:16px';
    function render() {
      stage.innerHTML = '';
      const g = E('div', `vp-bg vp-bg--${st.variant} vp-bg--${st.size} vp-bg--${st.orient}`);
      items.forEach((l, i) => {
        const it = E('button', 'vp-bg-item' + (i === 1 ? ' is-selected' : ''), l);
        it.onclick = () => { g.querySelectorAll('.vp-bg-item').forEach(x => x.classList.remove('is-selected')); it.classList.add('is-selected'); };
        g.appendChild(it);
      });
      stage.appendChild(g);
    }
    function seg2(label, opts, cur, pick, fmt) { const w = E('div', 'pg-ctrl'); w.appendChild(E('label', null, label)); const s = E('div', 'sg-seg'); opts.forEach(o => { const b = E('button', o === cur ? 'is-on' : null, fmt ? fmt(o) : o); b.onclick = () => { s.querySelectorAll('button').forEach(x => x.classList.remove('is-on')); b.classList.add('is-on'); pick(o); }; s.appendChild(b); }); w.appendChild(s); return w; }
    ctrls.appendChild(seg2('Variant', ['solid', 'outlined', 'inherit'], st.variant, v => { st.variant = v; render(); }, cap));
    ctrls.appendChild(seg2('Size', ['sm', 'md', 'lg'], st.size, v => { st.size = v; render(); }, s => s.toUpperCase()));
    ctrls.appendChild(seg2('Orientation', ['horizontal', 'vertical'], st.orient, v => { st.orient = v; render(); }, cap));
    host.appendChild(ctrls); host.appendChild(stage); render();

    // specimen matrix: each variant horizontal MD
    const matrix = E('div'); matrix.style.cssText = 'display:flex;flex-direction:column;gap:18px;margin-top:24px';
    [['solid', 'Solid'], ['outlined', 'Outlined'], ['inherit', 'Inherit · neutral']].forEach(([v, lbl]) => {
      const row = E('div'); row.appendChild(E('div', 'spec-lbl', lbl)); row.lastChild.style.marginBottom = '8px';
      const g = E('div', `vp-bg vp-bg--${v} vp-bg--md vp-bg--horizontal`);
      ['Overview', 'Transactions', 'Settlements'].forEach((l, i) => g.appendChild(E('button', 'vp-bg-item' + (i === 0 ? ' is-selected' : ''), l)));
      row.appendChild(g); matrix.appendChild(row);
    });
    host.appendChild(matrix);

    // segmented toggle
    host.appendChild(E('h3', 'sg-subhead', 'Segmented toggle'));
    const seg = E('div', 'vp-segment');
    ['Overview', 'Transactions', 'Settlements'].forEach((l, i) => {
      const b = E('button', i === 0 ? 'is-active' : null, l);
      b.onclick = () => { seg.querySelectorAll('button').forEach(x => x.classList.remove('is-active')); b.classList.add('is-active'); };
      seg.appendChild(b);
    });
    host.appendChild(seg);
  }

  /* ===================== ACCORDION ===================== */
  function accordion() {
    const host = $('#accordion-specimens'); if (!host) return;
    const data = [
      ['How are settlements calculated?', 'Settlements aggregate all captured transactions in the period, minus refunds and processing fees, paid out on your configured schedule.'],
      ['Can I customise payout frequency?', 'Yes — choose daily, weekly or monthly under Settings → Payments. Changes apply from the next cycle.'],
      ['What happens to disputed charges?', 'Disputed amounts are held in escrow until resolved. You\u2019ll see them flagged in the Transactions table with a Disputed badge.'],
    ];
    const acc = E('div', 'vp-accordion');
    data.forEach(([q, a], i) => {
      const item = E('div', 'vp-acc-item' + (i === 0 ? ' is-open' : ''));
      const trig = E('button', 'vp-acc-trigger', `<span>${q}</span><span class="chev">${SVG.chevDown}</span>`);
      const panel = E('div', 'vp-acc-panel'); panel.appendChild(E('div', 'inner', a));
      trig.onclick = () => item.classList.toggle('is-open');
      item.appendChild(trig); item.appendChild(panel); acc.appendChild(item);
    });
    host.appendChild(acc);
  }

  function boot() {
    inputPlayground(); inputSpecimens(); selectDemo();
    tabsPlayground(); tooltips(); breadcrumb(); pagination();
    buttonGroup(); accordion();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
