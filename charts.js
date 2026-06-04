/* ============================================================================
   CHARTS — data-driven SVG specimens (bar, area, line, donut, heatmap, treemap)
   ============================================================================ */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const E = (t, c, h) => { const n = document.createElement(t); if (c) n.className = c; if (h != null) n.innerHTML = h; return n; };
  const NS = 'http://www.w3.org/2000/svg';
  const N = (t, a) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); return n; };
  const C = { brand: '#7d00d4', brand4: '#9900ff', brand3: '#b340ff', brand6: '#6300a8', brand50: '#f5ebfc', green: '#22a958', blue: '#06aed4', amber: '#e38100' };

  function defsHatch(svg, id, color) {
    const defs = N('defs');
    const p = N('pattern', { id, patternUnits: 'userSpaceOnUse', width: 7, height: 7, patternTransform: 'rotate(45)' });
    p.appendChild(N('rect', { width: 7, height: 7, fill: C.brand50 }));
    p.appendChild(N('line', { x1: 0, y1: 0, x2: 0, y2: 7, stroke: color, 'stroke-width': 3, opacity: 0.55 }));
    defs.appendChild(p);
    const lg = N('linearGradient', { id: id + '-g', x1: 0, y1: 0, x2: 0, y2: 1 });
    lg.appendChild(N('stop', { offset: 0, 'stop-color': C.brand3 }));
    lg.appendChild(N('stop', { offset: 1, 'stop-color': C.brand6 }));
    defs.appendChild(lg);
    svg.appendChild(defs);
  }

  // tooltip helper bound to a position:relative card
  function tipFor(card) {
    const tip = E('div', 'ch-tip'); card.style.position = 'relative'; card.appendChild(tip);
    return {
      show(x, y, html) { tip.innerHTML = html; tip.style.left = x + 'px'; tip.style.top = y + 'px'; tip.style.opacity = '1'; },
      hide() { tip.style.opacity = '0'; },
    };
  }

  function smoothPath(pts) {
    if (pts.length < 2) return '';
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
      const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += ` C ${c1x} ${c1y} ${c2x} ${c2y} ${p2[0]} ${p2[1]}`;
    }
    return d;
  }

  /* ===================== VERTICAL BAR ===================== */
  function verticalBar(card) {
    const W = 560, H = 320, padL = 48, padB = 44, padT = 24, padR = 12;
    const data = [
      { l: ['Cheesy', 'pasta'], v: 14 }, { l: ['Ramen', 'noodles'], v: 33 },
      { l: ['Garlic', 'pasta'], v: 52, active: true }, { l: ['Spicy', 'noodles'], v: 38 },
      { l: ['Matcha', 'cream'], v: 22 }, { l: ['Lava', 'cake'], v: 12 },
    ];
    const max = 60, ticks = [10, 15, 23, 40, 55];
    const svg = N('svg', { viewBox: `0 0 ${W} ${H}` });
    defsHatch(svg, 'vbar', C.brand3);
    const plotH = H - padB - padT, plotW = W - padL - padR;
    const y = v => padT + plotH - (v / max) * plotH;
    ticks.forEach(t => {
      svg.appendChild(N('line', { x1: padL, y1: y(t), x2: W - padR, y2: y(t), class: 'ch-grid' }));
      const tx = N('text', { x: padL - 10, y: y(t) + 4, 'text-anchor': 'end', class: 'ch-axis' }); tx.textContent = '$' + t + 'k'; svg.appendChild(tx);
    });
    const bw = plotW / data.length, barW = 46;
    const tip = tipFor(card);
    data.forEach((d, i) => {
      const cx = padL + bw * i + bw / 2;
      const bh = (d.v / max) * plotH;
      const by = padT + plotH - bh;
      const r = N('rect', { x: cx - barW / 2, y: by, width: barW, height: bh, rx: 8,
        fill: d.active ? 'url(#vbar-g)' : 'url(#vbar)', stroke: d.active ? 'none' : C.brand3, 'stroke-opacity': 0.25 });
      r.style.cursor = 'pointer'; r.style.transition = 'opacity .15s';
      r.onmouseenter = () => { r.style.opacity = '0.85'; const rect = card.getBoundingClientRect(); tip.show(cx / W * card.querySelector('svg').clientWidth, by / H * card.querySelector('svg').clientHeight, `<span class="lbl">Earning</span><b>$${(d.v * 1000).toLocaleString()}</b>`); };
      r.onmouseleave = () => { r.style.opacity = '1'; tip.hide(); };
      svg.appendChild(r);
      const tx = N('text', { x: cx, y: H - padB + 18, 'text-anchor': 'middle', class: 'ch-axis' });
      d.l.forEach((line, k) => { const ts = N('tspan', { x: cx, dy: k === 0 ? 0 : 13 }); ts.textContent = line; tx.appendChild(ts); });
      svg.appendChild(tx);
    });
    card.appendChild(svg);
  }

  /* ===================== HORIZONTAL BAR ===================== */
  function horizontalBar(card) {
    const W = 560, H = 300, padL = 96, padR = 24, padT = 12, padB = 36;
    const data = [['Main Dishes', 58], ['Appetizers', 38], ['Beverages', 22], ['Desserts', 30], ['Side Dishes', 64]];
    const max = 70, ticks = [10, 20, 30, 40, 50, 60];
    const svg = N('svg', { viewBox: `0 0 ${W} ${H}` });
    defsHatch(svg, 'hbar', C.brand3);
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const x = v => padL + (v / max) * plotW;
    ticks.forEach(t => { svg.appendChild(N('line', { x1: x(t), y1: padT, x2: x(t), y2: padT + plotH, class: 'ch-grid' }));
      const tx = N('text', { x: x(t), y: H - 12, 'text-anchor': 'middle', class: 'ch-axis' }); tx.textContent = '$' + t + 'K'; svg.appendChild(tx); });
    const rh = plotH / data.length, barH = 26;
    const tip = tipFor(card);
    data.forEach(([label, v], i) => {
      const cy = padT + rh * i + rh / 2;
      const r = N('rect', { x: padL, y: cy - barH / 2, width: (v / max) * plotW, height: barH, rx: 8, fill: 'url(#hbar)', stroke: C.brand3, 'stroke-opacity': 0.25 });
      r.style.cursor = 'pointer';
      r.onmouseenter = () => tip.show(x(v) / W * card.querySelector('svg').clientWidth, (cy - barH / 2) / H * card.querySelector('svg').clientHeight, `<span class="lbl">${label}</span><b>$${(v * 1000).toLocaleString()}</b>`);
      r.onmouseleave = () => tip.hide();
      svg.appendChild(r);
      const tx = N('text', { x: padL - 12, y: cy + 4, 'text-anchor': 'end', class: 'ch-axis' }); tx.textContent = label; svg.appendChild(tx);
    });
    card.appendChild(svg);
  }

  /* ===================== AREA ===================== */
  function areaChart(card) {
    const W = 560, H = 300, padL = 40, padR = 16, padT = 20, padB = 40;
    const vals = [4, 18, 30, 22, 35, 30, 38, 33, 30, 12, 20, 8, 14, 4];
    const labels = ['6 AM', '8 AM', '10 AM', '12 PM', '2 PM', '4 PM', '6 PM'];
    const max = 60;
    const svg = N('svg', { viewBox: `0 0 ${W} ${H}` });
    const g = N('linearGradient', { id: 'area-g', x1: 0, y1: 0, x2: 0, y2: 1 });
    g.appendChild(N('stop', { offset: 0, 'stop-color': C.brand3, 'stop-opacity': 0.35 }));
    g.appendChild(N('stop', { offset: 1, 'stop-color': C.brand3, 'stop-opacity': 0 }));
    const defs = N('defs'); defs.appendChild(g); svg.appendChild(defs);
    const plotW = W - padL - padR, plotH = H - padT - padB;
    [0, 20, 40, 60].forEach(t => { const yy = padT + plotH - (t / max) * plotH;
      svg.appendChild(N('line', { x1: padL, y1: yy, x2: W - padR, y2: yy, class: 'ch-grid' }));
      const tx = N('text', { x: padL - 8, y: yy + 4, 'text-anchor': 'end', class: 'ch-axis' }); tx.textContent = t; svg.appendChild(tx); });
    const pts = vals.map((v, i) => [padL + (i / (vals.length - 1)) * plotW, padT + plotH - (v / max) * plotH]);
    const line = smoothPath(pts);
    svg.appendChild(N('path', { d: `${line} L ${pts[pts.length - 1][0]} ${padT + plotH} L ${pts[0][0]} ${padT + plotH} Z`, fill: 'url(#area-g)' }));
    svg.appendChild(N('path', { d: line, fill: 'none', stroke: C.brand, 'stroke-width': 2.5 }));
    labels.forEach((l, i) => { const tx = N('text', { x: padL + (i / (labels.length - 1)) * plotW, y: H - 12, 'text-anchor': 'middle', class: 'ch-axis' }); tx.textContent = l; svg.appendChild(tx); });
    card.appendChild(svg);
  }

  /* ===================== LINE (2 series) ===================== */
  function lineChart(card) {
    const W = 560, H = 300, padL = 32, padR = 16, padT = 20, padB = 40;
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const s1 = [2.1, 1.6, 2.8, 1.4, 2.6, 3.2, 3.4], s2 = [1.2, 1.0, 1.5, 0.9, 1.4, 1.8, 1.6];
    const max = 5;
    const svg = N('svg', { viewBox: `0 0 ${W} ${H}` });
    const plotW = W - padL - padR, plotH = H - padT - padB;
    [1, 2, 3, 4, 5].forEach(t => { const yy = padT + plotH - (t / max) * plotH;
      svg.appendChild(N('line', { x1: padL, y1: yy, x2: W - padR, y2: yy, class: 'ch-grid' }));
      const tx = N('text', { x: padL - 8, y: yy + 4, 'text-anchor': 'end', class: 'ch-axis' }); tx.textContent = t; svg.appendChild(tx); });
    const mk = arr => arr.map((v, i) => [padL + (i / (arr.length - 1)) * plotW, padT + plotH - (v / max) * plotH]);
    const p1 = mk(s1), p2 = mk(s2);
    svg.appendChild(N('path', { d: smoothPath(p1), fill: 'none', stroke: C.brand, 'stroke-width': 2.5 }));
    svg.appendChild(N('path', { d: smoothPath(p2), fill: 'none', stroke: C.green, 'stroke-width': 2.5 }));
    p1.forEach(p => svg.appendChild(N('circle', { cx: p[0], cy: p[1], r: 3.5, fill: '#fff', stroke: C.brand, 'stroke-width': 2 })));
    p2.forEach(p => svg.appendChild(N('circle', { cx: p[0], cy: p[1], r: 3.5, fill: '#fff', stroke: C.green, 'stroke-width': 2 })));
    days.forEach((d, i) => { const tx = N('text', { x: padL + (i / (days.length - 1)) * plotW, y: H - 12, 'text-anchor': 'middle', class: 'ch-axis' }); tx.textContent = d; svg.appendChild(tx); });
    card.appendChild(svg);
    const leg = E('div', 'ch-legend');
    leg.innerHTML = `<span class="item"><span class="sw" style="background:${C.brand}"></span>Satisfaction rating</span><span class="item"><span class="sw" style="background:${C.green}"></span>Upsell rate</span>`;
    card.appendChild(leg);
  }

  /* ===================== DONUT ===================== */
  function donut(card) {
    const W = 280, H = 280, cx = 140, cy = 140, r = 96, sw = 40;
    const segs = [['Dine-in', 45, C.brand], ['Takeaway', 28, C.brand3], ['Delivery', 18, C.blue], ['Catering', 9, C.amber]];
    const total = segs.reduce((s, x) => s + x[1], 0);
    const svg = N('svg', { viewBox: `0 0 ${W} ${H}` });
    let a0 = -Math.PI / 2;
    const tip = tipFor(card);
    segs.forEach(([label, v, col]) => {
      const a1 = a0 + (v / total) * Math.PI * 2;
      const large = a1 - a0 > Math.PI ? 1 : 0;
      const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      const path = N('path', { d: `M ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1}`, fill: 'none', stroke: col, 'stroke-width': sw, 'stroke-linecap': 'butt' });
      path.style.cursor = 'pointer'; path.style.transition = 'stroke-width .15s';
      const mid = (a0 + a1) / 2;
      path.onmouseenter = () => { path.setAttribute('stroke-width', sw + 6); tip.show((cx + (r) * Math.cos(mid)) / W * card.querySelector('svg').clientWidth, (cy + (r) * Math.sin(mid)) / H * card.querySelector('svg').clientHeight, `<span class="lbl">${label}</span><b>${Math.round(v / total * 100)}%</b>`); };
      path.onmouseleave = () => { path.setAttribute('stroke-width', sw); tip.hide(); };
      svg.appendChild(path); a0 = a1;
    });
    const t1 = N('text', { x: cx, y: cy - 4, 'text-anchor': 'middle', class: 'ch-axis', 'font-size': 26, 'font-weight': 700, fill: C.brand }); t1.textContent = '4.2k';
    const t2 = N('text', { x: cx, y: cy + 18, 'text-anchor': 'middle', class: 'ch-axis' }); t2.textContent = 'Total orders';
    svg.appendChild(t1); svg.appendChild(t2);
    const wrap = E('div'); wrap.style.cssText = 'display:flex;gap:24px;align-items:center;flex-wrap:wrap';
    const sd = E('div'); sd.style.maxWidth = '220px'; sd.appendChild(svg);
    const leg = E('div', 'ch-legend'); leg.style.flexDirection = 'column'; leg.style.alignItems = 'flex-start'; leg.style.margin = '0';
    segs.forEach(([label, v, col]) => leg.appendChild(E('span', 'item', `<span class="sw" style="background:${col}"></span>${label} · ${Math.round(v / total * 100)}%`)));
    wrap.appendChild(sd); wrap.appendChild(leg);
    card.appendChild(wrap);
  }

  /* ===================== HEATMAP ===================== */
  function heatmap(card) {
    const cols = ['6a', '8a', '10a', '12p', '2p', '4p', '6p', '8p'];
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const wrap = E('div', 'vp-heatmap'); wrap.style.setProperty('--cols', cols.length);
    const head = E('div', 'hm-row'); head.appendChild(E('div'));
    cols.forEach(c => head.appendChild(E('div', 'hm-col-label', c))); wrap.appendChild(head);
    const tip = tipFor(card);
    days.forEach((d, di) => {
      const row = E('div', 'hm-row'); row.appendChild(E('div', 'hm-label', d));
      cols.forEach((c, ci) => {
        const v = Math.max(0.04, Math.min(1, (Math.sin(di * 1.3 + ci * 0.8) + 1) / 2 * (0.4 + ci / cols.length)));
        const cell = E('div', 'hm-cell');
        cell.style.background = `color-mix(in srgb, ${C.brand} ${Math.round(v * 100)}%, #ffffff)`;
        cell.onmouseenter = (e) => { const cr = card.getBoundingClientRect(); tip.show(e.clientX - cr.left, e.clientY - cr.top, `<span class="lbl">${d} · ${c}</span><b>${Math.round(v * 100)} orders</b>`); };
        cell.onmouseleave = () => tip.hide();
        row.appendChild(cell);
      });
      wrap.appendChild(row);
    });
    card.appendChild(wrap);
    const leg = E('div', 'vp-heatmap-legend');
    leg.appendChild(E('span', null, 'Low'));
    [10, 30, 55, 80, 100].forEach(p => { const s = E('span', 'scale'); s.style.background = `color-mix(in srgb, ${C.brand} ${p}%, #fff)`; leg.appendChild(s); });
    leg.appendChild(E('span', null, 'High'));
    card.appendChild(leg);
  }

  /* ===================== TREEMAP ===================== */
  function treemap(card) {
    const tm = E('div', 'vp-treemap');
    const tile = (name, val, bg, fg, flex) => { const t = E('div', 'tm-tile'); t.style.flex = flex; t.style.background = bg; t.style.color = fg;
      t.innerHTML = `<span class="tm-name">${name}</span><span class="tm-val">${val}</span>`; return t; };
    const c1 = E('div', 'tm-col'); c1.style.cssText = 'flex:2;';
    c1.appendChild(tile('Wagyu Set', '$45,230', C.brand, '#fff', 3));
    c1.appendChild(tile('Wagyu Set', '$18,100', C.brand50, C.brand6, 2));
    const c2 = E('div', 'tm-col'); c2.style.cssText = 'flex:2;';
    c2.appendChild(tile('Premium Ramen', '$38,400', C.brand3, '#fff', 3));
    const c2b = E('div'); c2b.style.cssText = 'display:flex;gap:6px;flex:2;';
    c2b.appendChild(tile('Gyoza', '$12,300', C.brand50, C.brand6, 1));
    c2b.appendChild(tile('Miso', '$9,800', '#faf5ff', C.brand6, 1));
    c2.appendChild(c2b);
    const c3 = E('div', 'tm-col'); c3.style.cssText = 'flex:1.4;';
    c3.appendChild(tile('Matcha Parfait', '$22,100', C.brand50, C.brand6, 2));
    c3.appendChild(tile('Miso Soup', '$14,200', '#faf5ff', C.brand6, 1));
    c3.appendChild(tile('Sashimi', '$8,400', '#fbf7ff', C.brand6, 1));
    tm.appendChild(c1); tm.appendChild(c2); tm.appendChild(c3);
    card.appendChild(tm);
  }

  const REG = { verticalBar, horizontalBar, areaChart, lineChart, donut, heatmap, treemap };
  function boot() { document.querySelectorAll('[data-chart]').forEach(el => { const fn = REG[el.getAttribute('data-chart')]; if (fn) fn(el); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
