/* ============================================================================
   STYLEGUIDE APP — shared shell behaviour
   - injects the sidebar nav (single source of truth)
   - font toggle (Montserrat ⇄ Inter — the planned migration, one token flip)
   - breakpoint toggle (Desktop / Tablet / Mobile responsive token modes)
   - theme toggle (Light / Dark — shows the token chain re-theming)
   - copy-to-clipboard for swatches, token names, code blocks
   ============================================================================ */
(function () {
  // ---- navigation model -----------------------------------------------------
  const NAV = [
    { group: 'Overview', items: [
      { id: 'index',       label: 'Introduction', href: 'index.html' },
      { id: 'brand',       label: 'Brand assets',  href: 'Brand.html#logo' },
    ]},
    { group: 'Foundations', items: [
      { id: 'colors',      label: 'Color',          href: 'Foundations.html#colors' },
      { id: 'typography',  label: 'Typography',      href: 'Foundations.html#typography' },
      { id: 'spacing',     label: 'Spacing',         href: 'Foundations.html#spacing' },
      { id: 'radius',      label: 'Radius & Border', href: 'Foundations.html#radius' },
      { id: 'elevation',   label: 'Elevation',       href: 'Foundations.html#elevation' },
      { id: 'grid',        label: 'Grid & Layout',   href: 'Foundations.html#grid' },
      { id: 'motion',      label: 'Motion & Z-index',href: 'Foundations.html#motion' },
    ]},
    { group: 'Atoms', items: [
      { id: 'a-button', label: 'Button',       href: 'Atoms.html#button' },
      { id: 'a-badge',  label: 'Badge',        href: 'Atoms.html#badge' },
      { id: 'a-avatar', label: 'Avatar',       href: 'Atoms.html#avatar' },
      { id: 'a-form',   label: 'Form controls', href: 'Atoms.html#form' },
      { id: 'a-progress', label: 'Progress',   href: 'Atoms.html#progress' },
      { id: 'a-misc',   label: 'Separator · Skeleton', href: 'Atoms.html#misc' },
    ]},
    { group: 'Molecules', items: [
      { id: 'm-input', label: 'Input & Select', href: 'Molecules.html#input' },
      { id: 'm-tabs',  label: 'Tabs',           href: 'Molecules.html#tabs' },
      { id: 'm-tip',   label: 'Tooltip & nav',  href: 'Molecules.html#tooltip' },
      { id: 'm-group', label: 'Button group',   href: 'Molecules.html#button-group' },
      { id: 'm-acc',   label: 'Accordion',      href: 'Molecules.html#accordion' },
    ]},
    { group: 'Organisms', items: [
      { id: 'o-table', label: 'Table',      href: 'Organisms.html#table' },
      { id: 'o-alert', label: 'Alert',      href: 'Organisms.html#alert' },
      { id: 'o-nav',   label: 'Navigation', href: 'Navigation.html#rail' },
      { id: 'ov',      label: 'Overlays',   href: 'Overlays.html#modal' },
      { id: 'o-modal', label: 'Upload',     href: 'Organisms.html#modal' },
      { id: 'o-date',  label: 'Date picker', href: 'Organisms.html#datepicker' },
    ]},
    { group: 'Charts & Product', items: [
      { id: 'c-charts',  label: 'Charts',  href: 'Charts.html#charts' },
      { id: 'c-widgets', label: 'Widgets', href: 'Product.html#widgets' },
    ]},
    { group: 'Patterns', items: [
      { id: 'p-empty', label: 'Empty / Loading / Error', href: 'Patterns.html#states' },
    ]},
  ];

  // ---- dark theme overrides (semantic re-map; demonstrates token chain) ------
  const DARK_CSS = `
    :root[data-theme="dark"] {
      --color-surface-page: #0f1320;
      --color-surface-default: #161b2b;
      --color-surface-raised: #1b2133;
      --color-surface-subtle: #1b2133;
      --color-text-default: #eef0f6;
      --color-text-muted: #aab2c5;
      --color-text-subtle: #7a829a;
      --color-border-default: #2a3147;
      --color-border-divider: #222840;
      --color-gray-50: #1b2133;
      --color-gray-100: #232a3f;
      --color-state-hover-overlay: rgba(255,255,255,0.05);
      --color-surface-secondary: rgba(125,0,212,0.18);
      --shadow-xs: 0 1px 2px rgba(0,0,0,0.5);
      --shadow-card: 0 5px 22px rgba(0,0,0,0.45), 0 0 0 0.5px rgba(255,255,255,0.04);
      --shadow-md: 0 4px 18px rgba(0,0,0,0.5);
      --shadow-lg: 0 7px 34px rgba(0,0,0,0.55);
    }
    :root[data-theme="dark"] .sg-topbar { background: rgba(22,27,43,0.82); }
    :root[data-theme="dark"] .sg-code { background: #0a0d17; }
    :root[data-theme="dark"] .sg-swatch .chip { border-color: rgba(255,255,255,0.08); }
  `;

  const INTER = "'Inter', -apple-system, BlinkMacSystemFont, sans-serif";
  const MONTS = "'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif";

  // ---- helpers ---------------------------------------------------------------
  function el(tag, cls, html) { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }

  let toastTimer;
  function toast(msg) {
    let t = document.querySelector('.sg-toast');
    if (!t) { t = el('div', 'sg-toast'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 1500);
  }

  function copy(text, msg) {
    navigator.clipboard && navigator.clipboard.writeText(text);
    toast(msg || ('Copied ' + text));
  }

  // ---- sidebar ---------------------------------------------------------------
  function renderSidebar(activeId) {
    const side = document.querySelector('.sg-sidebar');
    if (!side) return;
    const brand = el('a', 'sg-brand');
    brand.href = 'index.html';
    brand.style.textDecoration = 'none';
    brand.style.color = 'inherit';
    brand.innerHTML = `<div class="sg-brand-mark">V</div>
      <div class="sg-brand-text"><b>Vendor Panel</b><span>Design System · 2026</span></div>`;
    side.appendChild(brand);

    const nav = el('nav', 'sg-nav');
    NAV.forEach(grp => {
      const g = el('div', 'sg-nav-group');
      g.appendChild(el('h4', null, grp.group));
      grp.items.forEach(it => {
        const a = el('a', 'sg-nav-link' + (it.soon ? ' is-soon' : '') + (it.id === activeId ? ' is-active' : ''));
        if (it.href && !it.soon) a.href = it.href;
        a.innerHTML = `<span class="dot"></span><span>${it.label}</span>` + (it.soon ? '<span class="soon">Soon</span>' : '');
        g.appendChild(a);
      });
      nav.appendChild(g);
    });
    side.appendChild(nav);
  }

  // ---- topbar controls -------------------------------------------------------
  function applyFont(font) {
    const root = document.documentElement;
    if (font === 'Inter') { root.style.setProperty('--font-family-body', INTER); root.style.setProperty('--font-family-heading', INTER); }
    else { root.style.setProperty('--font-family-body', MONTS); root.style.setProperty('--font-family-heading', MONTS); }
    localStorage.setItem('sg-font', font);
  }
  function applyBp(bp) {
    document.documentElement.setAttribute('data-bp', bp);
    localStorage.setItem('sg-bp', bp);
    document.querySelectorAll('[data-bp-col]').forEach(c => c.classList.toggle('sg-bp-active', c.getAttribute('data-bp-col') === bp));
  }
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('sg-theme', theme);
  }

  function seg(label, options, current, onPick) {
    const wrap = el('div'); wrap.style.display = 'flex'; wrap.style.alignItems = 'center'; wrap.style.gap = '7px';
    wrap.appendChild(el('span', 'sg-control-label', label));
    const s = el('div', 'sg-seg');
    options.forEach(opt => {
      const b = el('button', opt === current ? 'is-on' : null, opt);
      b.onclick = () => { s.querySelectorAll('button').forEach(x => x.classList.remove('is-on')); b.classList.add('is-on'); onPick(opt); };
      s.appendChild(b);
    });
    wrap.appendChild(s);
    return wrap;
  }

  function renderControls() {
    const host = document.querySelector('.sg-controls');
    if (!host) return;
    const font = localStorage.getItem('sg-font') || 'Montserrat';
    const bp = localStorage.getItem('sg-bp') || 'desktop';
    const theme = localStorage.getItem('sg-theme') || 'light';
    host.appendChild(seg('Font', ['Montserrat', 'Inter'], font, applyFont));
    host.appendChild(seg('Breakpoint', ['desktop', 'tablet', 'mobile'].map(cap), cap(bp), v => applyBp(v.toLowerCase())));
    host.appendChild(seg('Theme', ['Light', 'Dark'], cap(theme), v => applyTheme(v.toLowerCase())));
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  // ---- copy wiring (event delegation) ---------------------------------------
  function wireCopy() {
    document.addEventListener('click', e => {
      const sw = e.target.closest('.sg-swatch');
      if (sw && sw.dataset.copy) {
        copy(sw.dataset.copy, 'Copied ' + sw.dataset.copy);
        sw.classList.add('copied'); setTimeout(() => sw.classList.remove('copied'), 900);
        return;
      }
      const tn = e.target.closest('.tname');
      if (tn) { copy(tn.textContent.trim(), 'Copied var name'); return; }
      const cp = e.target.closest('.sg-code .copy');
      if (cp) { const code = cp.closest('.sg-code'); const raw = code.getAttribute('data-raw') || code.innerText; copy(raw, 'Copied snippet'); }
    });
  }

  // ---- boot ------------------------------------------------------------------
  function boot() {
    renderSidebar(document.body.getAttribute('data-page'));
    renderControls();
    wireCopy();
    applyFont(localStorage.getItem('sg-font') || 'Montserrat');
    applyBp(localStorage.getItem('sg-bp') || 'desktop');
    applyTheme(localStorage.getItem('sg-theme') || 'light');
    const style = el('style'); style.textContent = DARK_CSS; document.head.appendChild(style);

    // scroll-spy for in-page section nav
    const links = [...document.querySelectorAll('.sg-nav-link')];
    const map = {};
    links.forEach(l => { const h = l.getAttribute('href') || ''; const i = h.indexOf('#'); if (i > -1) map[h.slice(i + 1)] = l; });
    const secs = [...document.querySelectorAll('.sg-section[id]')];
    if (secs.length) {
      const io = new IntersectionObserver(ents => {
        ents.forEach(en => {
          if (en.isIntersecting) {
            links.forEach(l => l.classList.remove('is-active'));
            const cur = map[en.target.id]; if (cur) cur.classList.add('is-active');
          }
        });
      }, { rootMargin: '-72px 0px -70% 0px' });
      secs.forEach(s => io.observe(s));
    }
  }

  window.SG = { copy, toast, applyFont, applyBp, applyTheme };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
