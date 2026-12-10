import { CV_DATA } from './cv-data.js';
import { escapeHtml } from './folder-card.js';

const creativeSide = CV_DATA.sides.design;
const creativeProjects = creativeSide.projects ?? [];

// Awan foto 3D: kartu tersebar di permukaan bola (Fibonacci sphere) lalu berputar pelan mengelilingi judul.
const MIN_ORBIT_CARDS = 16;
const MAX_ORBIT_CARDS = 28;
const DESIGN_MIN_POSTERS = 9;
const DESIGN_MAX_POSTERS = 18;
const ORBIT_SPEED = 0.00012; // radian per ms
const ORBIT_TILT = 0.32; // kemiringan sumbu X agar terlihat seperti awan, bukan cincin
const SLOT_VARIANTS = ['a', 'b', 'c', 'd'];
// Intro: kartu jatuh dari atas layar, menyambung animasi dokumen terbang keluar folder di halaman utama.
const INTRO_MS = 950;
const INTRO_STAGGER_MS = 45;
let stopOrbit = () => {};

let currentProjectId = readProjectIdFromUrl();
let lightboxItems = [];
let lightboxIndex = 0;
let lastFocusedBeforeLightbox = null;
let activeCatalogController = null;

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function readProjectIdFromUrl() {
  const raw = new URLSearchParams(window.location.search).get('id');
  return raw ? raw.trim() : '';
}

function getExpandSvg() {
  return `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
  </svg>`;
}

function showPageToast(message) {
  const region = document.getElementById('toast-region');
  if (!region) return;
  window.clearTimeout(showPageToast.leaveTimer);
  window.clearTimeout(showPageToast.clearTimer);
  region.innerHTML = `<div class="toast-item">${escapeHtml(message)}</div>`;
  const toastEl = region.querySelector('.toast-item');
  showPageToast.leaveTimer = window.setTimeout(() => {
    toastEl?.classList.add('is-leaving');
  }, 2400);
  showPageToast.clearTimer = window.setTimeout(() => {
    region.innerHTML = '';
  }, 2620);
}

function getGalleryForProject(proj) {
  if (Array.isArray(proj.gallery) && proj.gallery.length > 0) {
    return proj.gallery;
  }
  return [{ src: proj.image, alt: proj.imageAlt, caption: proj.summary }];
}

function buildOrbitCardsHtml(photos) {
  const shown = photos.slice(0, MAX_ORBIT_CARDS);
  const total = Math.max(MIN_ORBIT_CARDS, shown.length);
  return Array.from({ length: total }, (_, i) => {
    const item = shown[i];
    // Slot kosong: pola campuran horizontal/vertikal; foto: orientasi dideteksi saat gambar dimuat.
    const portrait = !item && i % 3 === 1 ? ' orbit-item--portrait' : '';
    if (item) {
      return `
        <div class="orbit-item" data-orbit-idx="${i}">
          <button
            type="button"
            class="mosaic-tile mosaic-tile--photo"
            data-mosaic-photo-idx="${i}"
            aria-label="Buka foto penuh ${i + 1}: ${escapeHtml(item.alt || 'Karya Creative')}"
          >
            <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt || '')}" draggable="false" />
            <span class="mosaic-tile-zoom-badge" aria-hidden="true">${getExpandSvg()}</span>
          </button>
        </div>
      `;
    }
    const slotNum = String(i + 1).padStart(2, '0');
    const variant = SLOT_VARIANTS[i % SLOT_VARIANTS.length];
    return `
      <div class="orbit-item${portrait}" data-orbit-idx="${i}">
        <button
          type="button"
          class="mosaic-tile mosaic-tile--slot mosaic-tile--slot-${variant}"
          data-empty-slot="${slotNum}"
          aria-label="Slot foto #${slotNum} siap ditambahkan di data proyek"
        >
          <span class="mosaic-slot-frame">${slotNum}</span>
        </button>
      </div>
    `;
  }).join('');
}

function buildStageHtml(title, photos) {
  return `
    <div class="mosaic-showcase-stage">
      <div class="orbit-stage" id="orbit-stage" role="group" aria-label="Karya foto ${escapeHtml(title)}">
        <h1 class="mosaic-title orbit-title">${escapeHtml(title)}</h1>
        ${buildOrbitCardsHtml(photos)}
      </div>
    </div>
  `;
}

function buildDesignPosterCardsHtml(proj, photos) {
  const shown = photos.slice(0, DESIGN_MAX_POSTERS);
  const total = Math.max(DESIGN_MIN_POSTERS, shown.length);
  return Array.from({ length: total }, (_, i) => {
    const item = shown[i];
    const slotNum = String(i + 1).padStart(2, '0');
    if (item) {
      const label = item.caption || item.alt || `${proj.title} #${slotNum}`;
      return `
        <div class="design-poster-item" role="listitem" style="--poster-i: ${i}">
          <button
            type="button"
            class="design-poster-tile design-poster-tile--photo"
            data-mosaic-photo-idx="${i}"
            aria-label="Buka karya penuh ${i + 1}: ${escapeHtml(item.alt || proj.title)}"
          >
            <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt || '')}" draggable="false" />
            <span class="design-poster-scrim" aria-hidden="true"></span>
            <span class="design-poster-caption">
              <span class="design-poster-index">${slotNum}</span>
              <span class="design-poster-label">${escapeHtml(label)}</span>
            </span>
            <span class="mosaic-tile-zoom-badge" aria-hidden="true">${getExpandSvg()}</span>
          </button>
        </div>
      `;
    }
    const variant = SLOT_VARIANTS[i % SLOT_VARIANTS.length];
    return `
      <div class="design-poster-item" role="listitem" style="--poster-i: ${i}">
        <button
          type="button"
          class="design-poster-tile design-poster-tile--slot design-poster-tile--slot-${variant}"
          data-empty-slot="${slotNum}"
          aria-label="Slot karya desain #${slotNum} siap ditambahkan di js/cv-data.js"
        >
          <span class="design-poster-slot-top">
            <span class="design-poster-slot-cat">${escapeHtml(proj.category)}</span>
            <span class="design-poster-slot-num">${slotNum}</span>
          </span>
          <span class="design-poster-slot-frame">${slotNum}</span>
          <span class="design-poster-slot-foot">Slot Karya #${slotNum}</span>
        </button>
      </div>
    `;
  }).join('');
}

function buildDesignShowcaseHtml(proj, photos) {
  return `
    <div class="design-showcase">
      <div class="container design-showcase-inner">
        <header class="design-showcase-head">
          <h1 class="design-showcase-title">${escapeHtml(proj.title)}</h1>
          <p class="design-showcase-subtitle">${escapeHtml(proj.category)} &middot; ${escapeHtml(proj.role)} &middot; ${escapeHtml(proj.year)}</p>
          <span class="design-showcase-rule" aria-hidden="true"></span>
          <p class="design-showcase-desc">${escapeHtml(proj.summary)}</p>
        </header>
        <div class="design-poster-grid" role="list" aria-label="Galeri karya ${escapeHtml(proj.title)}">
          ${buildDesignPosterCardsHtml(proj, photos)}
        </div>
      </div>
    </div>
  `;
}

function startOrbit(stage) {
  stopOrbit();
  const items = [...stage.querySelectorAll('.orbit-item')];
  const n = items.length;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const points = items.map((_, i) => {
    const y = 1 - (2 * (i + 0.5)) / n;
    const r = Math.sqrt(1 - y * y);
    return { x: Math.cos(golden * i) * r, y, z: Math.sin(golden * i) * r };
  });

  items.forEach((item) => {
    const img = item.querySelector('img');
    if (!img) return;
    const mark = () => item.classList.toggle('orbit-item--portrait', img.naturalHeight > img.naturalWidth);
    if (img.complete) mark();
    else img.addEventListener('load', mark, { once: true });
  });

  let angle = 0;
  let last = performance.now();
  let paused = false;
  let rafId = 0;
  let tilt = ORBIT_TILT;
  const introStart = prefersReducedMotion() ? -Infinity : performance.now();
  const easeOutBack = (t) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2;

  function place(now = performance.now()) {
    // Jaga kartu terdepan tetap di dalam layar (penting di HP).
    const cardW = items[0]?.offsetWidth ?? 0;
    const rx = Math.min(stage.clientWidth * 0.4, (stage.clientWidth - cardW * 1.05) / 2);
    const ry = stage.clientHeight * 0.36;
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);
    const cosT = Math.cos(tilt);
    const sinT = Math.sin(tilt);
    points.forEach((p, i) => {
      const x1 = p.x * cosA + p.z * sinA;
      const z1 = -p.x * sinA + p.z * cosA;
      const y2 = p.y * cosT - z1 * sinT;
      const z2 = p.y * sinT + z1 * cosT;
      const depth = (z2 + 1) / 2; // 0 = belakang, 1 = depan
      const el = items[i];
      const t = Math.min(1, Math.max(0, (now - introStart - i * INTRO_STAGGER_MS) / INTRO_MS));
      const fall = 1 - easeOutBack(t); // 1 = masih di atas layar, 0 = sudah mendarat
      const dropY = -fall * stage.clientHeight * 1.15;
      const dropRot = (i % 2 ? 1 : -1) * 16 * fall;
      el.style.transform = `translate3d(${(x1 * rx).toFixed(1)}px, ${(y2 * ry + dropY).toFixed(1)}px, 0) rotate(${dropRot.toFixed(2)}deg) scale(${(0.55 + depth * 0.5).toFixed(3)})`;
      el.style.opacity = ((0.35 + depth * 0.65) * Math.min(1, t * 4)).toFixed(3);
      el.style.zIndex = String(z2 > 0 ? 20 + Math.round(depth * 20) : Math.round(depth * 10));
    });
  }

  // Sisa kecepatan lemparan setelah drag (radian per ms): x = putar kiri/kanan, y = putar atas/bawah.
  let spinX = 0;
  let spinY = 0;

  function frame(now) {
    const dt = now - last;
    if (!paused && !drag) angle += dt * ORBIT_SPEED;
    if (!drag && (spinX || spinY)) {
      angle += spinX * dt;
      tilt += spinY * dt;
      spinX = Math.abs(spinX) < 0.00002 ? 0 : spinX * 0.94;
      spinY = Math.abs(spinY) < 0.00002 ? 0 : spinY * 0.94;
    }
    last = now;
    place(now);
    rafId = requestAnimationFrame(frame);
  }

  const pause = () => { paused = true; };
  const resume = () => { paused = false; };
  stage.addEventListener('pointerover', (e) => { if (e.target.closest('.orbit-item')) pause(); });
  stage.addEventListener('pointerout', (e) => { if (e.target.closest('.orbit-item')) resume(); });
  stage.addEventListener('focusin', pause);
  stage.addEventListener('focusout', resume);

  // Tahan lalu geser ke segala arah (kiri/kanan, atas/bawah, serong) untuk memutar awan foto; klik tanpa geser tetap membuka foto.
  let drag = null;
  let justDragged = false;
  stage.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    drag = {
      startX: e.clientX, startY: e.clientY, lastX: e.clientX, lastY: e.clientY,
      lastT: performance.now(), moved: false, id: e.pointerId,
    };
    spinX = 0;
    spinY = 0;
  });
  stage.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.moved && Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) < 6) return;
    if (!drag.moved) {
      drag.moved = true;
      stage.setPointerCapture(e.pointerId);
      stage.classList.add('is-dragging');
    }
    const now = performance.now();
    const dt = Math.max(1, now - drag.lastT);
    const dx = ((e.clientX - drag.lastX) * 2.6) / Math.max(1, stage.clientWidth);
    const dy = -((e.clientY - drag.lastY) * 2.6) / Math.max(1, stage.clientHeight);
    angle += dx;
    tilt += dy;
    spinX = dx / dt;
    spinY = dy / dt;
    drag.lastX = e.clientX;
    drag.lastY = e.clientY;
    drag.lastT = now;
    place();
  });
  const endDrag = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    justDragged = drag.moved;
    if (!drag.moved || performance.now() - drag.lastT > 80) {
      spinX = 0;
      spinY = 0;
    }
    drag = null;
    stage.classList.remove('is-dragging');
  };
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);
  stage.addEventListener('click', (e) => {
    if (!justDragged) return;
    justDragged = false;
    e.stopPropagation();
    e.preventDefault();
  }, true);

  if (prefersReducedMotion()) {
    place();
    window.addEventListener('resize', place);
    stopOrbit = () => window.removeEventListener('resize', place);
    return;
  }
  rafId = requestAnimationFrame(frame);
  stopOrbit = () => cancelAnimationFrame(rafId);
}

function renderProjectDetail() {
  const container = document.getElementById('project-detail');
  if (!container) return;

  const proj = creativeProjects.find((item) => item.id === currentProjectId);

  if (!proj) {
    document.body.setAttribute('data-showcase-layout', 'orbit');
    document.title = 'Karya Creative | Nadhif Wira Rasendria';
    const catalogPhotos = creativeProjects.map((p) => {
      const first = getGalleryForProject(p)[0];
      return {
        src: first.src,
        alt: `${p.title} - ${first.alt || ''}`,
        caption: `${p.title} (${p.category}) | ${first.caption || p.summary}`,
      };
    });
    container.innerHTML = buildStageHtml('Karya Creative', catalogPhotos);
    bindShowcaseGalleryHandlers(container, catalogPhotos, 'Karya Creative');
    startOrbit(container.querySelector('#orbit-stage'));
    return;
  }

  document.title = `${proj.title} | Portofolio Creative Nadhif`;
  document.getElementById('catalog-reader')?.remove();
  if (Array.isArray(proj.catalogBooks) && proj.catalogBooks.length > 0) {
    stopOrbit();
    activeCatalogController = null;
    document.body.setAttribute('data-showcase-layout', 'catalog-books');
    container.innerHTML = buildCatalogShowcaseHtml(proj);
    activeCatalogController = setupCatalogBookshelf(container, proj);
    return;
  }

  if (Array.isArray(proj.socialProjects) && proj.socialProjects.length > 0) {
    stopOrbit();
    activeCatalogController = null;
    document.body.setAttribute('data-showcase-layout', 'social-feeds');
    container.innerHTML = buildSocialFeedsShowcaseHtml(proj);
    bindSocialFeedsHandlers(container, proj);
    return;
  }

  activeCatalogController = null;
  const gallery = getGalleryForProject(proj);

  if (proj.layout === 'poster-masonry') {
    stopOrbit();
    document.body.setAttribute('data-showcase-layout', 'poster-masonry');
    container.innerHTML = buildPosterMasonryShowcaseHtml(proj, gallery);
    bindShowcaseGalleryHandlers(container, gallery, proj.title);
    return;
  }

  if (proj.category === 'Desain') {
    stopOrbit();
    document.body.setAttribute('data-showcase-layout', 'design-posters');
    container.innerHTML = buildDesignShowcaseHtml(proj, gallery);
    bindShowcaseGalleryHandlers(container, gallery, proj.title);
    return;
  }

  document.body.setAttribute('data-showcase-layout', 'orbit');
  container.innerHTML = buildStageHtml(proj.title, gallery);
  bindShowcaseGalleryHandlers(container, gallery, proj.title);
  startOrbit(container.querySelector('#orbit-stage'));
}

function bindShowcaseGalleryHandlers(root, galleryItems, fallbackTitle) {
  root.querySelectorAll('[data-mosaic-photo-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-mosaic-photo-idx')) || 0;
      openLightbox(galleryItems, idx, fallbackTitle);
    });
  });

  root.querySelectorAll('[data-empty-slot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const num = btn.getAttribute('data-empty-slot') || '';
      showPageToast(`Slot foto #${num} siap diisi pada array gallery di js/cv-data.js`);
    });
  });
}

function updateLightboxFrame() {
  const img = document.getElementById('lightbox-img');
  const caption = document.getElementById('lightbox-caption');
  const counter = document.getElementById('lightbox-counter');
  const prevBtn = document.getElementById('lightbox-prev-btn');
  const nextBtn = document.getElementById('lightbox-next-btn');
  const item = lightboxItems[lightboxIndex];
  if (!img || !item) return;

  img.setAttribute('src', item.src);
  img.setAttribute('alt', item.alt || '');
  if (caption) caption.textContent = item.caption || item.alt || '';
  if (counter) {
    counter.textContent = `${lightboxIndex + 1} / ${lightboxItems.length}`;
  }

  const single = lightboxItems.length <= 1;
  if (prevBtn) prevBtn.hidden = single;
  if (nextBtn) nextBtn.hidden = single;
}

function openLightbox(items, startIndex = 0, fallbackTitle = '') {
  const modal = document.getElementById('lightbox-modal');
  if (!modal) return;
  lightboxItems = items.map((item) => ({
    src: item.src,
    alt: item.alt || fallbackTitle,
    caption: item.caption || item.alt || fallbackTitle,
  }));
  lightboxIndex = Math.max(0, Math.min(lightboxItems.length - 1, startIndex));
  lastFocusedBeforeLightbox = document.activeElement instanceof HTMLElement ? document.activeElement : null;

  updateLightboxFrame();
  if (!modal.open) modal.showModal();
  document.getElementById('lightbox-close-btn')?.focus();
}

function closeLightbox() {
  const modal = document.getElementById('lightbox-modal');
  if (!modal || !modal.open) return;
  modal.close();
  lastFocusedBeforeLightbox?.focus();
}

function setupLightbox() {
  const modal = document.getElementById('lightbox-modal');
  const shell = document.getElementById('lightbox-shell');
  const stage = document.getElementById('lightbox-stage');
  const closeBtn = document.getElementById('lightbox-close-btn');
  const prevBtn = document.getElementById('lightbox-prev-btn');
  const nextBtn = document.getElementById('lightbox-next-btn');
  if (!modal) return;

  closeBtn?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => {
    if (lightboxItems.length <= 1) return;
    lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
    updateLightboxFrame();
  });
  nextBtn?.addEventListener('click', () => {
    if (lightboxItems.length <= 1) return;
    lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
    updateLightboxFrame();
  });

  modal.addEventListener('click', (event) => {
    if (event.target === modal || event.target === shell || event.target === stage) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (activeCatalogController?.isOpen()) {
      activeCatalogController.handleKeydown(event);
      return;
    }
    if (!modal.open) {
      if (event.key === 'Escape') leaveShowcase();
      return;
    }
    if (event.key === 'ArrowLeft' && lightboxItems.length > 1) {
      lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
      updateLightboxFrame();
    } else if (event.key === 'ArrowRight' && lightboxItems.length > 1) {
      lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
      updateLightboxFrame();
    }
  });
}

// Esc atau tombol kembali: fokuskan kembali dashboard awal dan tutup tab ini.
function leaveShowcase() {
  try {
    if (window.opener && !window.opener.closed) {
      window.opener.focus();
    }
  } catch {
    // Abaikan jika browser membatasi fokus lintas tab
  }
  window.close();
  window.setTimeout(() => {
    if (!window.closed) {
      let sameOriginReferrer = false;
      try {
        sameOriginReferrer =
          Boolean(document.referrer) &&
          new URL(document.referrer).origin === window.location.origin;
      } catch {
        sameOriginReferrer = false;
      }
      if (window.history.length > 1 && sameOriginReferrer) {
        window.history.back();
      } else {
        window.location.replace('./index.html?side=creative#design-projects');
      }
    }
  }, 180);
}

function setupBackButton() {
  const backBtn = document.getElementById('project-back-btn');
  if (!backBtn) return;
  backBtn.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    leaveShowcase();
  });
}

function setupThemeToggle() {
  const btn = document.getElementById('project-theme-toggle');
  if (!btn) return;
  let timer = 0;

  function sync(theme) {
    const isLight = theme === 'light';
    btn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
    btn.setAttribute('aria-label', isLight ? 'Ganti ke mode gelap' : 'Ganti ke mode terang');
  }

  const initial = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  sync(initial);

  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'light' ? 'dark' : 'light';
    if (!prefersReducedMotion()) {
      document.documentElement.classList.add('theme-transitioning');
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        document.documentElement.classList.remove('theme-transitioning');
      }, 350);
    }
    document.documentElement.setAttribute('data-theme', next);
    sync(next);
    try {
      localStorage.setItem('cv-theme', next);
    } catch {
      // Abaikan jika penyimpanan lokal dinonaktifkan
    }
  });
}

const CATALOG_SLIDE_MS = 280;
const CATALOG_OPEN_FLIP_DELAY_MS = 160;
const CATALOG_FLIP_MS = 560;
const catalogPrefetchCache = new Set();

function getCatalogPageSrc(book, pageNum) {
  return `${book.basePath}${String(pageNum).padStart(2, '0')}${book.ext}`;
}

function prefetchCatalogPages(book, centerPage) {
  const start = Math.max(1, centerPage - 2);
  const end = Math.min(book.pageCount, centerPage + 4);
  for (let page = start; page <= end; page += 1) {
    const src = getCatalogPageSrc(book, page);
    if (catalogPrefetchCache.has(src)) continue;
    catalogPrefetchCache.add(src);
    const img = new Image();
    img.src = src;
  }
}

function isCatalogSpreadMode() {
  return window.innerWidth > 768;
}

function buildCatalogViews(book, spread) {
  const views = [];
  if (!spread) {
    for (let page = 1; page <= book.pageCount; page += 1) {
      views.push({
        kind: 'single',
        page,
        label: `Halaman ${page} / ${book.pageCount}`,
      });
    }
    return views;
  }

  views.push({
    kind: 'spread',
    left: null,
    right: 1,
    anchorPage: 1,
    label: `Sampul (1 / ${book.pageCount})`,
  });

  for (let left = 2; left <= book.pageCount; left += 2) {
    const right = left + 1 <= book.pageCount ? left + 1 : null;
    views.push({
      kind: 'spread',
      left,
      right,
      anchorPage: left,
      label: right ? `Halaman ${left} - ${right} / ${book.pageCount}` : `Halaman ${left} / ${book.pageCount}`,
    });
  }
  return views;
}

function buildCatalogShowcaseHtml(proj) {
  const books = proj.catalogBooks ?? [];
  const booksHtml = books
    .map(
      (book, idx) => `
        <button
          type="button"
          class="catalog-book-slot catalog-book-slot--${escapeHtml(book.orientation)}"
          data-book-index="${idx}"
          data-book-id="${escapeHtml(book.id)}"
          aria-label="Buka katalog ${escapeHtml(book.title)} (${escapeHtml(book.formatLabel)})"
        >
          <span class="catalog-book-visual-wrap">
            <span
              class="catalog-book-3d catalog-book-3d--${escapeHtml(book.orientation)}"
              style="--book-aspect: ${Number(book.aspectWidth)} / ${Number(book.aspectHeight)}"
            >
              <span class="catalog-book-pages-edge" aria-hidden="true"></span>
              <span class="catalog-book-cover-frame">
                <img
                  src="${escapeHtml(book.coverSrc)}"
                  alt="${escapeHtml(book.coverAlt)}"
                  loading="eager"
                  decoding="async"
                />
                <span class="catalog-book-spine" aria-hidden="true"></span>
              </span>
            </span>
          </span>
          <span class="catalog-book-meta">
            <span class="catalog-book-badge">${escapeHtml(book.badge)}</span>
            <span class="catalog-book-title">${escapeHtml(book.title)}</span>
            <span class="catalog-book-sub">${book.pageCount} halaman &middot; Klik untuk baca</span>
          </span>
        </button>`
    )
    .join('');

  return `
    <div class="design-showcase catalog-showcase">
      <header class="design-showcase-head">
        <h1 class="design-showcase-title">${escapeHtml(proj.title)}</h1>
        <p class="design-showcase-subtitle">${escapeHtml(proj.category)} &middot; ${escapeHtml(proj.role)} &middot; ${escapeHtml(proj.year)}</p>
        <span class="design-showcase-rule" aria-hidden="true"></span>
        <p class="design-showcase-desc">${escapeHtml(proj.summary)}</p>
      </header>

      <section class="catalog-shelf-stage" aria-label="Rak Buku Katalog">
        <div class="catalog-shelf-glow" aria-hidden="true"></div>
        <div class="catalog-shelf" id="catalog-shelf">
          ${booksHtml}
        </div>
        <span class="catalog-shelf-ledge" aria-hidden="true"></span>
      </section>

      <div
        id="catalog-reader"
        class="catalog-reader"
        role="dialog"
        aria-modal="true"
        aria-labelledby="catalog-reader-title"
        hidden
      >
        <div class="catalog-reader-bar">
          <div class="catalog-reader-heading">
            <h2 id="catalog-reader-title" class="catalog-reader-title"></h2>
            <span id="catalog-reader-badge" class="catalog-reader-badge"></span>
          </div>
          <button
            type="button"
            id="catalog-close-btn"
            class="catalog-close-btn"
            aria-label="Tutup katalog dan kembali ke daftar buku"
          >
            <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <div class="catalog-reader-main">
          <button
            type="button"
            id="catalog-prev-btn"
            class="catalog-nav-btn catalog-nav-btn--prev"
            aria-label="Halaman sebelumnya"
          >
            <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <div id="catalog-book-stage" class="catalog-book-stage">
            <div id="catalog-flipbook" class="catalog-flipbook"></div>
          </div>

          <button
            type="button"
            id="catalog-next-btn"
            class="catalog-nav-btn catalog-nav-btn--next"
            aria-label="Halaman berikutnya"
          >
            <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>

        <div class="catalog-reader-footer">
          <span id="catalog-page-counter" class="catalog-page-counter">Halaman 1 / 1</span>
          <input
            type="range"
            id="catalog-page-scrubber"
            class="catalog-page-scrubber"
            min="0"
            max="1"
            value="0"
            aria-label="Lompat ke halaman katalog"
          />
          <span class="catalog-reader-hint">Klik tepi halaman atau panah kiri/kanan untuk membalik lembar</span>
        </div>
      </div>
    </div>
  `;
}

function setupCatalogBookshelf(container, proj) {
  const books = proj.catalogBooks ?? [];
  const shelf = container.querySelector('#catalog-shelf');
  const slots = Array.from(container.querySelectorAll('.catalog-book-slot'));
  const reader = container.querySelector('#catalog-reader');
  if (!shelf || !reader || slots.length === 0) return null;
  document.body.appendChild(reader);

  const readerTitle = reader.querySelector('#catalog-reader-title');
  const readerBadge = reader.querySelector('#catalog-reader-badge');
  const closeBtn = reader.querySelector('#catalog-close-btn');
  const prevBtn = reader.querySelector('#catalog-prev-btn');
  const nextBtn = reader.querySelector('#catalog-next-btn');
  const stage = reader.querySelector('#catalog-book-stage');
  const flipbook = reader.querySelector('#catalog-flipbook');
  const counterEl = reader.querySelector('#catalog-page-counter');
  const scrubber = reader.querySelector('#catalog-page-scrubber');

  if (!flipbook) return null;

  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let activeBook = null;
  let activeSlotEl = null;
  let spreadMode = false;
  let views = [];
  let viewIdx = 0;
  let isTransitioning = false;
  let isTurning = false;
  let slideTimer = 0;
  let autoOpenTimer = 0;
  let turnSafetyTimer = 0;

  function clearTimers() {
    window.clearTimeout(slideTimer);
    window.clearTimeout(autoOpenTimer);
    window.clearTimeout(turnSafetyTimer);
    slideTimer = 0;
    autoOpenTimer = 0;
    turnSafetyTimer = 0;
  }

  function applySlotImage(imgEl, sideEl, book, pageNum, altPrefix) {
    if (!imgEl || !sideEl) return;
    if (!pageNum) {
      sideEl.classList.add('is-blank-side');
      imgEl.removeAttribute('src');
      imgEl.alt = '';
      return;
    }
    sideEl.classList.remove('is-blank-side');
    imgEl.src = getCatalogPageSrc(book, pageNum);
    imgEl.alt = `${book.title} - ${altPrefix} ${pageNum}`;
  }

  function updateControls() {
    if (!activeBook || views.length === 0) return;
    const view = views[viewIdx];
    counterEl.textContent = view.label;
    prevBtn.disabled = viewIdx <= 0;
    nextBtn.disabled = viewIdx >= views.length - 1;
    scrubber.max = String(Math.max(0, views.length - 1));
    scrubber.value = String(viewIdx);
    const centerPage = view.kind === 'spread' ? view.anchorPage : view.page;
    prefetchCatalogPages(activeBook, centerPage);
  }

  function renderFlipbookDOM() {
    if (!activeBook) return;
    flipbook.style.setProperty('--page-w', String(activeBook.aspectWidth));
    flipbook.style.setProperty('--page-h', String(activeBook.aspectHeight));

    if (spreadMode) {
      flipbook.innerHTML = `
        <div class="fb-spread-book" id="fb-book">
          <div class="fb-page fb-page--left" data-turn-dir="prev" role="button" tabindex="0" aria-label="Halaman sebelumnya">
            <img id="fb-left-img" alt="" decoding="async" />
            <span class="fb-gutter fb-gutter--left" aria-hidden="true"></span>
          </div>
          <div class="fb-page fb-page--right" data-turn-dir="next" role="button" tabindex="0" aria-label="Halaman berikutnya">
            <img id="fb-right-img" alt="" decoding="async" />
            <span class="fb-gutter fb-gutter--right" aria-hidden="true"></span>
          </div>
          <div class="fb-leaf" id="fb-leaf" hidden aria-hidden="true">
            <div class="fb-leaf-face fb-leaf-face--front">
              <img id="fb-leaf-front-img" alt="" decoding="async" />
              <span class="fb-gutter fb-gutter--right" aria-hidden="true"></span>
              <span class="fb-leaf-sheen" aria-hidden="true"></span>
            </div>
            <div class="fb-leaf-face fb-leaf-face--back">
              <img id="fb-leaf-back-img" alt="" decoding="async" />
              <span class="fb-gutter fb-gutter--left" aria-hidden="true"></span>
              <span class="fb-leaf-sheen fb-leaf-sheen--back" aria-hidden="true"></span>
            </div>
          </div>
        </div>
      `;
    } else {
      flipbook.innerHTML = `
        <div class="fb-single-book" id="fb-book">
          <div class="fb-single-under">
            <img id="fb-single-under-img" alt="" decoding="async" />
          </div>
          <div class="fb-single-leaf" id="fb-single-leaf">
            <img id="fb-single-leaf-img" alt="" decoding="async" />
            <span class="fb-gutter fb-gutter--left" aria-hidden="true"></span>
            <span class="fb-leaf-sheen" aria-hidden="true"></span>
          </div>
          <button type="button" class="fb-tap-zone fb-tap-zone--prev" data-turn-dir="prev" aria-label="Halaman sebelumnya"></button>
          <button type="button" class="fb-tap-zone fb-tap-zone--next" data-turn-dir="next" aria-label="Halaman berikutnya"></button>
        </div>
      `;
    }
  }

  function commitCurrentView() {
    if (!activeBook || views.length === 0) return;
    const view = views[viewIdx];
    const fbBook = flipbook.querySelector('#fb-book');

    if (spreadMode) {
      const leftSide = flipbook.querySelector('.fb-page--left');
      const rightSide = flipbook.querySelector('.fb-page--right');
      const leftImg = flipbook.querySelector('#fb-left-img');
      const rightImg = flipbook.querySelector('#fb-right-img');
      const leaf = flipbook.querySelector('#fb-leaf');

      if (leaf) {
        leaf.hidden = true;
        leaf.classList.remove('is-turning-next', 'is-turning-prev');
      }
      fbBook?.classList.toggle('is-cover', view.left === null);
      fbBook?.classList.toggle('is-back-cover', view.right === null);
      applySlotImage(leftImg, leftSide, activeBook, view.left, 'Halaman');
      applySlotImage(rightImg, rightSide, activeBook, view.right, 'Halaman');
    } else {
      const underImg = flipbook.querySelector('#fb-single-under-img');
      const leaf = flipbook.querySelector('#fb-single-leaf');
      const leafImg = flipbook.querySelector('#fb-single-leaf-img');
      const src = getCatalogPageSrc(activeBook, view.page);
      const alt = `${activeBook.title} - Halaman ${view.page}`;

      if (leaf) {
        leaf.classList.remove('is-single-next', 'is-single-prev');
      }
      if (underImg) {
        underImg.src = src;
        underImg.alt = alt;
      }
      if (leafImg) {
        leafImg.src = src;
        leafImg.alt = alt;
      }
    }

    updateControls();
  }

  function turnToView(targetIdx, { instant = false } = {}) {
    if (!activeBook || views.length === 0) return;
    const bounded = Math.max(0, Math.min(views.length - 1, targetIdx));
    if (bounded === viewIdx && !instant) return;

    if (instant || prefersReducedMotion() || Math.abs(bounded - viewIdx) > 1) {
      isTurning = false;
      window.clearTimeout(turnSafetyTimer);
      viewIdx = bounded;
      commitCurrentView();
      return;
    }

    if (isTurning) return;
    const direction = bounded > viewIdx ? 'next' : 'prev';
    const currentView = views[viewIdx];
    const nextView = views[bounded];
    isTurning = true;

    const finishTurn = () => {
      window.clearTimeout(turnSafetyTimer);
      turnSafetyTimer = 0;
      if (!activeBook) return;
      viewIdx = bounded;
      isTurning = false;
      commitCurrentView();
    };

    if (spreadMode) {
      const fbBook = flipbook.querySelector('#fb-book');
      const leftSide = flipbook.querySelector('.fb-page--left');
      const rightSide = flipbook.querySelector('.fb-page--right');
      const leftImg = flipbook.querySelector('#fb-left-img');
      const rightImg = flipbook.querySelector('#fb-right-img');
      const leaf = flipbook.querySelector('#fb-leaf');
      const leafFrontImg = flipbook.querySelector('#fb-leaf-front-img');
      const leafBackImg = flipbook.querySelector('#fb-leaf-back-img');

      if (!leaf || !leafFrontImg || !leafBackImg || !fbBook) {
        finishTurn();
        return;
      }

      if (direction === 'next') {
        // Leaf carries old right page on front, next left page on back while under-right reveals next right page
        applySlotImage(leftImg, leftSide, activeBook, currentView.left, 'Halaman');
        applySlotImage(rightImg, rightSide, activeBook, nextView.right, 'Halaman');
        leafFrontImg.src = getCatalogPageSrc(activeBook, currentView.right);
        leafFrontImg.alt = `${activeBook.title} - Halaman ${currentView.right}`;
        leafBackImg.src = getCatalogPageSrc(activeBook, nextView.left);
        leafBackImg.alt = `${activeBook.title} - Halaman ${nextView.left}`;
        fbBook.classList.remove('is-cover');
        fbBook.classList.toggle('is-back-cover', nextView.right === null);
        leaf.hidden = false;
        leaf.classList.remove('is-turning-prev', 'is-turning-next');
        void leaf.offsetWidth;
        leaf.classList.add('is-turning-next');
      } else {
        // Turning back left-to-right: under-left shows target left (or blank cover), under-right stays current right
        applySlotImage(leftImg, leftSide, activeBook, nextView.left, 'Halaman');
        applySlotImage(rightImg, rightSide, activeBook, currentView.right, 'Halaman');
        leafBackImg.src = getCatalogPageSrc(activeBook, currentView.left);
        leafBackImg.alt = `${activeBook.title} - Halaman ${currentView.left}`;
        leafFrontImg.src = getCatalogPageSrc(activeBook, nextView.right);
        leafFrontImg.alt = `${activeBook.title} - Halaman ${nextView.right}`;
        fbBook.classList.remove('is-back-cover');
        fbBook.classList.toggle('is-cover', nextView.left === null);
        leaf.hidden = false;
        leaf.classList.remove('is-turning-next', 'is-turning-prev');
        void leaf.offsetWidth;
        leaf.classList.add('is-turning-prev');
      }

      leaf.addEventListener('animationend', finishTurn, { once: true });
      turnSafetyTimer = window.setTimeout(finishTurn, CATALOG_FLIP_MS + 90);
      return;
    }

    const underImg = flipbook.querySelector('#fb-single-under-img');
    const leaf = flipbook.querySelector('#fb-single-leaf');
    const leafImg = flipbook.querySelector('#fb-single-leaf-img');
    if (!underImg || !leaf || !leafImg) {
      finishTurn();
      return;
    }

    const curSrc = getCatalogPageSrc(activeBook, currentView.page);
    const nextSrc = getCatalogPageSrc(activeBook, nextView.page);

    if (direction === 'next') {
      underImg.src = nextSrc;
      underImg.alt = `${activeBook.title} - Halaman ${nextView.page}`;
      leafImg.src = curSrc;
      leafImg.alt = `${activeBook.title} - Halaman ${currentView.page}`;
      leaf.classList.remove('is-single-prev', 'is-single-next');
      void leaf.offsetWidth;
      leaf.classList.add('is-single-next');
    } else {
      underImg.src = curSrc;
      underImg.alt = `${activeBook.title} - Halaman ${currentView.page}`;
      leafImg.src = nextSrc;
      leafImg.alt = `${activeBook.title} - Halaman ${nextView.page}`;
      leaf.classList.remove('is-single-next', 'is-single-prev');
      void leaf.offsetWidth;
      leaf.classList.add('is-single-prev');
    }

    leaf.addEventListener('animationend', finishTurn, { once: true });
    turnSafetyTimer = window.setTimeout(finishTurn, CATALOG_FLIP_MS + 90);
  }

  function resetShelfSlots() {
    shelf.classList.remove('is-catalog-opening');
    slots.forEach((slot) => {
      slot.classList.remove('is-selecting', 'is-dismiss-right', 'is-dismiss-left');
      slot.style.removeProperty('--book-shift-x');
    });
  }

  function closeCatalogBook() {
    if (!activeBook && reader.hidden) return;
    const wasHidden = reader.hidden;
    clearTimers();
    isTransitioning = false;
    isTurning = false;
    reader.classList.remove('is-open');
    resetShelfSlots();

    const focusTarget = activeSlotEl;
    activeBook = null;

    const finalizeClose = () => {
      reader.hidden = true;
      flipbook.innerHTML = '';
      focusTarget?.focus({ preventScroll: true });
    };

    if (wasHidden || prefersReducedMotion()) {
      finalizeClose();
      return;
    }
    slideTimer = window.setTimeout(finalizeClose, 280);
  }

  function openCatalogBook(bookIndex) {
    const book = books[bookIndex];
    const slotEl = slots[bookIndex];
    if (!book || !slotEl || isTransitioning || !reader.hidden) return;

    clearTimers();
    isTransitioning = true;
    activeBook = book;
    activeSlotEl = slotEl;
    spreadMode = isCatalogSpreadMode();
    views = buildCatalogViews(book, spreadMode);
    viewIdx = 0;

    readerTitle.textContent = book.title;
    readerBadge.textContent = book.formatLabel;
    renderFlipbookDOM();
    commitCurrentView();
    prefetchCatalogPages(book, 1);

    const shelfRect = shelf.getBoundingClientRect();
    const slotRect = slotEl.getBoundingClientRect();
    const shiftX = shelfRect.left + shelfRect.width / 2 - (slotRect.left + slotRect.width / 2);
    slotEl.style.setProperty('--book-shift-x', `${Math.round(shiftX)}px`);

    shelf.classList.add('is-catalog-opening');
    slots.forEach((otherSlot, idx) => {
      if (idx === bookIndex) {
        otherSlot.classList.add('is-selecting');
      } else {
        otherSlot.classList.add(idx > bookIndex ? 'is-dismiss-right' : 'is-dismiss-left');
      }
    });

    const launchReader = () => {
      if (!activeBook) return;
      reader.hidden = false;
      window.requestAnimationFrame(() => {
        reader.classList.add('is-open');
        closeBtn.focus({ preventScroll: true });
        isTransitioning = false;
      });

      if (views.length > 1) {
        autoOpenTimer = window.setTimeout(() => {
          turnToView(1, { instant: prefersReducedMotion() });
        }, prefersReducedMotion() ? 0 : CATALOG_OPEN_FLIP_DELAY_MS);
      }
    };

    if (prefersReducedMotion()) {
      launchReader();
    } else {
      slideTimer = window.setTimeout(launchReader, CATALOG_SLIDE_MS);
    }
  }

  slots.forEach((slotEl) => {
    slotEl.addEventListener('click', () => {
      const idx = Number(slotEl.getAttribute('data-book-index'));
      if (!Number.isNaN(idx)) openCatalogBook(idx);
    });
  });

  closeBtn.addEventListener('click', closeCatalogBook);
  reader.addEventListener('click', (event) => {
    if (event.target === reader || event.target === stage) closeCatalogBook();
  });

  prevBtn.addEventListener('click', () => turnToView(viewIdx - 1));
  nextBtn.addEventListener('click', () => turnToView(viewIdx + 1));

  flipbook.addEventListener('click', (event) => {
    const zone = event.target.closest('[data-turn-dir]');
    if (!zone) return;
    const dir = zone.getAttribute('data-turn-dir');
    if (dir === 'next') turnToView(viewIdx + 1);
    if (dir === 'prev') turnToView(viewIdx - 1);
  });

  flipbook.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const zone = event.target.closest('[data-turn-dir]');
    if (!zone) return;
    event.preventDefault();
    const dir = zone.getAttribute('data-turn-dir');
    if (dir === 'next') turnToView(viewIdx + 1);
    if (dir === 'prev') turnToView(viewIdx - 1);
  });

  scrubber.addEventListener('input', () => {
    turnToView(Number(scrubber.value), { instant: true });
  });

  let swipeStartX = 0;
  let swipeStartY = 0;
  let swipeActive = false;

  stage.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || event.target.closest('button, input')) return;
    swipeActive = true;
    swipeStartX = event.clientX;
    swipeStartY = event.clientY;
  });

  stage.addEventListener('pointerup', (event) => {
    if (!swipeActive) return;
    swipeActive = false;
    const dx = event.clientX - swipeStartX;
    const dy = event.clientY - swipeStartY;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) turnToView(viewIdx + 1);
    else turnToView(viewIdx - 1);
  });

  stage.addEventListener('pointercancel', () => {
    swipeActive = false;
  });

  window.addEventListener('resize', () => {
    if (!activeBook || reader.hidden) return;
    const nextSpread = isCatalogSpreadMode();
    if (nextSpread === spreadMode) return;
    const currentView = views[viewIdx];
    const currentPage = currentView ? (currentView.kind === 'spread' ? currentView.anchorPage : currentView.page) : 1;
    spreadMode = nextSpread;
    views = buildCatalogViews(activeBook, spreadMode);
    const matchingIdx = views.findIndex((view) =>
      view.kind === 'spread'
        ? view.left === currentPage || view.right === currentPage
        : view.page === currentPage
    );
    viewIdx = matchingIdx >= 0 ? matchingIdx : 0;
    isTurning = false;
    renderFlipbookDOM();
    commitCurrentView();
  });

  return {
    isOpen: () => !reader.hidden || Boolean(activeBook),
    close: closeCatalogBook,
    handleKeydown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeCatalogBook();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        turnToView(viewIdx + 1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        turnToView(viewIdx - 1);
      }
    },
  };
}

const SOCIAL_FEED_SLOTS = 8;
const SOCIAL_PHONE_MINI_SLOTS = 9;

function getInstagramSvg() {
  return `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>`;
}

function getIgGridIconSvg() {
  return `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
  </svg>`;
}

function buildSocialPhoneHtml(item) {
  if (item.phoneScreenshot) {
    return `
      <div class="social-phone" aria-label="Mockup Instagram ${escapeHtml(item.partner)}">
        <div class="social-phone-notch" aria-hidden="true"></div>
        <div class="social-phone-screen social-phone-screen--photo">
          <img
            class="social-phone-screenshot"
            src="${escapeHtml(item.phoneScreenshot)}"
            alt="Tampilan profil Instagram ${escapeHtml(item.partner)}"
            decoding="async"
          />
          <span class="social-phone-homebar" aria-hidden="true"></span>
        </div>
      </div>
    `;
  }

  const feeds = Array.isArray(item.feeds) ? item.feeds : [];
  const miniCellsHtml = Array.from({ length: SOCIAL_PHONE_MINI_SLOTS }, (_, i) => {
    const feed = feeds[i];
    if (feed?.src) {
      return `
        <span class="social-mini-cell social-mini-cell--photo">
          <img src="${escapeHtml(feed.src)}" alt="" loading="lazy" decoding="async" />
        </span>
      `;
    }
    const variant = SLOT_VARIANTS[i % SLOT_VARIANTS.length];
    return `
      <span class="social-mini-cell social-mini-cell--slot mosaic-tile--slot-${variant}">
        <span>${String(i + 1).padStart(2, '0')}</span>
      </span>
    `;
  }).join('');

  return `
    <div class="social-phone" aria-label="Pratinjau Instagram ${escapeHtml(item.handle)}">
      <div class="social-phone-notch" aria-hidden="true"></div>
      <div class="social-phone-screen">
        <div class="social-ig-topbar">
          <span class="social-ig-back" aria-hidden="true">&lsaquo;</span>
          <span class="social-ig-handle">${escapeHtml(item.handle)}</span>
          <span class="social-ig-dots" aria-hidden="true">&bull;&bull;&bull;</span>
        </div>

        <div class="social-ig-profile">
          <div class="social-ig-avatar" aria-hidden="true">${escapeHtml(item.initials || 'IG')}</div>
          <div class="social-ig-badges">
            <span class="social-ig-stat"><span class="social-ig-stat-val">4:5</span><span>Feeds</span></span>
            <span class="social-ig-stat"><span class="social-ig-stat-val">3x3</span><span>Grid</span></span>
            <span class="social-ig-stat"><span class="social-ig-stat-val">${escapeHtml(item.indexLabel)}</span><span>Partner</span></span>
          </div>
        </div>

        <div class="social-ig-bio">
          <span class="social-ig-bio-name">${escapeHtml(item.partner)}</span>
          <p class="social-ig-bio-text">${escapeHtml(item.bio)}</p>
        </div>

        <div class="social-ig-action" aria-hidden="true">Profil Instagram</div>

        <div class="social-ig-tabs" aria-hidden="true">
          <span class="social-ig-tab is-active">${getIgGridIconSvg()}</span>
        </div>

        <div class="social-phone-mini-grid" aria-hidden="true">
          ${miniCellsHtml}
        </div>

        <span class="social-phone-homebar" aria-hidden="true"></span>
      </div>
    </div>
  `;
}

function buildSocialFeedCardsHtml(item, projectIdx) {
  const feeds = Array.isArray(item.feeds) ? item.feeds.slice(0, SOCIAL_FEED_SLOTS) : [];
  return Array.from({ length: SOCIAL_FEED_SLOTS }, (_, i) => {
    const slotNum = String(i + 1).padStart(2, '0');
    const feed = feeds[i];
    if (feed?.src) {
      const label = feed.caption || feed.alt || `${item.partner} Feed #${slotNum}`;
      return `
        <button
          type="button"
          class="social-feed-tile social-feed-tile--photo"
          data-social-project-idx="${projectIdx}"
          data-social-feed-idx="${i}"
          aria-label="Buka desain feed ${i + 1} ${escapeHtml(item.partner)}"
        >
          <img src="${escapeHtml(feed.src)}" alt="${escapeHtml(feed.alt || label)}" loading="lazy" decoding="async" />
          <span class="design-poster-scrim" aria-hidden="true"></span>
          <span class="design-poster-caption">
            <span class="design-poster-index">${slotNum}</span>
            <span class="design-poster-label">${escapeHtml(label)}</span>
          </span>
          <span class="mosaic-tile-zoom-badge" aria-hidden="true">${getExpandSvg()}</span>
        </button>
      `;
    }

    const variant = SLOT_VARIANTS[i % SLOT_VARIANTS.length];
    return `
      <button
        type="button"
        class="social-feed-tile social-feed-tile--slot design-poster-tile--slot-${variant}"
        data-social-empty-slot="${escapeHtml(item.partner)}|${slotNum}"
        aria-label="Slot desain feed #${slotNum} untuk ${escapeHtml(item.partner)} siap ditambahkan di js/cv-data.js"
      >
        <span class="social-feed-slot-top">
          <span>${escapeHtml(item.handle)}</span>
          <span>${slotNum}</span>
        </span>
        <span class="social-feed-slot-frame">${slotNum}</span>
        <span class="social-feed-slot-foot">Feed #${slotNum}</span>
      </button>
    `;
  }).join('');
}

function buildSocialFeedsShowcaseHtml(proj) {
  const socialProjects = proj.socialProjects ?? [];
  const blocksHtml = socialProjects
    .map((item, idx) => {
      const sideClass = idx % 2 === 0 ? 'phone-left' : 'phone-right';
      return `
        <section
          class="social-project-block social-project-block--${sideClass}"
          data-social-project-id="${escapeHtml(item.id)}"
          aria-labelledby="social-partner-${idx}"
        >
          <div class="social-phone-col">
            ${buildSocialPhoneHtml(item)}
          </div>

          <div class="social-content-col">
            <div class="social-project-header">
              <div class="social-project-heading-group">
                <div class="social-partner-title-row">
                  <span class="social-project-num">${escapeHtml(item.indexLabel)}</span>
                  <h2 id="social-partner-${idx}" class="social-partner-name">${escapeHtml(item.partner)}</h2>
                </div>
                <p class="social-project-role">${escapeHtml(item.role)} &middot; ${escapeHtml(item.period)}</p>
              </div>
              <span class="social-handle-pill">
                ${getInstagramSvg()}
                <span>${escapeHtml(item.handle)}</span>
              </span>
            </div>

            <p class="social-project-desc">${escapeHtml(item.description)}</p>

            <div class="social-feeds-grid" role="list" aria-label="Galeri feeds ${escapeHtml(item.partner)}">
              ${buildSocialFeedCardsHtml(item, idx)}
            </div>
          </div>
        </section>
      `;
    })
    .join('');

  return `
    <div class="design-showcase social-showcase">
      <div class="container social-showcase-inner">
        <header class="design-showcase-head">
          <h1 class="design-showcase-title">${escapeHtml(proj.title)}</h1>
          <p class="design-showcase-subtitle">${escapeHtml(proj.category)} &middot; ${escapeHtml(proj.role)} &middot; ${escapeHtml(proj.year)}</p>
          <span class="design-showcase-rule" aria-hidden="true"></span>
          <p class="design-showcase-desc">${escapeHtml(proj.summary)}</p>
        </header>

        <div class="social-projects-list">
          ${blocksHtml}
        </div>
      </div>
    </div>
  `;
}

function bindSocialFeedsHandlers(root, proj) {
  const socialProjects = proj.socialProjects ?? [];
  root.querySelectorAll('[data-social-project-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pIdx = Number(btn.getAttribute('data-social-project-idx')) || 0;
      const fIdx = Number(btn.getAttribute('data-social-feed-idx')) || 0;
      const item = socialProjects[pIdx];
      const feeds = Array.isArray(item?.feeds) ? item.feeds : [];
      if (feeds.length > 0) {
        openLightbox(feeds, fIdx, item.partner);
      }
    });
  });

  root.querySelectorAll('[data-social-empty-slot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const raw = btn.getAttribute('data-social-empty-slot') || '';
      const [partner, num] = raw.split('|');
      showPageToast(`Slot Feed #${num} (${partner}) siap diisi pada feeds di js/cv-data.js`);
    });
  });
}

const POSTER_MASONRY_MIN = 15;
const POSTER_MASONRY_MAX = 30;
const MASONRY_ASPECTS = [
  '4 / 5',
  '4 / 5',
  '4 / 3',
  '3 / 4',
  '4 / 3',
  '4 / 5',
  '4 / 3',
  '3 / 4',
  '4 / 3',
  '4 / 5',
  '4 / 3',
  '3 / 4',
  '4 / 5',
  '4 / 3',
  '4 / 5',
];

function isLandscapeRatio(ratioText) {
  const parts = String(ratioText).split('/').map((n) => Number(n.trim()));
  return parts.length === 2 && parts[0] > parts[1];
}

function buildPosterMasonryCardsHtml(proj, photos) {
  const shown = photos.slice(0, POSTER_MASONRY_MAX);
  const total = Math.max(POSTER_MASONRY_MIN, shown.length);

  return Array.from({ length: total }, (_, i) => {
    const item = shown[i];
    const slotNum = String(i + 1).padStart(2, '0');
    if (item) {
      const label = item.caption || item.alt || `${proj.title} #${slotNum}`;
      return `
        <div class="poster-masonry-item" role="listitem" style="--poster-i: ${i}">
          <button
            type="button"
            class="poster-masonry-tile poster-masonry-tile--photo"
            data-mosaic-photo-idx="${i}"
            aria-label="Buka karya penuh ${i + 1}: ${escapeHtml(item.alt || proj.title)}"
          >
            <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt || '')}" draggable="false" />
            <span class="design-poster-scrim" aria-hidden="true"></span>
            <span class="design-poster-caption">
              <span class="design-poster-index">${slotNum}</span>
              <span class="design-poster-label">${escapeHtml(label)}</span>
            </span>
            <span class="mosaic-tile-zoom-badge" aria-hidden="true">${getExpandSvg()}</span>
          </button>
        </div>
      `;
    }

    const aspect = MASONRY_ASPECTS[i % MASONRY_ASPECTS.length];
    const orientationLabel = isLandscapeRatio(aspect) ? 'Landscape' : 'Portrait';
    const variant = SLOT_VARIANTS[i % SLOT_VARIANTS.length];
    return `
      <div class="poster-masonry-item" role="listitem" style="--poster-i: ${i}">
        <button
          type="button"
          class="poster-masonry-tile poster-masonry-tile--slot design-poster-tile--slot-${variant}"
          style="--masonry-aspect: ${aspect}"
          data-empty-slot="${slotNum}"
          aria-label="Slot poster ${orientationLabel} #${slotNum} siap ditambahkan di js/cv-data.js"
        >
          <span class="design-poster-slot-top">
            <span class="design-poster-slot-cat">${orientationLabel}</span>
            <span class="design-poster-slot-num">${slotNum}</span>
          </span>
          <span class="design-poster-slot-frame">${slotNum}</span>
          <span class="design-poster-slot-foot">Slot Poster #${slotNum}</span>
        </button>
      </div>
    `;
  }).join('');
}

function buildPosterMasonryShowcaseHtml(proj, photos) {
  return `
    <div class="design-showcase poster-masonry-showcase">
      <div class="poster-masonry-inner">
        <header class="design-showcase-head">
          <h1 class="design-showcase-title">${escapeHtml(proj.title)}</h1>
          <p class="design-showcase-subtitle">${escapeHtml(proj.category)} &middot; ${escapeHtml(proj.role)} &middot; ${escapeHtml(proj.year)}</p>
          <span class="design-showcase-rule" aria-hidden="true"></span>
          <p class="design-showcase-desc">${escapeHtml(proj.summary)}</p>
        </header>
        <div class="poster-masonry-grid" role="list" aria-label="Galeri ${escapeHtml(proj.title)}">
          ${buildPosterMasonryCardsHtml(proj, photos)}
        </div>
      </div>
    </div>
  `;
}

function init() {
  renderProjectDetail();
  setupBackButton();
  setupLightbox();
  setupThemeToggle();
}

init();
