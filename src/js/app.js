/* =========================================================================
   ICPP 2026 — interactions & rendering
   ========================================================================= */
(function () {
  'use strict';

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const initials = (name) => name.replace(/\(.*?\)/g, '').trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -------------------- Day tabs -------------------- */
  const tabsEl = $('#dayTabs');
  const panelEl = $('#programPanel');
  let activeDay = 0;

  DAYS.forEach((day, i) => {
    const b = document.createElement('button');
    b.className = 'day-tab' + (i === 0 ? ' active' : '');
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    b.dataset.index = i;
    b.innerHTML =
      `<span class="dt-num">${esc(day.num)}</span>` +
      `<span class="dt-meta"><span class="dt-dow">${esc(day.dow)} · Dec</span><span class="dt-lbl">${esc(day.label)}</span></span>`;
    b.addEventListener('click', () => selectDay(i));
    tabsEl.appendChild(b);
  });

  function selectDay(i) {
    activeDay = i;
    $$('.day-tab').forEach((t, idx) => {
      t.classList.toggle('active', idx === i);
      t.setAttribute('aria-selected', idx === i ? 'true' : 'false');
    });
    renderDay(DAYS[i]);
    const tab = tabsEl.children[i];
    if (tab && tab.scrollIntoView) tab.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest', inline: 'center' });
  }

  /* -------------------- Program rendering -------------------- */
  function renderDay(day) {
    let html = `
      <div class="day-intro" data-num="${esc(day.num)}">
        <div class="day-intro-top">
          <span class="day-chip">${esc(day.label)}</span>
          <span class="day-date">${esc(day.date)}</span>
        </div>
        <h3>${esc(day.title)}</h3>
        <p>${esc(day.blurb)}</p>
      </div>
      <div class="timeline">`;

    day.items.forEach((item, idx) => {
      const delay = Math.min(idx * 0.035, 0.4);
      html += `<div class="tl-item" data-kind="${esc(item.kind || 'session')}" style="animation-delay:${delay}s">
        <div class="tl-time">${item.time.split(' – ').map(esc).join('<br>– ')}</div>
        <span class="tl-node" aria-hidden="true"></span>
        <div class="tl-content">`;

      if (item.type === 'single') {
        const kind = item.kind || 'info';
        const tagText = { break: 'Break', meal: 'Meal', social: 'Social', info: 'Info', highlight: 'Special' }[kind] || 'Event';
        html += `<div class="event" data-kind="${esc(kind)}">
          <div class="event-title">${esc(item.title)} <span class="event-tag tag-${esc(kind)}">${tagText}</span></div>
          ${item.note ? `<div class="event-note">${esc(item.note)}</div>` : ''}
        </div>`;
      }

      else if (item.type === 'plenary') {
        html += `<div class="plenary-block">
          <div class="plenary-head"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.4 5.6L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.6-.4L12 3Z"/></svg>${esc(item.title)}</div>
          <div class="plenary-list">`;
        item.people.forEach((p) => {
          const tba = /^to be announced$/i.test(p[1]);
          html += `<div class="plenary-row${tba ? ' is-tba' : ''}">
            <div class="pr-time">${esc(p[0])}</div>
            <div class="pr-person"><span class="plenary-avatar">${tba ? 'TBA' : esc(initials(p[1]))}</span>
              <div><div class="pr-name">${esc(p[1])}</div><div class="pr-desc">${esc(p[2])}</div></div>
            </div>
          </div>`;
        });
        html += `</div></div>`;
      }

      else if (item.type === 'sessions') {
        html += `<div class="sessions-block">
          <div class="sessions-head"><strong>${esc(item.title)}</strong><span>${item.tracks.length} parallel tracks</span></div>
          <div class="session-grid">`;
        item.tracks.forEach(([code, speakers]) => {
          const t = TRACKS[code] || { code, name: code, color: '#94a3b8', glyph: '•' };
          html += `<div class="track-card" data-track="${esc(code)}" style="--tc:${esc(t.color)}">
            <div class="track-head">
              <span class="track-glyph" aria-hidden="true">${esc(t.glyph)}</span>
              <div><div class="track-name">${esc(t.name)}</div><div class="track-code">${esc(t.code)}</div></div>
            </div>
            <ul class="speaker-list">`;
          speakers.forEach((s) => {
            const oral = /oral/i.test(s);
            html += `<li class="${oral ? 'oral' : ''}">${esc(s)}</li>`;
          });
          html += `</ul></div>`;
        });
        html += `</div></div>`;
      }

      html += `</div></div>`;
    });
    html += `</div>`;
    panelEl.innerHTML = html;
    applyFocus();
  }

  /* -------------------- Legend + focus -------------------- */
  const legend = $('#legendItems');
  const focusSelect = $('#focusSelect');
  Object.values(TRACKS).forEach((t) => {
    const el = document.createElement('span');
    el.className = 'legend-item';
    el.innerHTML = `<span class="legend-dot" style="background:${esc(t.color)}"></span>${esc(t.name)} (${esc(t.code)})`;
    legend.appendChild(el);
    const opt = document.createElement('option');
    opt.value = t.code;
    opt.textContent = t.name;
    focusSelect.appendChild(opt);
  });

  function applyFocus() {
    const val = focusSelect.value;
    document.body.classList.toggle('focus-on', !!val);
    $$('.track-card', panelEl).forEach((card) => card.classList.toggle('is-focused', !!val && card.dataset.track === val));
  }
  focusSelect.addEventListener('change', applyFocus);

  /* -------------------- Themes -------------------- */
  const themeGrid = $('#themeGrid');
  THEMES.forEach((t) => {
    const c = document.createElement('article');
    c.className = 'theme-card';
    c.style.setProperty('--tc', t.color);
    c.innerHTML = `<span class="theme-code">${esc(t.code)}</span>
      <div class="theme-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${esc(t.icon)}"/></svg></div>
      <h3>${esc(t.title)}</h3><p>${esc(t.sub)}</p>`;
    themeGrid.appendChild(c);
  });

  /* -------------------- Speakers -------------------- */
  const palette = [
    ['#22d3ee', '#3b82f6'], ['#a78bfa', '#ec4899'], ['#f472b6', '#f59e0b'],
    ['#4ade80', '#22d3ee'], ['#fbbf24', '#fb7185'], ['#38bdf8', '#818cf8']
  ];
  const spGrid = $('#speakerGrid');
  PLENARY.forEach((p, i) => {
    const [name, aff, topic, photo] = p;
    const [c1, c2] = palette[i % palette.length];
    const c = document.createElement('article');
    c.className = 'speaker-card';
    const pic = photo
      ? `<img class="sp-photo" src="${esc(photo)}" alt="${esc(name)}" loading="lazy" decoding="async"
           onload="this.classList.add('loaded')" onerror="this.remove()">`
      : '';
    c.innerHTML = `<div class="sp-avatar" style="--c1:${c1};--c2:${c2}">
        <span class="sp-initials">${esc(initials(name))}</span>${pic}
      </div>
      <div><div class="sp-name">${esc(name)}</div><div class="sp-aff">${esc(aff)}</div><div class="sp-topic">${esc(topic)}</div></div>`;
    spGrid.appendChild(c);
  });

  const invGrid = $('#invitedGrid');
  if (invGrid) {
    INVITED.forEach(([name, aff]) => {
      const el = document.createElement('div');
      el.className = 'invited-card';
      el.innerHTML = `<span class="iv-chip">${esc(initials(name))}</span>
        <div><div class="iv-name">${esc(name)}</div><div class="iv-aff">${esc(aff)}</div></div>`;
      invGrid.appendChild(el);
    });
    const count = $('#invitedCount');
    if (count) count.textContent = INVITED.length + ' speakers';
  }

  /* -------------------- Social -------------------- */
  const socialIcons = {
    toast: '<path d="M8 22h8m-8 0V12m8 10V12M5 12h14l-1-4H6l-1 4Zm3-4V5a3 3 0 0 1 6 0v3"/>',
    dance: '<circle cx="13" cy="4" r="2"/><path d="m7 21 3-5-2-3 3-4 4 3 3 1m-8 8 2-8 4 2 3 6"/>',
    banquet: '<path d="M4 3v7a4 4 0 0 0 8 0V3M8 3v18M17 3c2 2 2 6 0 8v10"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>'
  };
  const socialGrid = $('#socialGrid');
  SOCIAL.forEach((s) => {
    const c = document.createElement('article');
    c.className = 'social-card';
    c.style.setProperty('--ac', s.accent);
    c.innerHTML = `<div class="sc-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${socialIcons[s.icon] || socialIcons.toast}</svg></div>
      <div class="sc-when">${esc(s.date)} · ${esc(s.time)}</div>
      <h3>${esc(s.title)}</h3><p>${esc(s.desc)}</p>`;
    socialGrid.appendChild(c);
  });

  /* -------------------- Initial render -------------------- */
  selectDay(0);

  /* -------------------- Countdown -------------------- */
  const target = new Date('2026-12-06T08:15:00+05:30').getTime();
  const cd = { d: $('#cdDays'), h: $('#cdHours'), m: $('#cdMins'), s: $('#cdSecs') };
  function tickCountdown() {
    const diff = target - Date.now();
    if (diff <= 0) {
      cd.d.textContent = cd.h.textContent = cd.m.textContent = cd.s.textContent = '00';
      const label = $('.countdown-label');
      if (label) label.textContent = 'The congress is underway';
      return;
    }
    const sec = Math.floor(diff / 1000);
    cd.d.textContent = String(Math.floor(sec / 86400)).padStart(2, '0');
    cd.h.textContent = String(Math.floor((sec % 86400) / 3600)).padStart(2, '0');
    cd.m.textContent = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    cd.s.textContent = String(sec % 60).padStart(2, '0');
  }
  tickCountdown();
  setInterval(tickCountdown, 1000);

  /* -------------------- Scroll UI -------------------- */
  const header = $('#header');
  const progress = $('#scrollProgress');
  const toTop = $('#toTop');
  const sections = ['program', 'themes', 'speakers', 'social'].map((id) => $('#' + id));
  const navLinks = $$('.nav-link');
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle('scrolled', y > 30);
    progress.style.width = (docH > 0 ? (y / docH) * 100 : 0) + '%';
    toTop.classList.toggle('visible', y > 600);

    let current = '';
    sections.forEach((s) => { if (s && s.getBoundingClientRect().top <= 140) current = s.id; });
    navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));

  /* -------------------- Dark / light mode -------------------- */
  const themeToggle = $('#themeToggle');
  const rootEl = document.documentElement;
  const themeMeta = $('meta[name="theme-color"]');
  function applyTheme(light) {
    rootEl.dataset.theme = light ? 'light' : 'dark';
    if (themeToggle) themeToggle.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    if (themeMeta) themeMeta.setAttribute('content', light ? '#f5f7fb' : '#070a18');
  }
  applyTheme(rootEl.dataset.theme !== 'dark');
  if (themeToggle) themeToggle.addEventListener('click', () => {
    const light = rootEl.dataset.theme !== 'light';
    applyTheme(light);
    try { localStorage.setItem('icpp-theme', light ? 'light' : 'dark'); } catch (e) {}
  });

  /* -------------------- Mobile menu -------------------- */
  const menuToggle = $('#menuToggle');
  const navLinksEl = $('#navLinks');
  menuToggle.addEventListener('click', () => {
    const open = navLinksEl.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  $$('.nav-link').forEach((l) => l.addEventListener('click', () => {
    navLinksEl.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));

  /* -------------------- Reveal on scroll -------------------- */
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* -------------------- Plasma field animation (hero) --------------------
     Soft drifting particles following magnetic field lines and a few faint
     rings. Additive blending, 30 fps cap, 0.8 render scale. */
  const canvas = $('#plasmaCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d', { alpha: true });
    const DARK = ['#67e8f9', '#22d3ee', '#a78bfa', '#f472b6'];
    const LIGHT = ['#0e7490', '#0891b2', '#6d28d9', '#be185d'];
    const SCALE = 0.8;
    const FRAME_MS = 1000 / 30;
    let W = 0, H = 0, t = 0, raf = 0, lastDraw = 0, parts = [];

    function spawn(seed) {
      return {
        x: seed ? Math.random() * W : -8,
        y: Math.random() * H,
        life: seed ? Math.random() * 240 : 0,
        max: 220 + Math.random() * 380,
        speed: 0.45 + Math.random() * 1.05,
        size: 0.6 + Math.random() * 1.2,
        idx: (Math.random() * 4) | 0
      };
    }

    function resize() {
      const r = canvas.getBoundingClientRect();
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      canvas.width = Math.round(W * SCALE);
      canvas.height = Math.round(H * SCALE);
      ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
      parts = Array.from({ length: Math.min(90, Math.max(36, Math.round(W / 14))) }, () => spawn(true));
    }

    function fieldAt(x, y) {
      const s = 0.003;
      return Math.sin(y * s + t * 0.01) * 0.9 + Math.cos((x + y) * s * 0.7 - t * 0.007) * 0.6;
    }

    function drawRings(light) {
      const cx = W * 0.78, cy = H * 0.5;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.0012);
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.ellipse(0, 0, W * (0.10 + i * 0.05), H * (0.14 + i * 0.07), i * 0.32, 0, Math.PI * 2);
        ctx.strokeStyle = light
          ? (i % 2 ? 'rgba(109,40,217,.22)' : 'rgba(8,145,178,.24)')
          : (i % 2 ? 'rgba(139,92,246,.12)' : 'rgba(34,211,238,.14)');
        ctx.lineWidth = 0.9;
        ctx.setLineDash([2, 12 + i * 3]);
        ctx.lineDashOffset = -t * (0.2 + i * 0.03);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.restore();
    }

    function drawFrame() {
      const light = document.documentElement.dataset.theme === 'light';
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,.12)';
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';

      drawRings(light);
      const palette = light ? LIGHT : DARK;
      for (const p of parts) {
        const a = fieldAt(p.x, p.y);
        const nx = p.x + Math.cos(a) * p.speed;
        const ny = p.y + Math.sin(a) * p.speed * 0.75;
        const fade = Math.sin(Math.PI * Math.min(1, p.life / p.max));
        ctx.globalAlpha = light ? 0.25 + fade * 0.5 : 0.12 + fade * 0.4;
        ctx.strokeStyle = palette[p.idx];
        ctx.lineWidth = p.size;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(nx, ny); ctx.stroke();
        p.x = nx; p.y = ny; p.life++;
        if (p.life > p.max || p.x < -20 || p.x > W + 20 || p.y < -20 || p.y > H + 20) {
          Object.assign(p, spawn(false));
        }
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      t++;
    }

    function loop(ts) {
      raf = requestAnimationFrame(loop);
      if (ts - lastDraw < FRAME_MS) return;
      lastDraw = ts;
      drawFrame();
    }

    resize();
    if (reduced) drawFrame();
    else raf = requestAnimationFrame(loop);

    let rt;
    window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(resize, 180); });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else if (!reduced) { cancelAnimationFrame(raf); lastDraw = 0; raf = requestAnimationFrame(loop); }
    });
  }
})();