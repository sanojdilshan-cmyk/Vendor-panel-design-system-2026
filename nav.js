/* ============================================================================
   NAVIGATION RAIL — controller  (source structure: icon rail + sub-nav panel)
   - 80px icon rail (top-level sections) + 276px panel (active section sub-nav)
   - hash routing (#/analytics/sales) → deep links + back/forward restore state
   - active section's panel opens; active child highlighted; group stays expanded
   - responsive: desktop (rail+panel) · tablet (rail + flyout) · mobile (drawer)
   ============================================================================ */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const E = (t, c, h) => { const n = document.createElement(t); if (c) n.className = c; if (h != null) n.innerHTML = h; return n; };

  // ---- rail icons (24px) ----
  const IC = {
    dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>',
    analytics: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 14l3-4 3 3 4-6"/></svg>',
    orders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0"/></svg>',
    payments: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>',
    products: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 00-1-1.7l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.7l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><path d="M3.3 7L12 12l8.7-5M12 22V12"/></svg>',
    menus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 016.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>',
    reviews: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.9 6.3 6.9.7-5.1 4.6 1.4 6.8L12 17.8 5.9 20.4l1.4-6.8L2.2 9l6.9-.7z"/></svg>',
    links: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 007.5.5l3-3a5 5 0 00-7-7l-1.7 1.7M14 11a5 5 0 00-7.5-.5l-3 3a5 5 0 007 7l1.7-1.7"/></svg>',
    loyalty: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 00-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 000-7.8z"/></svg>',
    campaigns: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l18-5v12L3 13v5a1 1 0 001 1h2M11.6 16.8a3 3 0 01-5.8 0"/></svg>',
    reports: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 00-.1-1l2-1.6-2-3.4-2.4 1a7 7 0 00-1.7-1L14.5 2h-4l-.3 2.5a7 7 0 00-1.7 1l-2.4-1-2 3.4 2 1.6a7 7 0 000 2l-2 1.6 2 3.4 2.4-1a7 7 0 001.7 1l.3 2.5h4l.3-2.5a7 7 0 001.7-1l2.4 1 2-3.4-2-1.6a7 7 0 00.1-1z"/></svg>',
  };
  // sub-nav icons (20px) for analytics children + settings
  const SI = {
    overview: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    sales: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8M21 7v5M21 7h-5"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 016.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>',
    customer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0112 0M16 4a3.2 3.2 0 010 6.3M15.5 14.2A6 6 0 0121 20"/></svg>',
    operations: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    ai: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8zM18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9z"/></svg>',
    biz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h.01M9 13h.01M9 17h.01M15 9h.01M15 13h.01M15 17h.01"/></svg>',
    qr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M20 14v.01M14 20v.01M20 20v.01M17 17v3"/></svg>',
    profile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/></svg>',
    password: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/></svg>',
    notif: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0"/></svg>',
    sched: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M9 14l2 2 4-4"/></svg>',
  };
  const chevDown = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
  const chevLeft = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>';
  const burger = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>';
  const QL_MARK = '<span class="ql-logo" style="font-size:13px"><span class="ql-wm">q</span></span>';
  const QL_LOGO = '<span class="ql-logo" style="font-size:20px"><span class="ql-wm">qlub</span>'
    + '<svg class="ql-mark" viewBox="0 0 46 44" fill="currentColor"><circle cx="5" cy="5" r="3.6"/><circle cx="16" cy="5" r="3.6"/><circle cx="5" cy="22" r="3.6"/><circle cx="5" cy="39" r="3.6"/><circle cx="16" cy="39" r="3.6"/><circle cx="41" cy="5" r="3.6"/><circle cx="30" cy="5" r="3.6"/><circle cx="41" cy="22" r="3.6"/><circle cx="41" cy="39" r="3.6"/><circle cx="30" cy="39" r="3.6"/></svg></span>';
  const closeX = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>';
  const logoutIc = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>';

  // ---- route model ----  sections with `panel` get the 276px sub-nav panel
  const NAV = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { id: 'analytics', label: 'Analytics', icon: 'analytics', panel: {
      title: 'Analytics',
      groups: [{ label: 'Insights', items: [
        { id: 'overview',   label: 'Overview',           icon: 'overview' },
        { id: 'sales',      label: 'Sales Insights',     icon: 'sales' },
        { id: 'menu',       label: 'Menu Insights',      icon: 'menu' },
        { id: 'customer',   label: 'Customer Insights',  icon: 'customer' },
        { id: 'operations', label: 'Operations Insights', icon: 'operations' },
        { id: 'ai',         label: 'AI Performance',     icon: 'ai' },
      ]}],
    }},
    { id: 'orders', label: 'Orders', icon: 'orders', badge: '12' },
    { id: 'payments', label: 'Payments', icon: 'payments' },
    { id: 'products', label: 'Products', icon: 'products' },
    { id: 'menus', label: 'Menus', icon: 'menus' },
    { id: 'reviews', label: 'Reviews', icon: 'reviews' },
    { id: 'payment-links', label: 'Payment Links', icon: 'links' },
    { id: 'loyalty', label: 'Loyalty', icon: 'loyalty' },
    { id: 'campaigns', label: 'Campaigns', icon: 'campaigns' },
    { id: 'reports', label: 'Reports', icon: 'reports' },
  ];
  // footer Settings — real source sub-nav (Business / Profile settings)
  const FOOT = { id: 'settings', label: 'Settings', icon: 'settings', panel: {
    title: 'Settings',
    groups: [
      { label: 'Business Settings', items: [
        { id: 'restaurant', label: 'Restaurant details', icon: 'biz' },
        { id: 'menus-mgmt',  label: 'Menus',             icon: 'menu' },
        { id: 'qr',          label: 'QR codes',          icon: 'qr' },
      ]},
      { label: 'Profile Settings', items: [
        { id: 'profile',   label: 'Profile details',          icon: 'profile' },
        { id: 'password',  label: 'Password & authentication', icon: 'password' },
        { id: 'notif',     label: 'Notifications',            icon: 'notif' },
        { id: 'scheduled', label: 'Scheduled reports',        icon: 'sched' },
      ]},
    ],
  }};
  const ALL = NAV.concat([FOOT]);
  const SUBTXT = { overview: 'Operational KPIs at a glance', sales: 'Revenue, AOV and top items', menu: 'Item performance and mix', customer: 'Cohorts, retention and LTV', operations: 'Prep times and throughput', ai: 'Model accuracy and impact' };

  let mode = 'desktop';
  let panelOpen = true; // user collapse toggle

  function parseHash() {
    const h = (location.hash || '#/dashboard').replace(/^#\//, '');
    const [top, child] = h.split('/');
    return { top: top || 'dashboard', child: child || null };
  }
  function sectionOf(top) { return ALL.find(n => n.id === top) || NAV[0]; }
  function firstChild(sec) { return sec.panel ? sec.panel.groups[0].items[0].id : null; }

  function build(host) {
    const proto = E('div', 'nav-proto');
    const rail = E('aside', 'nav-rail');
    const panel = E('aside', 'nav-panel');
    const main = E('div', 'nav-main');
    const scrim = E('div', 'nav-scrim');

    const brand = E('div', 'nr-brand'); rail.appendChild(brand);
    const scroll = E('div', 'nr-scroll'); rail.appendChild(scroll);
    const foot = E('div', 'nr-foot'); rail.appendChild(foot);

    const topbar = E('div', 'nav-topbar');
    const bg = E('button', 'nav-burger', burger);
    const crumb = E('div', 'nav-crumb');
    topbar.appendChild(bg); topbar.appendChild(crumb);
    const canvas = E('div', 'nav-canvas');
    main.appendChild(topbar); main.appendChild(canvas);

    const fs = E('div', 'nav-fullscreen');

    proto.appendChild(rail); proto.appendChild(panel); proto.appendChild(main); proto.appendChild(scrim); proto.appendChild(fs);
    host.appendChild(proto);

    const go = (top, child) => { location.hash = '#/' + top + (child ? '/' + child : ''); };

    function railBtn(item) {
      const { top } = parseHash();
      const b = E('button', 'rail-item' + (top === item.id ? ' is-active' : ''));
      b.innerHTML = `<span class="ri-ic">${IC[item.icon]}</span><span class="ri-label">${item.label}</span>` + (item.badge ? `<span class="ri-badge">${item.badge}</span>` : '');
      b.onclick = () => { panelOpen = true; go(item.id, firstChild(item)); };
      return b;
    }

    function renderRail() {
      brand.innerHTML = QL_MARK;
      scroll.innerHTML = '';
      NAV.forEach(item => scroll.appendChild(railBtn(item)));
      foot.innerHTML = ''; foot.appendChild(railBtn(FOOT));
    }

    function renderPanel() {
      const { top, child } = parseHash();
      const sec = sectionOf(top);
      const hasPanel = !!sec.panel && panelOpen;
      panel.classList.toggle('is-hidden', !hasPanel);
      if (!sec.panel) { panel.innerHTML = ''; return; }
      panel.innerHTML = '';
      const collapse = E('button', 'np-collapse', chevLeft);
      collapse.title = 'Collapse';
      collapse.onclick = () => { panelOpen = false; renderPanel(); };
      panel.appendChild(collapse);
      panel.appendChild(E('div', 'np-title', sec.panel.title));
      const list = E('div', 'np-list');
      sec.panel.groups.forEach(grp => {
        if (grp.label) {
          const wrap = E('div', 'np-group is-open');
          const head = E('button', 'np-group-head', `<span>${grp.label}</span><span class="gh-chev">${chevDown}</span>`);
          head.onclick = () => wrap.classList.toggle('is-open');
          wrap.appendChild(head);
          const sub = E('div', 'np-group-sub');
          grp.items.forEach(it => sub.appendChild(panelItem(sec, it, child, go)));
          wrap.appendChild(sub);
          list.appendChild(wrap);
          if (grp !== sec.panel.groups[sec.panel.groups.length - 1]) list.appendChild(E('div', 'np-divider'));
        } else {
          grp.items.forEach(it => list.appendChild(panelItem(sec, it, child, go)));
        }
      });
      panel.appendChild(list);
    }

    function panelItem(sec, it, child, go) {
      const b = E('button', 'np-item' + (child === it.id ? ' is-active' : ''));
      b.innerHTML = `<span class="npi-ic">${SI[it.icon] || ''}</span><span class="npi-label">${it.label}</span>`;
      b.onclick = () => go(sec.id, it.id);
      return b;
    }

    function renderFullscreen() {
      const { top, child } = parseHash();
      fs.innerHTML = '';
      // header: logo + close
      const head = E('div', 'nav-fs-head');
      head.innerHTML = QL_LOGO;
      const close = E('button', 'nav-fs-close', closeX);
      close.onclick = () => proto.classList.remove('mobile-open');
      head.appendChild(close);
      fs.appendChild(head);
      // body: full IA
      const body = E('div', 'nav-fs-body');
      NAV.forEach(item => {
        if (item.panel) {
          const grp = E('div', 'nav-fs-group' + (top === item.id ? ' is-open' : ''));
          const head2 = E('button', 'nav-fs-item' + (top === item.id ? ' is-active' : ''));
          head2.innerHTML = `<span class="fi-ic">${IC[item.icon]}</span><span class="fi-label">${item.label}</span><span class="fi-chev">${chevDown}</span>`;
          head2.onclick = () => { grp.classList.toggle('is-open'); };
          grp.appendChild(head2);
          const sub = E('div', 'nav-fs-sub');
          item.panel.groups.forEach(g => g.items.forEach(c => {
            const si = E('button', 'nav-fs-subitem' + (top === item.id && child === c.id ? ' is-active' : ''));
            si.textContent = c.label;
            si.onclick = () => { go(item.id, c.id); proto.classList.remove('mobile-open'); };
            sub.appendChild(si);
          }));
          grp.appendChild(sub);
          body.appendChild(grp);
        } else {
          const it = E('button', 'nav-fs-item' + (top === item.id ? ' is-active' : ''));
          it.innerHTML = `<span class="fi-ic">${IC[item.icon]}</span><span class="fi-label">${item.label}</span>` + (item.badge ? `<span class="fi-badge">${item.badge}</span>` : '');
          it.onclick = () => { go(item.id); proto.classList.remove('mobile-open'); };
          body.appendChild(it);
        }
      });
      fs.appendChild(body);
      // footer: profile + settings + logout
      const ft = E('div', 'nav-fs-foot');
      const prof = E('div', 'nav-fs-profile');
      prof.innerHTML = `<span class="vp-avatar vp-avatar--md vp-avatar--round" style="background:var(--color-brand-500);color:#fff;font-weight:700">BF</span><div class="fp-meta"><div class="fp-name">Bella Forno</div><div class="fp-mail">orders@bellaforno.com</div></div>`;
      ft.appendChild(prof);
      const setBtn = E('button', 'nav-fs-item' + (top === FOOT.id ? ' is-active' : ''));
      setBtn.innerHTML = `<span class="fi-ic">${IC.settings}</span><span class="fi-label">Settings</span>`;
      setBtn.onclick = () => { go(FOOT.id, firstChild(FOOT)); proto.classList.remove('mobile-open'); };
      ft.appendChild(setBtn);
      const logout = E('button', 'nav-fs-item logout');
      logout.innerHTML = `<span class="fi-ic">${logoutIc}</span><span class="fi-label">Log out</span>`;
      ft.appendChild(logout);
      fs.appendChild(ft);
    }

    function renderContent() {
      const { top, child } = parseHash();
      const sec = sectionOf(top);
      let title = sec.label, sub = '', crumbHtml = `<b>${sec.label}</b>`;
      if (sec.panel && child) {
        let found; sec.panel.groups.forEach(g => g.items.forEach(i => { if (i.id === child) found = i; }));
        found = found || sec.panel.groups[0].items[0];
        title = found.label; sub = SUBTXT[found.id] || '';
        crumbHtml = `${sec.label} <span style="opacity:.5">/</span> <b>${found.label}</b>`;
      }
      crumb.innerHTML = crumbHtml;
      canvas.innerHTML = `<div class="pg-eyebrow">${sec.panel && child ? sec.label : 'Vendor Panel'}</div>
        <div class="pg-h">${title}</div>
        <div class="pg-sub">${sub || 'The ' + title + ' screen. Navigation state is hash-driven, so deep links and browser back/forward restore the active item and keep its section panel open.'}</div>
        <div class="pg-skel">
          <div class="vp-skel-card"><div class="vp-skel vp-skel--text" style="width:40%"></div><div class="vp-skel vp-skel--kpi"></div><div class="vp-skel vp-skel--text" style="width:60%"></div></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
            <div class="vp-skel-card"><div class="vp-skel vp-skel--text" style="width:50%"></div><div class="vp-skel vp-skel--chart"></div></div>
            <div class="vp-skel-card"><div class="vp-skel vp-skel--text" style="width:50%"></div><div class="vp-skel vp-skel--chart"></div></div>
          </div>
        </div>`;
    }

    function applyMode() {
      proto.classList.toggle('is-tablet', mode === 'tablet');
      proto.classList.toggle('is-mobile', mode === 'mobile');
      if (mode !== 'mobile') proto.classList.remove('mobile-open');
      renderAll();
    }
    function renderAll() { renderRail(); renderPanel(); renderContent(); renderFullscreen(); }

    bg.onclick = () => proto.classList.add('mobile-open');
    scrim.onclick = () => proto.classList.remove('mobile-open');
    window.addEventListener('hashchange', () => { panelOpen = true; renderAll(); if (mode === 'mobile') proto.classList.remove('mobile-open'); });

    applyMode();
    return { setMode(m) { mode = m; panelOpen = true; applyMode(); } };
  }

  function boot() {
    const host = $('#nav-proto-host'); if (!host) return;
    if (!location.hash) location.hash = '#/analytics/overview';
    const ctrl = build(host);
    document.querySelectorAll('[data-navmode]').forEach(btn => {
      btn.onclick = () => {
        document.querySelectorAll('[data-navmode]').forEach(b => b.classList.remove('is-on'));
        btn.classList.add('is-on');
        ctrl.setMode(btn.getAttribute('data-navmode'));
      };
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
