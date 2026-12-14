/* =========================================================================
   ICPP 2026 — rendering & interactions
   Reads the unchanged program data (js/data.js) and renders the redesign.
   ========================================================================= */
(function () {
  'use strict';

  const $  = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const initials = (name) => name
    .replace(/\(.*?\)/g, '')
    .replace(/^(To be announced|TBC)$/i, 'TBA')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  const TRACK_COLORS = Object.fromEntries(
    Object.entries(TRACKS).map(([code, t]) => [code, t.color])
  );

  /* Compact labels for the speaker cards. */
  const SHORT_THEME = {
    NF: 'Fusion',
    FP: 'Fundamental',
    SAP: 'Space',
    LPI: 'Laser',
    PBPA: 'Accelerators',
    LAP: 'Applied',
    CSCP: 'Complex',
    PDD: 'Diagnostics'
  };

  /* Map free-text theme names onto the eight track codes. */
  function themeCode(label) {
    const s = String(label).toLowerCase();
    if (s.includes('fusion')) return 'NF';
    if (s.includes('fundamental')) return 'FP';
    if (s.includes('space') || s.includes('astro')) return 'SAP';
    if (s.includes('laser')) return 'LPI';
    if (s.includes('accelerat')) return 'PBPA';
    if (s.includes('complex') || s.includes('coupled')) return 'CSCP';
    if (s.includes('diagnostic') || s.includes('device')) return 'PDD';
    if (s.includes('low temp') || s.includes('applied')) return 'LAP';
    return 'FP';
  }

  /* ------------------------------------------------------------- header */
  const menuBtn = $('#menuBtn');
  const navLinks = $('#navLinks');

  menuBtn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  navLinks.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      navLinks.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  /* ------------------------------------------------------ theme & to-top */
  const rootEl = document.documentElement;
  const themeBtn = $('#themeBtn');
  const themeMeta = $('meta[name="theme-color"]');

  function applyTheme(light) {
    rootEl.dataset.theme = light ? 'light' : 'dark';
    if (themeBtn) themeBtn.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    if (themeMeta) themeMeta.setAttribute('content', light ? '#f4f7fb' : '#04060b');
  }
  applyTheme(rootEl.dataset.theme === 'light');
  if (themeBtn) themeBtn.addEventListener('click', () => {
    const light = rootEl.dataset.theme !== 'light';
    applyTheme(light);
    try { localStorage.setItem('icpp-theme', light ? 'light' : 'dark'); } catch (e) {}
  });

  const toTop = $('#toTop');
  if (toTop) {
    const onScroll = () => toTop.classList.toggle('is-visible', window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------------------------------------------------------- countdown
     Optional: the live site may replace the countdown with a closed message.
     Only run the timer when its elements exist. */
  if ($('#countdown')) {
    const target = Date.parse('2026-12-06T09:00:00+05:30');
    const cd = {
      d: $('[data-cd="d"]'),
      h: $('[data-cd="h"]'),
      m: $('[data-cd="m"]'),
      s: $('[data-cd="s"]')
    };
    const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

    function tick() {
      const diff = target - Date.now();
      if (diff <= 0) {
        if (cd.d) cd.d.textContent = '00';
        if (cd.h) cd.h.textContent = '00';
        if (cd.m) cd.m.textContent = '00';
        if (cd.s) cd.s.textContent = '00';
        const label = $('.countdown-label');
        if (label) label.textContent = 'Congress is live';
        return;
      }
      const sec = Math.floor(diff / 1000);
      if (cd.d) cd.d.textContent = pad(Math.floor(sec / 86400));
      if (cd.h) cd.h.textContent = pad(Math.floor((sec % 86400) / 3600));
      if (cd.m) cd.m.textContent = pad(Math.floor((sec % 3600) / 60));
      if (cd.s) cd.s.textContent = pad(sec % 60);
    }
    tick();
    setInterval(tick, 1000);
  }

  /* --------------------------------------------------------------- tabs */
  const tabsEl = $('#dayTabs');
  const panelEl = $('#programPanel');
  let activeDay = 0;

  DAYS.forEach((day, i) => {
    const b = document.createElement('button');
    b.className = 'tab';
    b.type = 'button';
    b.id = 'tab-' + day.id;
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    b.setAttribute('aria-controls', 'programPanel');
    b.tabIndex = i === 0 ? 0 : -1;
    b.innerHTML =
      `<span class="dow">${esc(day.dow)}</span>` +
      `<span class="num">${esc(day.num)}</span>`;
    b.addEventListener('click', () => selectDay(i));
    b.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const next = (i + (e.key === 'ArrowRight' ? 1 : DAYS.length - 1)) % DAYS.length;
      selectDay(next);
      tabsEl.children[next].focus();
    });
    tabsEl.appendChild(b);
  });

  function selectDay(i) {
    activeDay = i;
    Array.from(tabsEl.children).forEach((t, idx) => {
      t.setAttribute('aria-selected', idx === i ? 'true' : 'false');
      t.tabIndex = idx === i ? 0 : -1;
    });
    panelEl.setAttribute('aria-labelledby', 'tab-' + DAYS[i].id);
    panelEl.innerHTML = renderDay(DAYS[i]);
    if (tabsEl.children[i].scrollIntoView) {
      tabsEl.children[i].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }

  const TAG = {
    break: 'Break',
    meal: 'Meal',
    social: 'Social',
    info: 'Info',
    highlight: 'Special'
  };

  function timeCell(range) {
    const parts = String(range).split(' – ');
    if (parts.length !== 2) return esc(range);
    return `${esc(parts[0])}<br><span class="sep">–</span> ${esc(parts[1])}`;
  }

  function renderDay(day) {
    let html = `
      <div class="day-intro">
        <div class="day-top">
          <span class="day-chip">${esc(day.label)}</span>
          <span class="day-date">${esc(day.date)}</span>
        </div>
        <h3>${esc(day.title)}</h3>
        <p>${esc(day.blurb)}</p>
      </div>
      <ul class="tl">`;

    day.items.forEach((item) => {
      if (item.type === 'single') {
        const kind = item.kind || 'info';
        html += `
          <li class="tl-item" data-kind="${esc(kind)}">
            <span class="time">${timeCell(item.time)}</span>
            <div class="what">
              <div class="ev">
                <b>${esc(item.title)}</b>
                <span class="tag tag-${esc(kind)}">${TAG[kind] || 'Event'}</span>
              </div>
              ${item.note ? `<small>${esc(item.note)}</small>` : ''}
            </div>
          </li>`;
        return;
      }

      if (item.type === 'plenary') {
        html += `
          <li class="tl-item is-plenary">
            <span class="time">${timeCell(item.time)}</span>
            <div class="what">
              <div class="sess-head">
                <span class="ttl">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m12 3 2.4 5.6L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.6-.4L12 3Z"/></svg>
                  ${esc(item.title)}
                </span>
                <span class="count">${item.people.length} talks</span>
              </div>
              ${(item.chair || item.room) ? `<div class="sess-meta">${item.room ? `<span class="room">${esc(item.room)}</span>` : ''}${item.chair ? `<span class="chair">Chair: ${esc(item.chair)}</span>` : ''}</div>` : ''}
              <ul class="pl-list">`;

        item.people.forEach((p) => {
          const tba = /^(to be announced|tbc)$/i.test(String(p[1]).trim());
          const start = String(p[0]).split(' – ')[0];
          const bits = String(p[2] || '').split(' · ');
          const affil = bits.slice(0, -1).join(' · ') || bits[0] || '';
          const theme = bits.length > 1 ? bits[bits.length - 1] : '';
          html += `
                <li${tba ? ' class="tba"' : ''}>
                  <span class="t">${esc(start)}</span>
                  <span class="who">
                    <b>${esc(p[1])}</b>
                    <small>${esc(affil)}${theme ? ` · ${esc(theme)}` : ''}</small>
                  </span>
                </li>`;
        });

        html += `
              </ul>
            </div>
          </li>`;
        return;
      }

      if (item.type === 'sessions') {
        html += `
          <li class="tl-item is-sessions">
            <span class="time">${timeCell(item.time)}</span>
            <div class="what">
              <div class="sess-head">
                <span class="ttl">${esc(item.title)}</span>
                <span class="count">${item.tracks.length} tracks</span>
              </div>
              <div class="tracks">`;

        item.tracks.forEach(([code, names, room, chair]) => {
          const color = TRACK_COLORS[code] || 'var(--cyan)';
          const rendered = names.map((n) => {
            const isOral = /\((?:Oral|ORAL-CSCP)\)$/i.test(n);
            const isTbc = /^TBC/i.test(n);
            const clean = n.replace(/\s*\(Oral\)$/i, '').replace(/\s*\(Oral-CSCP\)$/i, '');
            if (isTbc) return `<span class="tbc">${esc(clean)}</span>`;
            return `<span class="nm">${esc(clean)}</span>${isOral ? ' <span class="oral">(oral)</span>' : ''}`;
          }).join(', ');

          html += `
                <div class="track" style="--tc:${color}">
                  <span class="tcode">${esc(code)}${room ? `<span class="troom">${esc(room)}</span>` : ''}</span>
                  <span class="tnames">${rendered}${chair ? `<span class="tchair">Chair: ${esc(chair)}</span>` : ''}</span>
                </div>`;
        });

        html += `
              </div>
            </div>
          </li>`;
      }
    });

    return html + `</ul>`;
  }

  selectDay(0);

  /* ------------------------------------------------------------- themes */
  $('#themeGrid').innerHTML = THEMES.map((t) => `
    <div class="theme" style="--tc:${t.color}">
      <span class="theme-code">${esc(t.code)}</span>
      <span class="theme-body">
        <b>${esc(t.title)}</b>
        <small>${esc(t.sub)}</small>
      </span>
      <span class="theme-dot" aria-hidden="true"></span>
    </div>`).join('');

  /* ----------------------------------------------------------- speakers */
  $('#speakerGrid').innerHTML = PLENARY.map(([name, affil, theme, img, country, focus]) => {
    const code = themeCode(theme);
    const color = TRACK_COLORS[code];
    const src = img && /^data:/.test(img) ? img : `${img}?v=20261207`;
    const photo = img
      ? `<img src="${esc(src)}" alt="Portrait of ${esc(name)}" loading="lazy" width="640" height="640"
             onerror="this.parentNode.classList.add('is-mono');this.remove();">`
      : `<span class="initials" aria-hidden="true">${esc(initials(name))}</span>`;

    return `
      <article class="spk">
        <div class="spk-photo${img ? '' : ' is-mono'}">${photo}
          ${country ? `<span class="spk-country">${esc(country)}</span>` : ''}
        </div>
        <div class="info">
          <b>${esc(name)}</b>
          <small>${esc(affil)}</small>
          ${focus ? `<p class="spk-focus">${esc(focus)}</p>` : ''}
          <span class="spk-theme" style="--tc:${color}" title="${esc(theme)}"><i></i>${esc(code)} · ${esc(SHORT_THEME[code] || theme)}</span>
        </div>
      </article>`;
  }).join('');

  /* ------------------------------------------------- invited speakers */
  const invGrid   = $('#invitedGrid');
  const invCount  = $('#invitedCount');

  function renderInvited() {
    invCount.textContent = INVITED.length;

    invGrid.innerHTML = INVITED.map(([name, affil]) => `
      <div class="inv">
        <span class="inv-av" aria-hidden="true">${esc(initials(name))}</span>
        <span class="inv-body">
          <b>${esc(name)}</b>
          <small>${esc(affil)}</small>
        </span>
      </div>`).join('');
  }

  renderInvited();

  /* ------------------------------------------------------------- social */
  $('#socialGrid').innerHTML = SOCIAL.map((s) => `
    <article class="soc" style="--ac:${s.accent}">
      <div class="soc-top">
        <span class="soc-date">${esc(s.date)}</span>
        <span class="soc-time">${esc(s.time)}</span>
      </div>
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.desc)}</p>
    </article>`).join('');

})();
