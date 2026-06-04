/* ============================================================================
   PRODUCT — KPI widgets, banners, assembled dashboard
   ============================================================================ */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const E = (t, c, h) => { const n = document.createElement(t); if (c) n.className = c; if (h != null) n.innerHTML = h; return n; };
  const NS = 'http://www.w3.org/2000/svg';
  const N = (t, a) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); return n; };
  const C = { brand: '#7d00d4', brand4: '#9900ff', brand6: '#6300a8', green: '#22a958', red: '#df1d17' };
  const S = {
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 14l3-4 3 3 4-6"/></svg>',
    coin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5a2.5 2 0 015 0c0 2-5 1-5 3a2.5 2 0 005 0" stroke-linecap="round"/></svg>',
    dish: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M3 14h18M5 14a7 7 0 0114 0M12 4v3M2 19h20"/></svg>',
    person: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.7-5.1 4.6 1.4 6.8L12 17.8 5.9 20.4l1.4-6.8L2.2 9l6.9-.7L12 2z"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L19 5M9 5h10v10"/></svg>',
    kebab: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="19" r="1.6"/></svg>',
    arrowR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11 2L9 7l-5 1 4 4-1 6 5-3 5 3-1-6 4-4-5-1z" opacity=".0"/></svg>',
  };

  function sparkline(color, up) {
    const W = 110, H = 46;
    const vals = up ? [18, 22, 16, 26, 20, 30, 24, 38, 44] : [40, 34, 38, 28, 32, 22, 26, 18, 12];
    const max = 48, min = 8;
    const pts = vals.map((v, i) => [i / (vals.length - 1) * W, H - ((v - min) / (max - min)) * (H - 6) - 3]);
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += ` C ${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`;
    }
    const svg = N('svg', { viewBox: `0 0 ${W} ${H}`, class: 'spark' });
    const gid = 'sp' + Math.random().toString(36).slice(2, 7);
    const g = N('linearGradient', { id: gid, x1: 0, y1: 0, x2: 0, y2: 1 });
    g.appendChild(N('stop', { offset: 0, 'stop-color': color, 'stop-opacity': 0.25 }));
    g.appendChild(N('stop', { offset: 1, 'stop-color': color, 'stop-opacity': 0 }));
    const defs = N('defs'); defs.appendChild(g); svg.appendChild(defs);
    svg.appendChild(N('path', { d: `${d} L ${W} ${H} L 0 ${H} Z`, fill: `url(#${gid})` }));
    svg.appendChild(N('path', { d, fill: 'none', stroke: color, 'stroke-width': 2.2, 'stroke-linecap': 'round' }));
    return svg;
  }

  function deltaEl(up, val, suffix) {
    const d = E('span', 'kpi-delta ' + (up ? 'up' : 'down'));
    d.innerHTML = `<span class="tic">${S.up}</span><span class="v">${val}</span><span class="muted">${suffix}</span>`;
    if (!up) d.querySelector('.tic svg').style.transform = 'rotate(90deg)';
    return d;
  }

  /* ---- widget builders ---- */
  function wRevenue() {
    const c = E('div', 'vp-kpi');
    c.innerHTML = `<div class="kpi-head"><span class="kpi-ic">${S.chart}</span><span class="kpi-title">Revenue today</span><span class="kpi-spacer"></span><span class="vp-badge vp-badge--filled vp-badge--sm vp-bc-primary">Live</span><span class="kpi-kebab">${S.kebab}</span></div>`;
    c.appendChild(E('div', 'kpi-value', 'AED 450,000'));
    const d = E('span', 'kpi-delta up'); d.innerHTML = `<span class="v">+10.5%</span><span class="muted">from last week</span>`;
    c.appendChild(d);
    const sp = sparkline(C.green, true); sp.classList.add('spark--wide');
    c.appendChild(sp); return c;
  }
  function wTotal() {
    const c = E('div', 'vp-kpi');
    c.innerHTML = `<div class="kpi-head"><span class="kpi-ic" style="background:var(--color-surface-warning);color:var(--color-amber-700)">${S.coin}</span><span class="kpi-title">Total revenue</span></div>`;
    c.appendChild(E('div', 'kpi-value lg', '$248,560'));
    c.appendChild(deltaEl(true, '4.5%', 'vs last period'));
    return c;
  }
  function wMargin() {
    const c = E('div', 'vp-kpi');
    c.innerHTML = `<div class="kpi-head" style="flex-direction:column;align-items:flex-start;gap:2px"><span class="kpi-title">Main dishes</span><span class="kpi-sub">42 items</span></div>`;
    c.appendChild(E('div', 'kpi-value lg', '$98.5k'));
    c.appendChild(deltaEl(true, '32%', 'margin'));
    return c;
  }
  function wProgress() {
    const c = E('div', 'vp-kpi');
    c.innerHTML = `<div class="kpi-head"><span class="kpi-ic">${S.person}</span><span style="line-height:1.2"><span class="kpi-title" style="display:block">Loyal Regulars</span><span class="kpi-sub">13+ visits, highest LTV</span></span></div>`;
    const body = E('div');
    body.innerHTML = `<div class="vp-prog-row"><span class="lbl">% of Customers</span><span class="pct">50%</span></div>
      <div class="vp-prog"><div class="fill" style="width:50%;background:var(--color-surface-primary)"></div></div>
      <div class="vp-prog-row"><span class="lbl">% of revenue</span><span class="pct">70%</span></div>
      <div class="vp-prog green"><div class="fill" style="width:70%;background:var(--color-surface-success-bold)"></div></div>`;
    c.appendChild(body); return c;
  }
  function wScore() {
    const c = E('div', 'vp-kpi');
    const row = E('div', 'kpi-row');
    const left = E('div');
    left.appendChild(E('div', 'kpi-value lg', '4.8'));
    left.appendChild(E('div', 'kpi-sub', 'Avg satisfaction'));
    row.appendChild(left); row.appendChild(sparkline(C.green, true));
    c.appendChild(row); return c;
  }
  function wOrders() {
    const c = E('div', 'vp-kpi');
    c.innerHTML = `<div class="kpi-head"><span class="kpi-ic" style="background:var(--color-surface-secondary);color:var(--color-brand-500)">${S.dish}</span><span class="kpi-title">Orders today</span></div>`;
    c.appendChild(E('div', 'kpi-value lg', '1,284'));
    c.appendChild(deltaEl(false, '2.1%', 'vs yesterday'));
    return c;
  }

  function kpiSpecimens() {
    const grid = $('#kpi-grid');
    [wRevenue, wTotal, wMargin, wProgress, wScore, wOrders].forEach(fn => grid.appendChild(fn()));
  }

  /* ---- banners ---- */
  function banner() {
    const b = E('div', 'vp-banner'); b.style.maxWidth = '640px';
    b.innerHTML = `<div class="bn-head">
        <div><div class="bn-title">Increase Repeat Visit Rate</div>
        <div class="bn-meta">Current: <b>35%</b> ${S.arrowR} Target: <b>45%</b></div></div>
        <span class="bn-pill">+$28,000/month</span>
      </div>
      <div class="bn-progress"><div class="fill" style="width:35%"></div></div>
      <div class="bn-chips">
        <span class="bn-chip">Launch loyalty program</span>
        <span class="bn-chip">Send win-back offers</span>
        <span class="bn-chip">Enable push notifications</span>
      </div>`;
    $('#banner-demo').appendChild(b);
  }
  function infoBanner() {
    const b = E('div', 'vp-info-banner'); b.style.maxWidth = '640px';
    b.innerHTML = `<span class="ib-ic">${S.star}</span>
      <div><h4>Unlock AI menu insights</h4><p>See which dishes drive the most repeat visits — free this month.</p></div>
      <span class="ib-spacer"></span>
      <button class="vp-btn vp-btn--solid vp-btn--md vp-c-secondary" style="background:#fff;color:var(--color-brand-600)">Try now</button>`;
    $('#info-banner-demo').appendChild(b);
  }

  /* ---- assembled dashboard ---- */
  function dashboard() {
    const host = $('#dashboard-demo');
    const wrap = E('div'); wrap.style.cssText = 'background:var(--color-surface-page);border:1px solid var(--color-border-default);border-radius:var(--radius-xl);padding:24px;';
    wrap.appendChild(E('div', null, '<div style="font-family:var(--font-family-heading);font-size:20px;font-weight:700;margin-bottom:4px">Good morning, Bella Forno</div><div style="color:var(--color-text-subtle);font-size:14px;margin-bottom:20px">Here\u2019s how your restaurant is performing today.</div>'));
    const g = E('div'); g.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-bottom:20px';
    g.appendChild(wRevenue()); g.appendChild(wTotal()); g.appendChild(wOrders());
    wrap.appendChild(g);
    const b = E('div', 'vp-banner');
    b.innerHTML = `<div class="bn-head"><div><div class="bn-title">Increase Repeat Visit Rate</div><div class="bn-meta">Current: <b>35%</b> ${S.arrowR} Target: <b>45%</b></div></div><span class="bn-pill">+$28,000/month</span></div><div class="bn-progress"><div class="fill" style="width:35%"></div></div><div class="bn-chips"><span class="bn-chip">Launch loyalty program</span><span class="bn-chip">Send win-back offers</span></div>`;
    wrap.appendChild(b);
    host.appendChild(wrap);
    // responsive grid collapse
    const mq = window.matchMedia('(max-width: 760px)');
    const apply = () => g.style.gridTemplateColumns = mq.matches ? '1fr' : 'repeat(3,1fr)';
    mq.addEventListener('change', apply); apply();
  }

  function boot() { kpiSpecimens(); banner(); infoBanner(); dashboard(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
