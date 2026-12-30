/* ==========================================================================
   VELOCITY — behaviour
   Sections: utils · state · header · hero · filters · grid · modal ·
             lightbox · about · contact · init
   Depends on data.js (CARS, CATEGORIES, HERO_IDS, imgUrl, imgSet, COMMONS_PAGE)
   ========================================================================== */
(() => {
  'use strict';

  /* ---------- utils ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const fmt = (n) => n.toLocaleString('en-US');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const byId = (id) => CARS.find((c) => c.id === id);
  const fullName = (c) => `${c.make} ${c.name}`;
  const ARROW = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

  document.documentElement.classList.add('js');

  /* Images that fail to load (offline, blocked) fall back to a styled panel. */
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement)) return;
    const holder = img.closest('.card-media, .about-photo, .modal-hero, .thumb');
    if (holder) holder.classList.add('img-failed');
  }, true);

  /* Focus trap for dialogs. */
  function trapFocus(container, e) {
    if (e.key !== 'Tab') return;
    const items = $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', container)
      .filter((el) => el.offsetParent !== null || el === document.activeElement);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------- state ---------- */
  const state = { q: '', category: 'All', make: 'All', sort: 'featured' };
  let visible = CARS.slice();

  /* ---------- header ---------- */
  const header = $('#siteHeader');
  const menuToggle = $('#menuToggle');

  function setMenu(open) {
    header.classList.toggle('nav-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  function initHeader() {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    menuToggle.addEventListener('click', () => setMenu(!header.classList.contains('nav-open')));
    $$('#nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    window.addEventListener('resize', () => { if (window.innerWidth > 860) setMenu(false); });

    /* Highlight the link for the section in view. */
    const links = $$('#nav a[data-section]');
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.toggle('active', a.dataset.section === en.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['home', 'gallery', 'about', 'contact'].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* ---------- hero slideshow ---------- */
  function initHero() {
    const wrap = $('#heroSlides');
    const dotsWrap = $('#heroDots');
    const caption = $('#heroCaption');
    const slideCars = HERO_IDS.map(byId).filter(Boolean);
    let idx = 0;
    let timer = null;

    slideCars.forEach((car, i) => {
      const file = car.images[0];
      const slide = document.createElement('div');
      slide.className = 'hero-slide' + (i === 0 ? ' active' : '');
      slide.innerHTML = `<img src="${imgUrl(file, 1920)}" srcset="${imgSet(file, [1280, 1920])}" sizes="100vw" alt="" decoding="async" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
      wrap.appendChild(slide);

      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Show ${fullName(car)}`);
      dot.setAttribute('aria-selected', String(i === 0));
      dot.addEventListener('click', () => { show(i); start(); });
      dotsWrap.appendChild(dot);
    });

    const slides = $$('.hero-slide', wrap);
    const dots = $$('.hero-dot', dotsWrap);

    function setCaption(car) {
      $('#heroMake').textContent = car.make;
      $('#heroName').textContent = car.name;
      $('#heroSpec').textContent = `${fmt(car.hp)} hp · ${car.mph} mph`;
      caption.setAttribute('aria-label', `View details: ${fullName(car)}`);
    }
    function show(i) {
      idx = i;
      slides.forEach((s, k) => s.classList.toggle('active', k === i));
      dots.forEach((d, k) => { d.classList.toggle('active', k === i); d.setAttribute('aria-selected', String(k === i)); });
      caption.classList.add('swap');
      setTimeout(() => { setCaption(slideCars[i]); caption.classList.remove('swap'); }, 350);
    }
    function start() {
      stop();
      if (reduceMotion || slides.length < 2) return;
      timer = setInterval(() => show((idx + 1) % slides.length), 7000);
    }
    function stop() { if (timer) clearInterval(timer); timer = null; }

    setCaption(slideCars[0]);
    caption.addEventListener('click', () => openCar(slideCars[idx].id));
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    start();
  }

  /* ---------- filters ---------- */
  function renderChips() {
    const makes = [];
    CARS.forEach((c) => { if (!makes.includes(c.make)) makes.push(c.make); });

    const build = (host, values, key) => {
      host.innerHTML = ['All', ...values]
        .map((v) => `<button class="chip" type="button" data-key="${key}" data-value="${v}" aria-pressed="${state[key] === v}">${v}</button>`)
        .join('');
    };
    build($('#categoryChips'), CATEGORIES, 'category');
    build($('#makeChips'), makes, 'make');

    [$('#categoryChips'), $('#makeChips')].forEach((host) => {
      host.addEventListener('click', (e) => {
        const chip = e.target.closest('.chip');
        if (!chip) return;
        state[chip.dataset.key] = chip.dataset.value;
        syncChips();
        update();
      });
    });
  }
  function syncChips() {
    $$('.chip').forEach((c) => c.setAttribute('aria-pressed', String(state[c.dataset.key] === c.dataset.value)));
  }

  function computeVisible() {
    const tokens = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    let list = CARS.filter((c) => {
      if (state.category !== 'All' && c.category !== state.category) return false;
      if (state.make !== 'All' && c.make !== state.make) return false;
      if (!tokens.length) return true;
      const hay = `${c.make} ${c.name} ${c.engine} ${c.category} ${c.year} ${c.origin}`.toLowerCase();
      return tokens.every((t) => hay.includes(t));
    });
    const sorters = {
      featured: null,
      power: (a, b) => b.hp - a.hp,
      speed: (a, b) => b.mph - a.mph,
      newest: (a, b) => b.year - a.year,
      name: (a, b) => fullName(a).localeCompare(fullName(b))
    };
    if (sorters[state.sort]) list = list.slice().sort(sorters[state.sort]);
    return list;
  }

  /* ---------- grid ---------- */
  const grid = $('#grid');
  let revealObserver = null;

  function cardHTML(car) {
    const file = car.images[0];
    return `
    <article class="card" data-id="${car.id}">
      <div class="card-media" data-label="${fullName(car)}">
        <img src="${imgUrl(file, 960)}" srcset="${imgSet(file, [500, 960, 1280])}"
             sizes="(min-width: 1200px) 31vw, (min-width: 800px) 46vw, 92vw"
             alt="${fullName(car)}" width="960" height="640" loading="lazy" decoding="async">
        <span class="tag">${car.category}</span>
      </div>
      <div class="card-body">
        <div class="card-top"><span class="make">${car.make}</span><span class="year">${car.year}</span></div>
        <h3>${car.name}</h3>
        <p class="engine">${car.engine}</p>
        <dl class="mini">
          <div><dt>Power</dt><dd>${fmt(car.hp)}<small>hp</small></dd></div>
          <div><dt>Top speed</dt><dd>${car.mph}<small>mph</small></dd></div>
        </dl>
        <button class="btn btn-ghost" type="button" data-open="${car.id}" aria-label="View details: ${fullName(car)}">View Details ${ARROW}</button>
      </div>
    </article>`;
  }

  function renderGrid() {
    grid.innerHTML = visible.map(cardHTML).join('');
    $('#empty').hidden = visible.length > 0;
    $('#resultCount').textContent = `Showing ${visible.length} of ${CARS.length} cars`;

    const cards = $$('.card', grid);
    if (!('IntersectionObserver' in window)) { cards.forEach((c) => c.classList.add('in')); return; }
    if (revealObserver) revealObserver.disconnect();
    let order = 0;
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.style.setProperty('--d', String(Math.min(order++ % 6, 5)));
        en.target.classList.add('in');
        revealObserver.unobserve(en.target);
      });
      order = 0;
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    cards.forEach((c) => revealObserver.observe(c));
  }

  function update() {
    visible = computeVisible();
    renderGrid();
  }

  function initGrid() {
    grid.addEventListener('click', (e) => {
      const card = e.target.closest('.card');
      if (card) openCar(card.dataset.id);
    });

    let t = null;
    $('#searchInput').addEventListener('input', (e) => {
      clearTimeout(t);
      t = setTimeout(() => { state.q = e.target.value.trim(); update(); }, 120);
    });
    $('#sortSelect').addEventListener('change', (e) => { state.sort = e.target.value; update(); });
    $('#resetFilters').addEventListener('click', () => {
      state.q = ''; state.category = 'All'; state.make = 'All'; state.sort = 'featured';
      $('#searchInput').value = ''; $('#sortSelect').value = 'featured';
      syncChips(); update();
    });
  }

  /* ---------- modal ---------- */
  const modal = $('#modal');
  const mImg = $('#mImg');
  let current = null;
  let currentPhoto = 0;
  let lastFocus = null;
  let pushed = false;

  const navList = () => (visible.some((c) => c.id === (current && current.id)) ? visible : CARS);

  function setModalPhoto(i, animate = true) {
    currentPhoto = i;
    const file = current.images[i];
    const apply = () => {
      mImg.src = imgUrl(file, 1280);
      mImg.srcset = imgSet(file, [960, 1280, 1920]);
      mImg.sizes = '(min-width: 1100px) 55vw, 100vw';
      mImg.alt = `${fullName(current)}, photograph ${i + 1} of ${current.images.length}`;
      $('#mHero').classList.remove('img-failed');
      mImg.classList.remove('fading');
    };
    if (animate && !reduceMotion) { mImg.classList.add('fading'); setTimeout(apply, 200); } else apply();
    $$('.thumb', $('#mThumbs')).forEach((t, k) => t.setAttribute('aria-current', String(k === i)));
  }

  function renderModal(car) {
    current = car;
    $('#mEyebrow').textContent = `${car.category} · ${car.year}`;
    $('#mName').textContent = car.name;
    $('#mMake').textContent = `${car.make} · ${car.origin}`;
    $('#mDesc').textContent = car.description;
    $('#mEngine').textContent = car.engine;
    $('#mEngineLong').textContent = car.engineLong;

    $('#mThumbs').innerHTML = car.images.map((f, i) => `
      <button class="thumb" type="button" data-i="${i}" aria-label="Show photograph ${i + 1}" aria-current="${i === 0}">
        <img src="${imgUrl(f, 500)}" alt="" loading="lazy" decoding="async">
      </button>`).join('');

    const specs = [
      ['Engine', car.engine],
      ['Power', `${fmt(car.hp)} hp`],
      ['Torque', car.torque],
      ['Top speed', `${car.mph} mph (${Math.round(car.mph * 1.609)} km/h)`],
      ['0–60 mph', `${car.zeroTo60.toFixed(1)} s`],
      ['Transmission', car.transmission],
      ['Drivetrain', car.drivetrain],
      ['Model year', String(car.year)],
      ['Class', car.category]
    ];
    $('#mSpecs').innerHTML = specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');

    /* Performance bars scale against the best figure in the collection. */
    const maxHp = Math.max(...CARS.map((c) => c.hp));
    const maxMph = Math.max(...CARS.map((c) => c.mph));
    const bestAccel = Math.min(...CARS.map((c) => c.zeroTo60));
    const bars = [
      ['Power', `${fmt(car.hp)}<small>hp</small>`, car.hp / maxHp],
      ['Top speed', `${car.mph}<small>mph</small>`, car.mph / maxMph],
      ['Acceleration', `${car.zeroTo60.toFixed(1)}<small>s to 60</small>`, bestAccel / car.zeroTo60]
    ];
    $('#mBars').innerHTML = bars.map(([label, val, ratio]) => `
      <div class="bar-row">
        <div class="bar-head"><span>${label}</span><span class="bar-val">${val}</span></div>
        <div class="bar"><i data-w="${Math.round(ratio * 100)}"></i></div>
      </div>`).join('') + '<p class="bar-note">Bars are scaled against the strongest car in the collection.</p>';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      $$('#mBars .bar i').forEach((el) => { el.style.width = el.dataset.w + '%'; });
    }));

    const list = navList();
    const i = list.findIndex((c) => c.id === car.id);
    const prev = list[(i - 1 + list.length) % list.length];
    const next = list[(i + 1) % list.length];
    $('#mPrevName').textContent = fullName(prev);
    $('#mNextName').textContent = fullName(next);
    $('#mPrev').dataset.id = prev.id;
    $('#mNext').dataset.id = next.id;

    setModalPhoto(0, false);
  }

  function openCar(id, { push = true } = {}) {
    const car = byId(id);
    if (!car) return;
    const wasOpen = modal.classList.contains('open');
    if (!wasOpen) lastFocus = document.activeElement;
    renderModal(car);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock');
    modal.scrollTop = 0;
    if (!wasOpen) setTimeout(() => $('#modalClose').focus({ preventScroll: true }), 50);

    const hash = '#car-' + id;
    if (location.hash !== hash) {
      try {
        if (push && !wasOpen) { history.pushState({ car: id }, '', hash); pushed = true; }
        else history.replaceState({ car: id }, '', hash);
      } catch (_) { /* file:// or sandboxed contexts may refuse history updates */ }
    }
  }

  function hideModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lock');
    $$('#mBars .bar i').forEach((el) => { el.style.width = '0'; });
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    current = null;
  }

  function closeModal() {
    if (!modal.classList.contains('open')) return;
    if (pushed) { pushed = false; try { history.back(); return; } catch (_) { /* fall through */ } }
    try { if (location.hash.startsWith('#car-')) history.replaceState(null, '', '#gallery'); } catch (_) { /* ignore */ }
    hideModal();
  }

  function stepCar(btn) {
    if (btn.dataset.id) openCar(btn.dataset.id, { push: false });
  }

  function initModal() {
    $('#modalClose').addEventListener('click', closeModal);
    $('#mPrev').addEventListener('click', (e) => stepCar(e.currentTarget));
    $('#mNext').addEventListener('click', (e) => stepCar(e.currentTarget));
    $('#mThumbs').addEventListener('click', (e) => {
      const t = e.target.closest('.thumb');
      if (t) setModalPhoto(Number(t.dataset.i));
    });
    $('#mHero').addEventListener('click', () => openLightbox(current, currentPhoto));

    window.addEventListener('popstate', () => {
      const m = location.hash.match(/^#car-(.+)$/);
      if (m && byId(m[1])) openCar(m[1], { push: false });
      else if (modal.classList.contains('open')) { pushed = false; hideModal(); }
    });
    modal.addEventListener('keydown', (e) => { if (!lightbox.classList.contains('open')) trapFocus(modal, e); });
  }

  /* ---------- lightbox ---------- */
  const lightbox = $('#lightbox');
  const lbImg = $('#lbImg');
  let lbCar = null;
  let lbIndex = 0;

  function showLightbox(i) {
    lbIndex = (i + lbCar.images.length) % lbCar.images.length;
    const file = lbCar.images[lbIndex];
    const apply = () => {
      lbImg.src = imgUrl(file, 1920);
      lbImg.alt = `${fullName(lbCar)}, photograph ${lbIndex + 1} of ${lbCar.images.length}`;
      lbImg.classList.remove('fading');
    };
    if (reduceMotion) apply(); else { lbImg.classList.add('fading'); setTimeout(apply, 180); }
    $('#lbCaption').textContent = `${fullName(lbCar)} · ${lbIndex + 1} / ${lbCar.images.length}`;
    $('#lbSource').href = COMMONS_PAGE(file);
  }
  function openLightbox(car, i = 0) {
    lbCar = car;
    lightbox.classList.toggle('single', car.images.length < 2);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    showLightbox(i);
    setTimeout(() => $('#lbClose').focus({ preventScroll: true }), 50);
  }
  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    if (current) { setModalPhoto(lbIndex, false); $('#mHero').focus({ preventScroll: true }); }
  }
  function initLightbox() {
    $('#lbClose').addEventListener('click', closeLightbox);
    $('#lbPrev').addEventListener('click', () => showLightbox(lbIndex - 1));
    $('#lbNext').addEventListener('click', () => showLightbox(lbIndex + 1));
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox || e.target.classList.contains('lb-stage')) closeLightbox(); });
    lightbox.addEventListener('keydown', (e) => trapFocus(lightbox, e));

    let startX = null;
    lightbox.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    lightbox.addEventListener('touchend', (e) => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(dx) > 50 && lbCar.images.length > 1) showLightbox(lbIndex + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  /* ---------- keyboard ---------- */
  function initKeys() {
    document.addEventListener('keydown', (e) => {
      if (lightbox.classList.contains('open')) {
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowRight') showLightbox(lbIndex + 1);
        else if (e.key === 'ArrowLeft') showLightbox(lbIndex - 1);
        return;
      }
      if (modal.classList.contains('open')) {
        if (e.key === 'Escape') closeModal();
        else if (e.key === 'ArrowRight') stepCar($('#mNext'));
        else if (e.key === 'ArrowLeft') stepCar($('#mPrev'));
        return;
      }
      if (e.key === 'Escape') setMenu(false);
    });
  }

  /* ---------- about ---------- */
  function initAbout() {
    const feature = byId('porsche-911-gt3-rs');
    const file = feature.images[0];
    const img = $('#aboutImg');
    img.src = imgUrl(file, 1280);
    img.srcset = imgSet(file, [960, 1280, 1920]);
    img.sizes = '(min-width: 860px) 46vw, 100vw';
    img.alt = fullName(feature);
    $('#aboutCaption').textContent = `${fullName(feature)} · ${feature.year}`;

    const makes = new Set(CARS.map((c) => c.make)).size;
    const peak = Math.max(...CARS.map((c) => c.hp));
    const targets = { cars: CARS.length, makes, peak };
    const nums = $$('[data-stat]');
    nums.forEach((el) => { el.textContent = fmt(targets[el.dataset.stat]); });

    if (reduceMotion || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1500;
        const tick = (now) => {
          const p = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          nums.forEach((el) => { el.textContent = fmt(Math.round(targets[el.dataset.stat] * eased)); });
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.6 });
    io.observe($('#aboutStats'));
  }

  /* ---------- contact ---------- */
  function initContact() {
    const form = $('#contactForm');
    const status = $('#formStatus');
    const fields = [
      { id: 'cName', err: 'cNameErr', test: (v) => v.length >= 2, msg: 'Please enter your name.' },
      { id: 'cEmail', err: 'cEmailErr', test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), msg: 'Please enter a valid email address.' },
      { id: 'cMessage', err: 'cMessageErr', test: (v) => v.length >= 10, msg: 'Your message needs at least 10 characters.' }
    ];
    const check = (f) => {
      const input = document.getElementById(f.id);
      const ok = f.test(input.value.trim());
      input.closest('.field').classList.toggle('invalid', !ok);
      input.setAttribute('aria-invalid', String(!ok));
      document.getElementById(f.err).textContent = ok ? '' : f.msg;
      return ok;
    };
    fields.forEach((f) => document.getElementById(f.id).addEventListener('blur', () => check(f)));
    fields.forEach((f) => document.getElementById(f.id).addEventListener('input', () => {
      if (document.getElementById(f.id).closest('.field').classList.contains('invalid')) check(f);
    }));

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      status.className = 'form-status';
      const results = fields.map(check);
      if (results.includes(false)) {
        status.textContent = 'Please fix the highlighted fields.';
        document.getElementById(fields[results.indexOf(false)].id).focus();
        return;
      }
      /* TODO: connect a real endpoint here, for example
         fetch('https://formspree.io/f/your-id', { method: 'POST', body: new FormData(form) }) */
      const name = $('#cName').value.trim().split(/\s+/)[0];
      form.reset();
      status.className = 'form-status ok';
      status.textContent = `Thank you, ${name}. Your message is on its way.`;
    });
  }

  /* ---------- init ---------- */
  function init() {
    initHeader();
    initHero();
    renderChips();
    initGrid();
    update();
    initModal();
    initLightbox();
    initKeys();
    initAbout();
    initContact();

    /* Open a car directly from a #car-… link. */
    const m = location.hash.match(/^#car-(.+)$/);
    if (m && byId(m[1])) openCar(m[1], { push: false });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
