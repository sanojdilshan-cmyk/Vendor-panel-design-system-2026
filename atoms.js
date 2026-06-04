/* ============================================================================
   ATOMS — interactive playgrounds + specimen grids
   ============================================================================ */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const E = (t, c, h) => { const n = document.createElement(t); if (c) n.className = c; if (h != null) n.innerHTML = h; return n; };
  const ICON = {
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"/></svg>',
    check: '<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>',
    spinner: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 3a9 9 0 1 0 9 9" /></svg>',
  };
  const COLORS = ['primary', 'secondary', 'danger', 'success', 'warning', 'info', 'caution'];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  /* ---- control widgets ---- */
  function segControl(label, opts, current, onPick, fmt) {
    const wrap = E('div', 'pg-ctrl');
    wrap.appendChild(E('label', null, label));
    const s = E('div', 'sg-seg');
    opts.forEach(o => {
      const b = E('button', o === current ? 'is-on' : null, fmt ? fmt(o) : o);
      b.onclick = () => { s.querySelectorAll('button').forEach(x => x.classList.remove('is-on')); b.classList.add('is-on'); onPick(o); };
      s.appendChild(b);
    });
    wrap.appendChild(s); return wrap;
  }

  /* ===================== BUTTON PLAYGROUND ===================== */
  function buttonPlayground() {
    const host = $('#btn-playground');
    const state = { color: 'primary', type: 'solid', size: 'md', icon: 'none', st: 'default' };
    const stage = E('div', 'pg-stage');
    const ctrls = E('div', 'pg-ctrls');
    const code = E('div', 'sg-code'); const codeBtn = E('button', 'copy', 'Copy');

    function render() {
      stage.innerHTML = '';
      const b = E('button', `vp-btn vp-btn--${state.type} vp-btn--${state.size} vp-c-${state.color}`);
      if (state.st === 'disabled') b.classList.add('is-disabled');
      if (state.st === 'hover') b.classList.add('is-hover');
      if (state.st === 'loading') b.classList.add('is-loading');
      const ico = `<span class="vp-ico">${ICON.chevron}</span>`;
      const lbl = '<span>Button</span>';
      b.innerHTML = (state.icon === 'left' ? ico + lbl : state.icon === 'right' ? lbl + ico : lbl) + (state.st === 'loading' ? `<span class="vp-spin">${ICON.spinner}</span>` : '');
      stage.appendChild(b);

      const cls = `vp-btn vp-btn--${state.type} vp-btn--${state.size} vp-c-${state.color}${state.st === 'disabled' ? ' is-disabled' : state.st === 'loading' ? ' is-loading' : ''}`;
      const inner = state.icon === 'left' ? '<span class="vp-ico">…</span><span>Button</span>'
        : state.icon === 'right' ? '<span>Button</span><span class="vp-ico">…</span>' : 'Button';
      const raw = `<button class="${cls}">${inner}</button>`;
      code.innerHTML = '';
      code.appendChild(codeBtn);
      code.appendChild(E('span', null, raw.replace(/</g, '&lt;')));
      code.setAttribute('data-raw', raw);
    }
    codeBtn.onclick = () => SG.copy(code.getAttribute('data-raw'), 'Copied button markup');

    ctrls.appendChild(segControl('Color', COLORS, state.color, v => { state.color = v; render(); }, cap));
    ctrls.appendChild(segControl('Type', ['solid', 'outlined', 'text', 'tonal'], state.type, v => { state.type = v; render(); }, cap));
    ctrls.appendChild(segControl('Size', ['sm', 'md', 'lg'], state.size, v => { state.size = v; render(); }, s => s.toUpperCase()));
    ctrls.appendChild(segControl('Icon', ['none', 'left', 'right'], state.icon, v => { state.icon = v; render(); }, cap));
    ctrls.appendChild(segControl('State', ['default', 'hover', 'loading', 'disabled'], 'default', v => { state.st = v; render(); }, cap));

    const pg = E('div', 'pg'); pg.appendChild(stage); pg.appendChild(ctrls);
    host.appendChild(pg); host.appendChild(code);
    render();
  }

  /* ===================== BUTTON SPECIMENS ===================== */
  function buttonSpecimens() {
    const host = $('#btn-specimens');
    // types × sizes (primary)
    host.appendChild(E('h3', 'sg-subhead', 'Types × sizes · Primary'));
    const grid = E('div', 'spec-grid');
    ['solid', 'outlined', 'text', 'tonal'].forEach(type => {
      ['sm', 'md', 'lg'].forEach(size => {
        const b = E('button', `vp-btn vp-btn--${type} vp-btn--${size} vp-c-primary`, 'Button');
        grid.appendChild(b);
      });
    });
    grid.style.gridTemplateColumns = 'repeat(3, max-content)';
    host.appendChild(grid);

    // all colors (solid md)
    host.appendChild(E('h3', 'sg-subhead', 'Color modes · Solid'));
    const row = E('div', 'spec-row');
    COLORS.forEach(c => row.appendChild(E('button', `vp-btn vp-btn--solid vp-btn--md vp-c-${c}`, cap(c))));
    host.appendChild(row);

    host.appendChild(E('h3', 'sg-subhead', 'Color modes · Tonal'));
    const row2 = E('div', 'spec-row');
    COLORS.forEach(c => row2.appendChild(E('button', `vp-btn vp-btn--tonal vp-btn--md vp-c-${c}`, cap(c))));
    host.appendChild(row2);

    // states
    host.appendChild(E('h3', 'sg-subhead', 'States · Primary solid'));
    const row3 = E('div', 'spec-row');
    [['Default', ''], ['Hover', ' is-hover'], ['Disabled', ' is-disabled']].forEach(([lbl, cls]) => {
      const w = E('div', 'spec-cell');
      w.appendChild(E('button', `vp-btn vp-btn--solid vp-btn--md vp-c-primary${cls}`, lbl));
      w.appendChild(E('span', 'spec-lbl', lbl));
      row3.appendChild(w);
    });
    host.appendChild(row3);

    // icon-only
    host.appendChild(E('h3', 'sg-subhead', 'Icon only'));
    const row4 = E('div', 'spec-row');
    ['sm', 'md', 'lg'].forEach(size => {
      ['solid', 'outlined', 'tonal'].forEach(type => {
        const b = E('button', `vp-btn vp-btn--icon vp-btn--${type} vp-btn--${size} vp-c-primary`, `<span class="vp-ico">${ICON.chevron}</span>`);
        row4.appendChild(b);
      });
    });
    host.appendChild(row4);
  }

  /* ===================== BADGE ===================== */
  function badgePlayground() {
    const host = $('#badge-playground');
    const state = { color: 'primary', style: 'light', shape: 'circular', size: 'md', dot: false };
    const stage = E('div', 'pg-stage');
    const ctrls = E('div', 'pg-ctrls');
    function render() {
      stage.innerHTML = '';
      const b = E('span', `vp-badge vp-badge--${state.style} vp-badge--${state.shape} vp-badge--${state.size} vp-bc-${state.color}`);
      b.innerHTML = (state.dot ? '<span class="vp-dot"></span>' : '') + 'Badge';
      stage.appendChild(b);
    }
    ctrls.appendChild(segControl('Color', ['primary', 'secondary', 'success', 'warning', 'error', 'info'], state.color, v => { state.color = v; render(); }, cap));
    ctrls.appendChild(segControl('Style', ['filled', 'light', 'outlined'], state.style, v => { state.style = v; render(); }, cap));
    ctrls.appendChild(segControl('Shape', ['circular', 'rectangular'], state.shape, v => { state.shape = v; render(); }, cap));
    ctrls.appendChild(segControl('Size', ['xs', 'md'], state.size, v => { state.size = v; render(); }, s => s.toUpperCase()));
    ctrls.appendChild(segControl('Dot', ['off', 'on'], 'off', v => { state.dot = v === 'on'; render(); }, cap));
    const pg = E('div', 'pg'); pg.appendChild(stage); pg.appendChild(ctrls);
    host.appendChild(pg);
    render();
  }
  function badgeSpecimens() {
    const host = $('#badge-specimens');
    const cols = ['primary', 'secondary', 'success', 'warning', 'error', 'info'];
    // shape comparison
    host.appendChild(E('h3', 'sg-subhead', 'Shape · Circular vs Rectangular'));
    const shapeRow = E('div', 'spec-row');
    [['circular', 'Circular'], ['rectangular', 'Rectangular']].forEach(([sh, lbl]) => {
      const cell = E('div', 'spec-cell');
      cell.appendChild(E('span', `vp-badge vp-badge--light vp-badge--${sh} vp-badge--md vp-bc-primary`, lbl));
      cell.appendChild(E('span', 'spec-lbl', lbl + (sh === 'circular' ? ' · radius/full' : ' · radius/md 8px')));
      shapeRow.appendChild(cell);
    });
    host.appendChild(shapeRow);
    // size comparison
    host.appendChild(E('h3', 'sg-subhead', 'Size · XS 24 vs MD 32'));
    const sizeRow = E('div', 'spec-row');
    [['xs', 'XS · 24px'], ['md', 'MD · 32px']].forEach(([sz, lbl]) => {
      const cell = E('div', 'spec-cell');
      cell.appendChild(E('span', `vp-badge vp-badge--light vp-badge--circular vp-badge--${sz} vp-bc-primary`, 'Badge'));
      cell.appendChild(E('span', 'spec-lbl', lbl));
      sizeRow.appendChild(cell);
    });
    host.appendChild(sizeRow);
    // colors × styles (circular)
    ['filled', 'light', 'outlined'].forEach(style => {
      host.appendChild(E('h3', 'sg-subhead', cap(style)));
      const row = E('div', 'spec-row');
      cols.forEach(c => row.appendChild(E('span', `vp-badge vp-badge--${style} vp-badge--circular vp-badge--md vp-bc-${c}`, cap(c))));
      host.appendChild(row);
    });
    // rectangular row
    host.appendChild(E('h3', 'sg-subhead', 'Rectangular · all colors'));
    const rrow = E('div', 'spec-row');
    cols.forEach(c => rrow.appendChild(E('span', `vp-badge vp-badge--light vp-badge--rectangular vp-badge--md vp-bc-${c}`, cap(c))));
    host.appendChild(rrow);
  }

  /* ===================== AVATAR ===================== */
  function avatarSpecimens() {
    const host = $('#avatar-specimens');
    const sizes = [['xs', 'XS · 20'], ['sm', 'SM · 24'], ['md', 'MD · 32'], ['lg', 'LG · 40']];
    const mk = (size, shape, pic) => {
      const a = E('div', `vp-avatar vp-avatar--${size} vp-avatar--${shape}`);
      a.innerHTML = pic ? '<img src="https://i.pravatar.cc/80?img=12" alt="">' : 'VP';
      return a;
    };
    host.appendChild(E('h3', 'sg-subhead', 'Round · initials'));
    let row = E('div', 'spec-row avatar-row');
    sizes.forEach(([s, l]) => { const c = E('div', 'spec-cell'); c.appendChild(mk(s, 'round', false)); c.appendChild(E('span', 'spec-lbl', l)); row.appendChild(c); });
    host.appendChild(row);
    host.appendChild(E('h3', 'sg-subhead', 'Round · photo'));
    row = E('div', 'spec-row avatar-row');
    sizes.forEach(([s]) => row.appendChild(mk(s, 'round', true)));
    host.appendChild(row);
    host.appendChild(E('h3', 'sg-subhead', 'Roundrect · initials'));
    row = E('div', 'spec-row avatar-row');
    sizes.forEach(([s]) => row.appendChild(mk(s, 'rect', false)));
    host.appendChild(row);
    host.appendChild(E('h3', 'sg-subhead', 'Roundrect · photo'));
    row = E('div', 'spec-row avatar-row');
    sizes.forEach(([s]) => row.appendChild(mk(s, 'rect', true)));
    host.appendChild(row);
  }

  /* ===================== FORM CONTROLS ===================== */
  function formControls() {
    // checkbox
    const cb = $('#checkbox-specimens');
    function chk(state, label) {
      const l = E('label', 'vp-check' + (state === 'disabled' ? ' is-disabled' : ''));
      const i = E('input'); i.type = 'checkbox';
      if (state === 'checked' || state === 'indeterminate') i.checked = true;
      if (state === 'disabled') i.disabled = true;
      const box = E('span', 'box', `<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg><span class="ind"></span>`);
      l.appendChild(i); l.appendChild(box); l.appendChild(E('span', null, label));
      if (state === 'indeterminate') setTimeout(() => i.indeterminate = true, 0);
      return l;
    }
    const crow = E('div', 'spec-row form-row');
    crow.appendChild(chk('off', 'Unchecked'));
    crow.appendChild(chk('checked', 'Checked'));
    crow.appendChild(chk('indeterminate', 'Indeterminate'));
    crow.appendChild(chk('disabled', 'Disabled'));
    cb.appendChild(crow);
    const csm = E('label', 'vp-check vp-check--sm');
    const ci = E('input'); ci.type = 'checkbox'; ci.checked = true;
    csm.appendChild(ci); csm.appendChild(E('span', 'box', `<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg><span class="ind"></span>`)); csm.appendChild(E('span', null, 'Small (16px)'));
    const csmrow = E('div', 'spec-row form-row'); csmrow.appendChild(csm); cb.appendChild(csmrow);

    // radio
    const rb = $('#radio-specimens');
    function rad(checked, label, disabled) {
      const l = E('label', 'vp-check vp-radio' + (disabled ? ' is-disabled' : ''));
      const i = E('input'); i.type = 'radio'; i.name = 'demo-radio'; i.checked = checked; i.disabled = disabled;
      l.appendChild(i); l.appendChild(E('span', 'box')); l.appendChild(E('span', null, label));
      return l;
    }
    const rrow = E('div', 'spec-row form-row');
    rrow.appendChild(rad(true, 'Selected'));
    rrow.appendChild(rad(false, 'Unselected'));
    rrow.appendChild(rad(false, 'Disabled', true));
    const rsm = E('label', 'vp-check vp-radio vp-check--sm');
    const rsi = E('input'); rsi.type = 'radio'; rsi.name = 'demo-radio2'; rsi.checked = true;
    rsm.appendChild(rsi); rsm.appendChild(E('span', 'box')); rsm.appendChild(E('span', null, 'Small (16px)'));
    rrow.appendChild(rsm);
    rb.appendChild(rrow);

    // switch
    const sw = $('#switch-specimens');
    function swi(size, on, disabled, label) {
      const cell = E('div', 'spec-cell');
      const l = E('label', `vp-switch vp-switch--${size}` + (disabled ? ' is-disabled' : ''));
      const i = E('input'); i.type = 'checkbox'; i.checked = on; i.disabled = disabled;
      const track = E('span', 'track'); track.appendChild(E('span', 'thumb'));
      l.appendChild(i); l.appendChild(track);
      cell.appendChild(l); cell.appendChild(E('span', 'spec-lbl', label));
      return cell;
    }
    const srow = E('div', 'spec-row form-row');
    srow.appendChild(swi('md', true, false, 'MD · on'));
    srow.appendChild(swi('md', false, false, 'MD · off'));
    srow.appendChild(swi('sm', true, false, 'SM · on'));
    srow.appendChild(swi('sm', false, false, 'SM · off'));
    srow.appendChild(swi('md', true, true, 'Disabled'));
    sw.appendChild(srow);
  }

  /* ===================== PROGRESS / SEPARATOR / SKELETON / ICON ===================== */
  function progressSpecimens() {
    const host = $('#progress-specimens'); if (!host) return;
    [['xs', 'XS · 6px', 35], ['sm', 'SM · 8px', 70]].forEach(([sz, lbl, pct]) => {
      const wrap = E('div'); wrap.style.cssText = 'max-width:420px;margin-bottom:18px';
      wrap.appendChild(E('div', 'spec-lbl', lbl)); wrap.style.marginBottom = '18px';
      const bar = E('div', `vp-progress vp-progress--${sz}`); bar.style.marginTop = '8px';
      bar.appendChild(E('div', 'bar', '')); bar.querySelector('.bar').style.width = pct + '%';
      wrap.appendChild(bar); host.appendChild(wrap);
    });
    const green = E('div'); green.style.maxWidth = '420px';
    const lab = E('div', 'vp-progress-labelled');
    lab.innerHTML = `<div class="pl-head"><span class="lbl">Onboarding complete</span><span class="pct">80%</span></div>`;
    const t = E('div', 'vp-progress vp-progress--sm green'); t.innerHTML = '<div class="bar" style="width:80%"></div>';
    lab.appendChild(t); green.appendChild(lab); host.appendChild(green);
  }
  function separatorSpecimens() {
    const host = $('#separator-specimens'); if (!host) return;
    const a = E('div'); a.style.maxWidth = '420px';
    a.innerHTML = `<div style="color:var(--color-text-muted);font-size:14px">Section one</div><hr class="vp-separator vp-separator--h"><div style="color:var(--color-text-muted);font-size:14px">Section two</div><div class="vp-separator--label" style="margin:16px 0">OR</div>`;
    const row = E('div'); row.style.cssText = 'display:flex;align-items:center;height:28px;margin-top:8px;color:var(--color-text-muted);font-size:14px';
    row.innerHTML = '<span>Inbox</span><span class="vp-separator vp-separator--v"></span><span>Archived</span><span class="vp-separator vp-separator--v"></span><span>Sent</span>';
    a.appendChild(row); host.appendChild(a);
  }
  function skeletonSpecimens() {
    const host = $('#skeleton-specimens'); if (!host) return;
    const grid = E('div'); grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px';
    // KPI card skeleton
    const c1 = E('div', 'vp-skel-card');
    c1.innerHTML = `<div class="vp-skel vp-skel--text" style="width:40%"></div><div class="vp-skel vp-skel--kpi"></div><div class="vp-skel vp-skel--text" style="width:60%"></div>`;
    // avatar + text row
    const c2 = E('div', 'vp-skel-card');
    const r = E('div', 'vp-skel-row'); r.innerHTML = `<div class="vp-skel vp-skel--avatar"></div><div class="grow"><div class="vp-skel vp-skel--title" style="width:70%"></div><div class="vp-skel vp-skel--text" style="width:45%"></div></div>`;
    c2.appendChild(r); c2.appendChild(E('div', 'vp-skel vp-skel--text')); c2.appendChild(E('div', 'vp-skel vp-skel--text', '')); c2.lastChild.style.width = '80%';
    // chart skeleton
    const c3 = E('div', 'vp-skel-card'); c3.innerHTML = `<div class="vp-skel vp-skel--text" style="width:50%"></div><div class="vp-skel vp-skel--chart"></div>`;
    grid.appendChild(c1); grid.appendChild(c2); grid.appendChild(c3); host.appendChild(grid);
  }
  function iconSlotSpecimens() {
    const host = $('#iconslot-specimens'); if (!host) return;
    const row = E('div', 'spec-row');
    [['sm', '16'], ['md', '20'], ['lg', '24']].forEach(([sz, px]) => {
      const cell = E('div', 'spec-cell');
      cell.appendChild(E('span', `vp-iconslot vp-iconslot--${sz}`, ICON.plus));
      cell.appendChild(E('span', 'spec-lbl', sz.toUpperCase() + ' · ' + px + 'px'));
      row.appendChild(cell);
    });
    host.appendChild(row);
  }

  function boot() {
    buttonPlayground(); buttonSpecimens();
    badgePlayground(); badgeSpecimens();
    avatarSpecimens(); formControls();
    progressSpecimens(); separatorSpecimens(); skeletonSpecimens(); iconSlotSpecimens();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
