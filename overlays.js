/* ============================================================================
   OVERLAYS — interactive launchers
   ============================================================================ */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const E = (t, c, h) => { const n = document.createElement(t); if (c) n.className = c; if (h != null) n.innerHTML = h; return n; };
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const I = {
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
    warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z"/><path d="M12 9v4M12 17h.01"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m2 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4v16h16v-7M18.5 2.5a2.1 2.1 0 013 3L12 15l-4 1 1-4z"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 012-2h10"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10l9-7 9 7v10a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 00-.1-1l2-1.6-2-3.4-2.4 1a7 7 0 00-1.7-1L14.5 2h-4l-.3 2.5a7 7 0 00-1.7 1l-2.4-1-2 3.4 2 1.6a7 7 0 000 2l-2 1.6 2 3.4 2.4-1a7 7 0 001.7 1l.3 2.5h4l.3-2.5a7 7 0 001.7-1l2.4 1 2-3.4-2-1.6a7 7 0 00.1-1z"/></svg>',
  };
  const btn = (label, onClick, variant) => { const b = E('button', `vp-btn vp-btn--${variant || 'outlined'} vp-btn--md vp-c-${variant === 'solid' ? 'primary' : 'secondary'}`, label); b.onclick = onClick; return b; };
  function seg(label, opts, cur, pick, fmt) { const w = E('div', 'pg-ctrl'); w.appendChild(E('label', null, label)); const s = E('div', 'sg-seg'); opts.forEach(o => { const b = E('button', o === cur ? 'is-on' : null, fmt ? fmt(o) : o); b.onclick = () => { s.querySelectorAll('button').forEach(x => x.classList.remove('is-on')); b.classList.add('is-on'); pick(o); }; s.appendChild(b); }); w.appendChild(s); return w; }

  function scrimIn(host) {
    let sc = host.querySelector('.ov-scrim');
    if (!sc) { sc = E('div', 'ov-scrim'); host.appendChild(sc); sc.addEventListener('click', e => { if (e.target === sc) close(sc); }); }
    return sc;
  }
  function open(sc) { sc.classList.add('is-open'); }
  function close(sc) { sc.classList.remove('is-open'); }

  /* ===================== MODAL SYSTEM ===================== */
  function modalSystem() {
    const host = $('#ov-modal'); if (!host) return;
    const st = { size: 'sm', header: 'left', type: 'standard' };
    const stage = host.querySelector('.ov-host');
    const sc = scrimIn(stage);

    function build() {
      sc.innerHTML = '';
      const danger = st.type === 'alert' || st.type === 'error';
      const palette = { success: ['success', I.info], warning: ['warning', I.warn], error: ['error', I.warn] }[st.type];
      const m = E('div', `ov-modal ov-modal--${st.size}`);
      const center = st.header === 'center' || st.type !== 'standard';
      const head = E('div', 'ov-head' + (center ? ' ov-head--center' : '') + (danger ? ' danger' : ''));
      const icon = st.type === 'alert' || st.type === 'error' ? I.warn : st.type === 'warning' ? I.warn : I.info;
      const titles = { alert: 'Delete this menu item?', confirmation: 'Publish menu changes?', success: 'Changes saved', warning: 'Unsaved changes', error: 'Couldn’t save changes' };
      const descs = { alert: 'This permanently removes “Wagyu Beef Set”. This can’t be undone.', confirmation: 'Your updated menu will go live for all customers immediately.', success: 'Your menu is now live for all customers.', warning: 'You have unsaved edits that will be lost if you leave now.', error: 'Something went wrong on our end. Please try again.' };
      const title = titles[st.type] || 'Modal title';
      const desc = descs[st.type] || 'Description text goes here for context.';
      head.innerHTML = `<span class="ov-ic">${icon}</span><div class="ov-htext"><h3>${title}</h3><p>${desc}</p></div>` + (center ? '' : `<button class="ov-x">${I.close}</button>`);
      if (palette) head.querySelector('.ov-ic').style.cssText = `background:var(--color-surface-${palette[0]});color:var(--color-text-${palette[0]})`;
      if (center) head.appendChild(E('button', 'ov-x', I.close));
      m.appendChild(head);
      if (st.type === 'standard') {
        const body = E('div', 'ov-body' + (center ? ' ov-body--center' : ''));
        body.innerHTML = '<div class="vp-field" style="max-width:none"><label>Label</label><div class="vp-input vp-input--md"><input placeholder="Placeholder text"></div><div class="helper">Helper text</div></div>';
        m.appendChild(body);
      }
      const foot = E('div', 'ov-foot' + (st.type !== 'standard' ? ' ov-foot--center' : ''));
      if (st.type === 'standard') foot.appendChild(E('span', 'grow', ''));
      foot.appendChild(btn('Cancel', () => close(sc), 'text'));
      const confirm = E('button', `vp-btn vp-btn--solid vp-btn--md vp-c-${danger ? 'danger' : 'primary'}`, danger ? 'Delete' : 'Save');
      confirm.onclick = () => close(sc); foot.appendChild(confirm);
      m.appendChild(foot);
      m.querySelectorAll('.ov-x').forEach(x => x.onclick = () => close(sc));
      sc.appendChild(m);
    }
    const ctrls = $('#ov-modal-ctrls');
    function refresh() { if (sc.classList.contains('is-open')) build(); }
    ctrls.appendChild(seg('Size', ['xs', 'sm', 'md', 'lg'], st.size, v => { st.size = v; refresh(); }, s => s.toUpperCase()));
    ctrls.appendChild(seg('Header', ['left', 'center'], st.header, v => { st.header = v; refresh(); }, cap));
    ctrls.appendChild(seg('Type', ['standard', 'confirmation', 'success', 'warning', 'error', 'alert'], st.type, v => { st.type = v; refresh(); }, cap));
    const launch = btn('Open modal', () => { build(); open(sc); }, 'solid');
    ctrls.appendChild(launch);
  }

  /* ===================== DRAWER SYSTEM ===================== */
  function drawerSystem() {
    const host = $('#ov-drawer'); if (!host) return;
    const stage = host.querySelector('.ov-host');
    const sc = scrimIn(stage);
    function buildDrawer(dir, size) {
      sc.innerHTML = '';
      const d = E('div', `ov-drawer ov-drawer--${dir} ov-drawer--${size}`);
      d.innerHTML = `<div class="ov-head"><span class="ov-ic">${I.gear}</span><div class="ov-htext"><h3>${cap(dir)} drawer</h3><p>Size ${size.toUpperCase()} · side panel</p></div><button class="ov-x">${I.close}</button></div>
        <div class="ov-body"><div class="vp-field" style="max-width:none;margin-bottom:16px"><label>Store name</label><div class="vp-input vp-input--md"><input value="Bella Forno"></div></div><p>Drawers host supplementary content — settings, filters, detail panels — without leaving the page.</p></div>
        <div class="ov-foot"><span class="grow"></span><button class="vp-btn vp-btn--text vp-btn--md vp-c-secondary ov-cancel">Cancel</button><button class="vp-btn vp-btn--solid vp-btn--md vp-c-primary ov-save">Save</button></div>`;
      sc.appendChild(d);
      d.querySelector('.ov-x').onclick = () => close(sc);
      d.querySelector('.ov-cancel').onclick = () => close(sc);
      d.querySelector('.ov-save').onclick = () => close(sc);
    }
    const launch = $('#ov-drawer-launch');
    let size = 'sm', curDir = null;
    launch.appendChild(seg('Size', ['xs', 'sm', 'md', 'lg'], size, v => { size = v; if (curDir && sc.classList.contains('is-open')) buildDrawer(curDir, size); }, s => s.toUpperCase()));
    const row = E('div', 'ov-launchers');
    ['right', 'left', 'bottom'].forEach(dir => row.appendChild(btn(cap(dir), () => { curDir = dir; buildDrawer(dir, size); open(sc); }, 'solid')));
    launch.appendChild(row);
    // proportional width reference (visible at any viewport)
    const ref = E('div'); ref.style.cssText = 'display:flex;flex-direction:column;gap:6px;margin-top:14px;max-width:340px';
    ref.appendChild(E('div', 'spec-lbl', 'Width scale (to proportion)'));
    [['XS', 390], ['SM', 660], ['MD', 800], ['LG', 1070]].forEach(([l, w]) => {
      const r = E('div'); r.style.cssText = 'display:flex;align-items:center;gap:10px;font-size:12px;color:var(--color-text-muted)';
      const bar = E('div'); bar.style.cssText = `height:14px;width:${(w / 1070) * 200}px;background:var(--color-brand-300);border-radius:3px`;
      r.innerHTML = `<b style="width:24px;color:var(--color-text-default)">${l}</b>`; r.appendChild(bar); r.appendChild(E('span', null, w + 'px'));
      ref.appendChild(r);
    });
    launch.appendChild(ref);
  }

  /* ===================== POPOVER ===================== */
  function popoverDemo() {
    const host = $('#ov-popover'); if (!host) return;
    const anchor = E('span', 'ov-pop-anchor');
    anchor.appendChild(btn('Show popover', null, 'outlined'));
    const pop = E('div', 'ov-popover', `<h5>Settlement schedule</h5><p>Payouts run every Monday at 09:00 GST. Funds from disputed charges are held until resolved.</p>`);
    anchor.appendChild(pop);
    anchor.querySelector('button').onclick = e => { e.stopPropagation(); anchor.classList.toggle('is-open'); };
    document.addEventListener('click', e => { if (!anchor.contains(e.target)) anchor.classList.remove('is-open'); });
    host.appendChild(anchor);
  }

  /* ===================== DROPDOWN MENU ===================== */
  function dropdownDemo() {
    const host = $('#ov-dropdown'); if (!host) return;
    const a = E('span', 'ov-dd-anchor');
    a.appendChild(btn('Actions ▾', null, 'outlined'));
    const menu = E('div', 'ov-menu', `
      <div class="ov-menu-label">Manage</div>
      <div class="ov-menu-item"><span class="mi-ic">${I.edit}</span>Edit item<span class="kbd">E</span></div>
      <div class="ov-menu-item"><span class="mi-ic">${I.copy}</span>Duplicate<span class="kbd">D</span></div>
      <div class="ov-menu-item"><span class="mi-ic">${I.share}</span>Share<span class="kbd">S</span></div>
      <div class="ov-menu-sep"></div>
      <div class="ov-menu-item danger"><span class="mi-ic">${I.trash}</span>Delete</div>`);
    a.appendChild(menu);
    a.querySelector('button').onclick = e => { e.stopPropagation(); a.classList.toggle('is-open'); };
    menu.querySelectorAll('.ov-menu-item').forEach(m => m.onclick = () => a.classList.remove('is-open'));
    document.addEventListener('click', e => { if (!a.contains(e.target)) a.classList.remove('is-open'); });
    host.appendChild(a);
  }

  /* ===================== CONTEXT MENU ===================== */
  function contextMenuDemo() {
    const host = $('#ov-context'); if (!host) return;
    const area = E('div'); area.style.cssText = 'border:1.5px dashed var(--color-border-default);border-radius:var(--radius-lg);padding:40px;text-align:center;color:var(--color-text-subtle);font-size:14px;background:var(--color-surface-subtle);cursor:context-menu';
    area.textContent = 'Right-click anywhere in this area';
    const menu = E('div', 'ov-menu ov-context', `
      <div class="ov-menu-item"><span class="mi-ic">${I.edit}</span>Rename</div>
      <div class="ov-menu-item"><span class="mi-ic">${I.copy}</span>Copy link</div>
      <div class="ov-menu-item"><span class="mi-ic">${I.share}</span>Move to…</div>
      <div class="ov-menu-sep"></div>
      <div class="ov-menu-item danger"><span class="mi-ic">${I.trash}</span>Delete</div>`);
    host.style.position = 'relative'; host.appendChild(area); host.appendChild(menu);
    area.addEventListener('contextmenu', e => {
      e.preventDefault();
      const r = host.getBoundingClientRect();
      menu.style.left = Math.min(e.clientX - r.left, r.width - 210) + 'px';
      menu.style.top = (e.clientY - r.top) + 'px';
      menu.classList.add('is-open');
    });
    document.addEventListener('click', () => menu.classList.remove('is-open'));
    menu.querySelectorAll('.ov-menu-item').forEach(m => m.onclick = () => menu.classList.remove('is-open'));
  }

  /* ===================== ACTION SHEET ===================== */
  function actionSheetDemo() {
    const host = $('#ov-sheet'); if (!host) return;
    const phone = E('div', 'ov-sheet-host');
    const title = E('div'); title.style.cssText = 'padding:20px;font-family:var(--font-family-heading);font-weight:700'; title.textContent = 'Order #1284';
    phone.appendChild(title);
    const opener = btn('Open actions', null, 'solid'); opener.style.margin = '0 20px';
    phone.appendChild(opener);
    const sc = E('div', 'ov-sheet-scrim');
    const sheet = E('div', 'ov-sheet', `<div class="grip"></div>
      <div class="ov-sheet-item">Mark as ready</div>
      <div class="ov-sheet-item">Print receipt</div>
      <div class="ov-sheet-item">Refund order</div>
      <div class="ov-sheet-item danger">Cancel order</div>
      <div class="ov-sheet-item cancel">Dismiss</div>`);
    sc.appendChild(sheet); phone.appendChild(sc);
    opener.onclick = () => sc.classList.add('is-open');
    sc.addEventListener('click', e => { if (e.target === sc || e.target.classList.contains('cancel') || e.target.classList.contains('ov-sheet-item')) sc.classList.remove('is-open'); });
    host.appendChild(phone);
  }

  /* ===================== COMMAND MENU ===================== */
  function commandMenuDemo() {
    const host = $('#ov-command'); if (!host) return;
    const stage = host.querySelector('.ov-host');
    const sc = scrimIn(stage);
    const items = [['Go to Dashboard', I.home, '⌘1'], ['View Payments', I.card, '⌘2'], ['Open Orders', I.bag, '⌘3'], ['Edit menu', I.edit, '⌘E'], ['Account settings', I.gear, '⌘,']];
    function build(filter) {
      sc.innerHTML = '';
      const cmd = E('div', 'ov-cmd');
      cmd.innerHTML = `<div class="ov-cmd-search">${I.search}<input placeholder="Type a command or search…"></div>`;
      const list = E('div', 'ov-cmd-list');
      items.filter(it => !filter || it[0].toLowerCase().includes(filter.toLowerCase())).forEach((it, i) => {
        list.appendChild(E('div', 'ov-cmd-item' + (i === 0 ? ' sel' : ''), `<span class="ci-ic">${it[1]}</span>${it[0]}<span class="kbd">${it[2]}</span>`));
      });
      cmd.appendChild(list); sc.appendChild(cmd);
      const input = cmd.querySelector('input');
      input.oninput = () => build(input.value);
      list.querySelectorAll('.ov-cmd-item').forEach(x => x.onclick = () => close(sc));
      setTimeout(() => input.focus(), 0);
    }
    $('#ov-command-launch').appendChild(btn('Open command menu  ⌘K', () => { build(''); open(sc); }, 'solid'));
  }

  function boot() { modalSystem(); drawerSystem(); popoverDemo(); dropdownDemo(); contextMenuDemo(); actionSheetDemo(); commandMenuDemo(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
