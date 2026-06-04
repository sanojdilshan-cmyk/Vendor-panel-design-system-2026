/* ============================================================================
   FOUNDATIONS — data-driven specimen + token-table rendering
   ============================================================================ */
(function () {
  const $ = (s) => document.querySelector(s);
  const E = (t, c, h) => { const n = document.createElement(t); if (c) n.className = c; if (h != null) n.innerHTML = h; return n; };

  /* ---------- COLOR ---------- */
  const PRIM_COLORS = {
    'Brand': [['brand/50','#f5ebfc'],['brand/100','#e6bfff'],['brand/200','#cc80ff'],['brand/300','#b340ff'],['brand/400','#9900ff'],['brand/500','#7d00d4'],['brand/600','#6300a8'],['brand/700','#49007c'],['brand/800','#300050'],['brand/900','#180028']],
    'Brand · alpha': [['brand/alpha4','rgba(125,0,212,.04)'],['brand/alpha8','rgba(125,0,212,.08)'],['brand/alpha12','rgba(125,0,212,.12)'],['brand/alpha30','rgba(125,0,212,.30)'],['brand/alpha50','rgba(125,0,212,.50)']],
    'Gray': [['gray/0','#ffffff'],['gray/50','#f8f9fa'],['gray/100','#f3f4f6'],['gray/200','#e5e7eb'],['gray/300','#d2d6db'],['gray/400','#9da4ae'],['gray/500','#6c737f'],['gray/550','#616475'],['gray/600','#4d5761'],['gray/700','#2f3746'],['gray/800','#1c2536'],['gray/900','#111927']],
    'Green': [['green/50','#edf8f2'],['green/100','#dcf1e4'],['green/500','#22a958'],['green/700','#1d8e4a'],['green/darkest','#17733c']],
    'Amber': [['amber/50','#fffbee'],['amber/100','#fef0c7'],['amber/500','#e38100'],['amber/700','#b54708'],['amber/darkest','#7a2e0e']],
    'Red': [['red/50','#fcedec'],['red/100','#fadbda'],['red/500','#df1d17'],['red/700','#bb1813'],['red/darkest','#981410']],
    'Blue': [['blue/50','#ecfdff'],['blue/100','#cff9fe'],['blue/500','#06aed4'],['blue/700','#0e7090'],['blue/darkest','#164c63']],
    'Caution': [['caution/50','#fef4eb'],['caution/100','#fce9d6'],['caution/500','#ee7300'],['caution/700','#c86100'],['caution/darkest','#a24e00']],
    'State (overlays)': [['state/hover-overlay','rgba(17,25,39,.04)'],['state/pressed-overlay','rgba(17,25,39,.08)'],['state/selected-overlay','rgba(125,0,212,.08)'],['state/focus-overlay','rgba(125,0,212,.12)'],['state/drag-overlay','rgba(17,25,39,.06)']],
    'Divider': [['divider/light','#f2f4f7'],['divider/dark','#2d3748']],
    'Base': [['base/white','#ffffff'],['base/black','#111927'],['base/true-black','#000000']],
  };

  const SEM_COLORS = {
    'Text': [['text/default','gray/900'],['text/muted','gray/600'],['text/subtle','gray/500'],['text/medium','gray/550'],['text/disabled','gray/300'],['text/inverse','base/white'],['text/primary','brand/500'],['text/primary-subtle','brand/300'],['text/danger','red/500'],['text/success','green/500'],['text/warning','amber/700'],['text/info','blue/700']],
    'Surface': [['surface/default','base/white'],['surface/page','gray/50'],['surface/raised','base/white'],['surface/overlay','gray/900'],['surface/disabled','gray/200'],['surface/primary','brand/500'],['surface/primary-hover','brand/400'],['surface/primary-pressed','brand/700'],['surface/primary-subtle','brand/50'],['surface/secondary','brand/50'],['surface/success','green/50'],['surface/success-bold','green/500'],['surface/warning','amber/50'],['surface/warning-bold','amber/500'],['surface/danger','red/50'],['surface/danger-bold','red/500'],['surface/info','blue/50'],['surface/info-bold','blue/500']],
    'Border': [['border/default','gray/200'],['border/subtle','gray/100'],['border/medium','gray/550'],['border/strong','gray/900'],['border/divider','divider/light'],['border/primary','brand/500'],['border/secondary','brand/200'],['border/focus','brand/500'],['border/success','green/500'],['border/warning','amber/500'],['border/danger','red/500'],['border/info','blue/500']],
    'Icon': [['icon/default','gray/900'],['icon/muted','gray/600'],['icon/subtle','gray/400'],['icon/disabled','gray/300'],['icon/inverse','base/white'],['icon/primary','brand/500'],['icon/success','green/500'],['icon/warning','amber/700'],['icon/danger','red/500'],['icon/info','blue/500']],
    'Interactive': [['interactive/default','surface/primary'],['interactive/hover','surface/primary-hover'],['interactive/pressed','surface/primary-pressed'],['interactive/focus','state/focus-overlay'],['interactive/selected','state/selected-overlay'],['interactive/disabled-bg','state/hover-overlay']],
  };

  function swatch(path, val, alias) {
    const cssVar = '--color-' + path.replace(/\//g, '-');
    const s = E('div', 'sg-swatch');
    s.dataset.copy = 'var(' + cssVar + ')';
    s.innerHTML = `<div class="chip" style="background:var(${cssVar})"><span class="copied">Copied</span></div>
      <div class="name">${path}</div>
      <div class="val">${val}</div>` + (alias ? `<div class="alias">→ ${alias}</div>` : '');
    return s;
  }

  function renderColors() {
    const prim = $('#prim-colors');
    Object.entries(PRIM_COLORS).forEach(([fam, list]) => {
      prim.appendChild(E('h3', 'sg-subhead', fam));
      const grid = E('div', 'sg-swatch-grid');
      list.forEach(([p, v]) => grid.appendChild(swatch(p, v)));
      prim.appendChild(grid);
    });
    const sem = $('#sem-colors');
    Object.entries(SEM_COLORS).forEach(([grp, list]) => {
      sem.appendChild(E('h3', 'sg-subhead', grp));
      const grid = E('div', 'sg-swatch-grid');
      list.forEach(([p, alias]) => grid.appendChild(swatch(p, '→ ' + alias, alias)));
      sem.appendChild(grid);
    });
  }

  /* ---------- TYPOGRAPHY ---------- */
  const TYPE = {
    'Headings': [
      ['Heading/H1', 'heading', 700, 56, 1.1, 0, 'Page titles, hero sections', 'Heading One'],
      ['Heading/H2', 'heading', 700, 48, 1.1, 0, 'Section headers', 'Heading Two'],
      ['Heading/H3', 'heading', 700, 36, 1.15, 0, 'Sub-section headers', 'Heading Three'],
      ['Heading/H4', 'heading', 700, 32, 1.2, 0, 'Card titles, panel headers', 'Heading Four'],
    ],
    'Body': [
      ['Body/MD', 'body', 400, 16, 1.5, 0, 'Default body text', 'Body medium text is the default for most interface copy.'],
      ['Body/MD-Medium', 'body', 500, 16, 1.5, 0, 'Emphasised body, list labels', 'Body medium with emphasis for list item labels.'],
      ['Body/MD-Semibold', 'body', 600, 16, 1.5, 0, 'Inline bold, stat values', 'Body medium semibold for stat values.'],
      ['Body/SM', 'body', 400, 14, 1.57, 0, 'Secondary text, table cells', 'Body small for compact layouts and secondary content.'],
      ['Body/SM-Medium', 'body', 500, 14, 1.57, 0, 'Secondary emphasised text', 'Body small medium for secondary emphasis.'],
      ['Body/SM-Semibold', 'body', 600, 14, 1.57, 0, 'Inline bold secondary text', 'Body small semibold for compact stat values.'],
    ],
    'Labels': [
      ['Label/LG', 'body', 600, 18, 1.5, 0, 'Primary buttons, nav items', 'Label Large'],
      ['Label/MD', 'body', 600, 16, 1.5, 0, 'Default buttons, form labels', 'Label Medium'],
      ['Label/SM', 'body', 600, 15, 1.5, 0, 'Button SM, small nav items', 'Label Small'],
      ['Label/XS', 'body', 600, 12, 1.5, 0, 'Badge text, chip text, tags', 'Label Extra Small'],
    ],
    'Captions': [
      ['Caption/Regular', 'body', 400, 12, 1.66, 0, 'Helper text, timestamps', 'Caption for helper text, timestamps, and metadata.'],
      ['Caption/Medium', 'body', 500, 12, 1.66, 0, 'Input helper, nav captions', 'Caption medium for input helper text.'],
      ['Caption/Semibold', 'body', 600, 12, 1.66, 0, 'Table column headers, stat labels', 'Caption semibold for table headers.'],
    ],
    'Supporting': [
      ['Overline', 'body', 600, 11, 2.5, 0.5, 'Field labels, section overlines', 'OVERLINE TEXT'],
      ['Input/Default', 'body', 500, 14, 1.71, 0, 'Input field text, form inputs', 'Input placeholder text'],
    ],
  };

  function renderType() {
    const host = $('#type-specimens');
    Object.entries(TYPE).forEach(([grp, rows]) => {
      host.appendChild(E('h3', 'sg-subhead', grp));
      rows.forEach(([name, fam, w, size, lh, ls, desc, sample]) => {
        const row = E('div', 'sg-type-row');
        const ws = { 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold' }[w];
        row.appendChild(E('div', 'sg-type-spec', `<b>${name}</b> · ${size}px / ${ws} (${w}) / ${lh}${ls ? ' / ls ' + ls + 'px' : ''} — ${desc}`));
        const sm = E('div', 'sg-type-sample', sample);
        sm.style.cssText = `font-family:var(--font-family-${fam});font-weight:${w};font-size:${size}px;line-height:${lh};letter-spacing:${ls}px;`;
        if (name === 'Overline') sm.style.textTransform = 'uppercase';
        row.appendChild(sm);
        host.appendChild(row);
      });
    });
  }

  /* ---------- SPACING ---------- */
  const SPACE_SCALE = [['0',0],['1',4],['2',8],['3',12],['4',16],['5',20],['6',24],['7',28],['8',32],['10',40],['12',48],['16',64],['20',80],['24',96],['32',128]];
  const SEM_SPACE = {
    'Gap — between items in a row/grid': [['gap/xxs','spacing/1',4],['gap/xs','spacing/2',8],['gap/sm','spacing/3',12],['gap/md','spacing/4',16],['gap/lg','spacing/6',24],['gap/xl','spacing/8',32]],
    'Stack — vertical rhythm': [['stack/xxs','spacing/1',4],['stack/xs','spacing/2',8],['stack/sm','spacing/3',12],['stack/md','spacing/4',16],['stack/lg','spacing/6',24],['stack/xl','spacing/8',32]],
    'Inline — within a line': [['inline/xs','spacing/1',4],['inline/sm','spacing/2',8],['inline/md','spacing/3',12],['inline/lg','spacing/4',16]],
    'Padding · component': [['padding/component/xs','spacing/1',4],['padding/component/sm','spacing/2',8],['padding/component/md','spacing/3',12],['padding/component/lg','spacing/4',16],['padding/component/xl','spacing/5',20],['padding/component/2xl','spacing/6',24],['padding/component/xxl','spacing/8',32]],
    'Margin · section': [['margin/section/sm','spacing/12',48],['margin/section/md','spacing/16',64],['margin/section/lg','spacing/24',96]],
  };
  const RESP_BTN = [
    ['button/padding/sm-x', 12, 12, 8],
    ['button/padding/md-x', 20, 20, 12],
    ['button/padding/lg-x', 24, 24, 20],
  ];

  function renderSpacing() {
    const sc = $('#space-scale');
    SPACE_SCALE.forEach(([n, v]) => {
      const r = E('div', 'sg-spacing-row');
      r.innerHTML = `<div class="lbl"><b>spacing/${n}</b> — ${v}px</div>`;
      const bar = E('div', 'sg-spacing-bar'); bar.style.width = Math.max(v, 2) + 'px';
      const wrap = E('div'); wrap.appendChild(bar);
      r.appendChild(wrap);
      sc.appendChild(r);
    });

    const sem = $('#space-sem');
    Object.entries(SEM_SPACE).forEach(([grp, rows]) => {
      sem.appendChild(E('h3', 'sg-subhead', grp));
      const t = E('table', 'sg-table');
      t.innerHTML = '<thead><tr><th style="width:34%">Token</th><th style="width:26%">Alias</th><th style="width:14%">Value</th><th>Preview</th></tr></thead>';
      const tb = E('tbody');
      rows.forEach(([name, alias, val]) => {
        const tr = E('tr');
        tr.innerHTML = `<td><span class="tname">${name}</span></td><td class="muted">→ ${alias}</td><td class="num">${val}px</td>`;
        const td = E('td');
        const box = E('div'); box.style.cssText = `height:14px;width:${val}px;background:var(--color-brand-300);border-radius:2px;`;
        td.appendChild(box); tr.appendChild(td); tb.appendChild(tr);
      });
      t.appendChild(tb); sem.appendChild(t);
    });

    const rb = $('#space-resp');
    const t = E('table', 'sg-table');
    t.innerHTML = '<thead><tr><th style="width:46%">Token</th><th data-bp-col="desktop">Desktop</th><th data-bp-col="tablet">Tablet</th><th data-bp-col="mobile">Mobile</th></tr></thead>';
    const tb = E('tbody');
    RESP_BTN.forEach(([name, d, tt, m]) => {
      const tr = E('tr');
      tr.innerHTML = `<td><span class="tname">${name}</span></td>
        <td class="num" data-bp-col="desktop">${d}px</td>
        <td class="num" data-bp-col="tablet">${tt}px</td>
        <td class="num" data-bp-col="mobile">${m}px</td>`;
      tb.appendChild(tr);
    });
    t.appendChild(tb); rb.appendChild(t);
  }

  /* ---------- RADIUS & BORDER ---------- */
  const RADIUS_SCALE = [['radius/0',0],['radius/1',2],['radius/2',4],['radius/3',6],['radius/4',8],['radius/5',12],['radius/6',16],['radius/7',20],['radius/8',24],['radius/full',9999]];
  const RADIUS_SEM = [
    ['radius/none','radius/0','0px','dividers, full-bleed'],['radius/xs','radius/1','2px','tooltips, small tags'],['radius/sm','radius/2','4px','badges, chips'],['radius/md','radius/4','8px','inputs, dropdowns'],['radius/lg','radius/5','12px','buttons, groups'],['radius/xl','radius/6','16px','small cards, popovers'],['radius/2xl','radius/8','24px','large surfaces'],['radius/full','radius/full','9999px','avatars, pills'],
    ['radius/input','radius/4','8px','all input fields'],['radius/button','radius/4','8px','all buttons'],['radius/card','radius/7','20px','all card surfaces'],['radius/modal','radius/6','16px','modal dialogs'],['radius/badge','radius/full','9999px','badges & pills'],['radius/tag','radius/2','4px','inline tags'],['radius/tooltip','radius/3','6px','tooltip bubbles'],['radius/avatar','radius/full','9999px','all avatars'],
  ];
  const BORDER_SEM = [['border/none','border/0','0px','no border'],['border/default','border/1','1px','standard borders'],['border/strong','border/2','1.5px','emphasised, outlined buttons'],['border/thick','border/3','2px','focus rings'],['border/focus','border/2','1.5px','focus ring width'],['border/input','border/1','1px','input field borders'],['border/button','border/2','1.5px','outlined button stroke'],['border/card','border/1','1px','card borders'],['border/divider','border/1','1px','divider lines']];

  function renderRadius() {
    const sc = $('#radius-scale');
    RADIUS_SCALE.forEach(([n, v]) => {
      const c = E('div', 'sg-radius-card');
      const px = v === 9999 ? '9999px' : v + 'px';
      c.innerHTML = `<div class="box" style="border-radius:${px}"></div><div class="name">${n.split('/')[1]}</div><div class="val">${px}</div>`;
      sc.appendChild(c);
    });
    const sem = $('#radius-sem');
    RADIUS_SEM.forEach(([n, a, v, use]) => {
      const c = E('div', 'sg-radius-card outline');
      c.innerHTML = `<div class="box" style="border-radius:${v}"></div><div class="name">${n}</div><div class="val">→ ${a} · ${v}</div><div class="use">${use}</div>`;
      sem.appendChild(c);
    });
    const bw = $('#border-widths');
    const t = E('table', 'sg-table');
    t.innerHTML = '<thead><tr><th style="width:26%">Token</th><th style="width:18%">Alias</th><th style="width:14%">Value</th><th style="width:22%">Preview</th><th>Usage</th></tr></thead>';
    const tb = E('tbody');
    BORDER_SEM.forEach(([n, a, v, use]) => {
      const tr = E('tr');
      tr.innerHTML = `<td><span class="tname">${n}</span></td><td class="muted">→ ${a}</td><td class="num">${v}</td>
        <td><div style="border-top:${v} solid var(--color-border-strong);width:120px"></div></td><td class="muted">${use}</td>`;
      tb.appendChild(tr);
    });
    t.appendChild(tb); bw.appendChild(t);
  }

  /* ---------- ELEVATION ---------- */
  const SHADOWS = [['Shadow/None','none','none','no elevation'],['Shadow/XS','xs','0 1px 2px · 8%','sticky headers'],['Shadow/SM','sm','0 1px 5px · 8%','subtle lift'],['Shadow/MD','md','0 4px 18px · 8%','dropdowns, hover'],['Shadow/LG','lg','0 7px 34px · 8%','modals, toasts'],['Shadow/XL','xl','0 9px 46px · 8%','high overlays'],['Shadow/Inner','inner','inset 0 2px 4px · 6%','wells, inputs'],['Shadow/Card','card','2-layer hairline','all cards']];
  const EFFECTS = [['effect/card','shadow/card','All card surfaces'],['effect/card-hover','shadow/md','Card on hover'],['effect/dropdown','shadow/md','Menus, selects, autocomplete'],['effect/modal','shadow/lg','Modal dialogs, drawers'],['effect/toast','shadow/lg','Toast notifications'],['effect/popover','shadow/md','Tooltips, popovers'],['effect/sticky-header','shadow/xs','Sticky nav, table headers']];

  function renderElevation() {
    const sh = $('#shadow-grid');
    SHADOWS.forEach(([name, key, val]) => {
      const c = E('div', 'sg-shadow-card');
      c.style.boxShadow = key === 'none' ? 'none' : `var(--shadow-${key})`;
      if (key === 'none') c.style.border = '1px solid var(--color-border-default)';
      c.innerHTML = `<div class="name">${name}</div><div class="val">${val}</div>`;
      sh.appendChild(c);
    });
    const ef = $('#effect-styles');
    const t = E('table', 'sg-table');
    t.innerHTML = '<thead><tr><th style="width:30%">Effect token</th><th style="width:24%">Alias</th><th>Usage</th></tr></thead>';
    const tb = E('tbody');
    EFFECTS.forEach(([n, a, use]) => {
      const tr = E('tr');
      tr.innerHTML = `<td><span class="tname">${n}</span></td><td class="muted">→ ${a}</td><td class="muted">${use}</td>`;
      tb.appendChild(tr);
    });
    t.appendChild(tb); ef.appendChild(t);
  }

  /* ---------- GRID & LAYOUT ---------- */
  const BPS = [['Mobile','375px',4,'16px','16px'],['Tablet','768px',8,'24px','32px'],['Desktop','1440px',12,'32px','40px']];
  const LAYOUT = [
    ['layout/container/narrow','container/lg','1024px'],['layout/container/default','container/xl','1280px'],['layout/container/wide','container/2xl','1440px'],
    ['layout/sidebar/width','—','80px'],['layout/sidebar/item-height','—','44px'],['layout/sidebar/section-gap','spacing/6','24px'],
    ['layout/topbar/height','—','64px'],['layout/topbar/padding-x','spacing/6','24px'],['layout/nav/overlay/width','—','280px'],
    ['layout/page/padding-x','spacing/6','24px'],['layout/page/padding-y','spacing/6','24px'],
  ];

  function renderGrid() {
    const bp = $('#bp-cards');
    BPS.forEach(([name, w, cols, gut, mar]) => {
      const c = E('div', 'sg-info-card');
      c.innerHTML = `<h5>${name} <span style="color:var(--color-text-subtle);font-weight:500">· ${w}</span></h5>
        <div class="kv"><span>Columns</span><b>${cols}</b></div>
        <div class="kv"><span>Gutter</span><b>${gut}</b></div>
        <div class="kv"><span>Margin</span><b>${mar}</b></div>`;
      bp.appendChild(c);
    });
    const lt = $('#layout-tokens');
    const t = E('table', 'sg-table');
    t.innerHTML = '<thead><tr><th style="width:42%">Token</th><th style="width:30%">Alias</th><th>Value</th></tr></thead>';
    const tb = E('tbody');
    LAYOUT.forEach(([n, a, v]) => {
      const tr = E('tr');
      tr.innerHTML = `<td><span class="tname">${n}</span></td><td class="muted">${a === '—' ? '<span style="opacity:.5">primitive</span>' : '→ ' + a}</td><td class="num">${v}</td>`;
      tb.appendChild(tr);
    });
    t.appendChild(tb); lt.appendChild(t);
  }

  /* ---------- MOTION & Z-INDEX ---------- */
  const DUR = [['instant',100],['fast',150],['normal',250],['slow',400],['slower',600],['page',500],['entering',300],['leaving',300]];
  const ZIDX = [['base',0],['dropdown',100],['sticky',200],['overlay',300],['modal',400],['popover',500],['tooltip',600],['toast',700]];

  function renderMotion() {
    const md = $('#motion-dur');
    const t = E('table', 'sg-table');
    t.innerHTML = '<thead><tr><th style="width:34%">Duration token</th><th style="width:18%">Value</th><th>Demo (hover row)</th></tr></thead>';
    const tb = E('tbody');
    DUR.forEach(([n, v]) => {
      const tr = E('tr');
      tr.innerHTML = `<td><span class="tname">motion/duration/${n}</span></td><td class="num">${v}ms</td>`;
      const td = E('td');
      const track = E('div'); track.style.cssText = 'height:8px;width:160px;background:var(--color-gray-100);border-radius:9999px;overflow:hidden';
      const fill = E('div'); fill.style.cssText = `height:100%;width:24%;background:var(--color-brand-500);border-radius:9999px;transition:width ${v}ms ease`;
      track.appendChild(fill); td.appendChild(track); tr.appendChild(td);
      tr.onmouseenter = () => fill.style.width = '100%';
      tr.onmouseleave = () => fill.style.width = '24%';
      tb.appendChild(tr);
    });
    t.appendChild(tb); md.appendChild(t);

    const zi = $('#z-index');
    const t2 = E('table', 'sg-table');
    t2.innerHTML = '<thead><tr><th style="width:50%">Token</th><th>Value</th></tr></thead>';
    const tb2 = E('tbody');
    ZIDX.forEach(([n, v]) => {
      const tr = E('tr');
      tr.innerHTML = `<td><span class="tname">z-index/${n}</span></td><td class="num">${v}</td>`;
      tb2.appendChild(tr);
    });
    t2.appendChild(tb2); zi.appendChild(t2);
  }

  function boot() {
    renderColors(); renderType(); renderSpacing(); renderRadius();
    renderElevation(); renderGrid(); renderMotion();
    // re-apply breakpoint highlight after tables exist
    if (window.SG) window.SG.applyBp(localStorage.getItem('sg-bp') || 'desktop');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
