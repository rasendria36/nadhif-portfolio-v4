import { CV_DATA } from './cv-data.js';
import {
  escapeHtml,
  getArrowUpRightSvg,
  buildFolderCardHtml,
  bindFolderCards,
} from './folder-card.js';

const SIDE_KEYS = ['design', 'telecom'];

const state = {
  side: document.documentElement.getAttribute('data-side') === 'design' ? 'design' : 'telecom',
  isFlipping: false,
  lastFocusedElement: null,
  sides: {
    design: {
      expCategory: 'Semua',
      projectCategory: CV_DATA.sides.design.projectsMeta.defaultTab ?? 'Semua',
      skillTab: 'technical',
      activeSkillId: CV_DATA.sides.design.skills.technical[0]?.id ?? '',
      skillsInitialized: false,
    },
    telecom: {
      expCategory: 'Semua',
      projectCategory: CV_DATA.sides.telecom.projectsMeta.defaultTab ?? 'Semua',
      skillTab: 'technical',
      activeSkillId: CV_DATA.sides.telecom.skills.technical[0]?.id ?? '',
      skillsInitialized: false,
    },
  },
};

let revealObserver = null;
let spyObserver = null;
let visibleSpyKeys = new Set();
let modalCloseTimer = 0;
let stopActiveTyping = () => {};
let refreshScrollEffects = () => {};
let refreshScrollSpy = () => {};
let closeDrawer = () => {};

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getSparkSvg() {
  return `<svg class="spark-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 0L10.1 5.9L16 8L10.1 10.1L8 16L5.9 10.1L0 8L5.9 5.9L8 0Z" />
  </svg>`;
}

function getSendSvg() {
  return `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
  </svg>`;
}

function getCheckSvg() {
  return `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>`;
}

function getCopySvg() {
  return `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </svg>`;
}

function getMailSvg() {
  return `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>`;
}

function getDownloadSvg() {
  return `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" x2="12" y1="15" y2="3" />
  </svg>`;
}

function getGlobeSvg() {
  return `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
    <path d="M2 12h20" />
  </svg>`;
}

function getSocialSvg(name) {
  const key = String(name || '').toLowerCase();
  if (key.includes('github')) {
    return `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>`;
  }
  if (key.includes('linkedin')) {
    return `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>`;
  }
  if (key.includes('instagram')) {
    return `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>`;
  }
  if (key.includes('tiktok')) {
    return `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>`;
  }
  return getGlobeSvg();
}

function showToast(message) {
  const region = document.getElementById('toast-region');
  if (!region) return;
  window.clearTimeout(showToast.leaveTimer);
  window.clearTimeout(showToast.clearTimer);
  region.innerHTML = `<div class="toast-item">${escapeHtml(message)}</div>`;
  const toastEl = region.querySelector('.toast-item');
  showToast.leaveTimer = window.setTimeout(() => {
    toastEl?.classList.add('is-leaving');
  }, 2400);
  showToast.clearTimer = window.setTimeout(() => {
    region.innerHTML = '';
  }, 2620);
}

function syncGlidePill(container, activeEl, variantClass) {
  if (!container) return;
  let pill = container.querySelector(':scope > .glide-pill');
  if (!pill) {
    pill = document.createElement('span');
    pill.className = `glide-pill ${variantClass}`;
    pill.setAttribute('aria-hidden', 'true');
    container.prepend(pill);
    container.classList.add('has-glide');
  }

  if (!activeEl || container.offsetWidth === 0 || container.offsetHeight === 0) {
    pill.classList.remove('is-ready');
    return;
  }

  const top = activeEl.offsetTop;
  const left = activeEl.offsetLeft;
  const right = Math.max(0, container.clientWidth - (left + activeEl.offsetWidth));
  const bottom = Math.max(0, container.clientHeight - (top + activeEl.offsetHeight));
  pill.style.clipPath = `inset(${top}px ${right}px ${bottom}px ${left}px round 9999px)`;
  pill.classList.add('is-ready');
}

function syncAllGlidePills() {
  const headerSwitcher = document.getElementById('header-side-switcher');
  syncGlidePill(headerSwitcher, headerSwitcher?.querySelector('.side-switch-btn.is-active'), 'glide-pill-solid');

  const nav = document.querySelector('.primary-nav');
  syncGlidePill(nav, nav?.querySelector('.nav-link[aria-current="location"]'), 'glide-pill-nav');

  const activeFace = document.getElementById(`side-${state.side}`);
  if (!activeFace || activeFace.hidden) return;

  const projFilters = activeFace.querySelector('[data-role="project-filters"]');
  syncGlidePill(projFilters, projFilters?.querySelector('.filter-btn.is-active'), 'glide-pill-solid');

  const expFilters = activeFace.querySelector('[data-role="exp-filters"]');
  syncGlidePill(expFilters, expFilters?.querySelector('.filter-btn.is-active'), 'glide-pill-solid');

  const skillTabs = activeFace.querySelector('[data-role="skills-tabs"]');
  syncGlidePill(skillTabs, skillTabs?.querySelector('.tab-btn.is-active'), 'glide-pill-solid');
}

function revealElement(el) {
  el?.classList.add('is-revealed');
}

function revealAllInScope(root = document) {
  root.querySelectorAll('[data-reveal]').forEach((el) => {
    revealElement(el);
    revealObserver?.unobserve(el);
  });
}

function revealAllImmediate() {
  revealAllInScope(document);
}

function openModal(content) {
  const dialog = document.getElementById('detail-modal');
  const categoryEl = document.getElementById('modal-category');
  const titleEl = document.getElementById('modal-title');
  const bodyEl = document.getElementById('modal-body');
  if (!dialog || !categoryEl || !titleEl || !bodyEl) return;

  window.clearTimeout(modalCloseTimer);
  dialog.classList.remove('is-closing', 'is-open');
  state.lastFocusedElement = document.activeElement;
  categoryEl.textContent = content.category;
  titleEl.textContent = content.title;
  bodyEl.innerHTML = content.bodyHtml;
  dialog.showModal();
  requestAnimationFrame(() => {
    dialog.classList.add('is-open');
  });
  const focusTarget = content.focusSelector ? document.querySelector(content.focusSelector) : null;
  (focusTarget ?? document.getElementById('modal-close-btn'))?.focus();
}

function closeModal() {
  const dialog = document.getElementById('detail-modal');
  if (!dialog || !dialog.open) return;

  if (prefersReducedMotion()) {
    dialog.classList.remove('is-open', 'is-closing');
    dialog.close();
    return;
  }

  dialog.classList.remove('is-open');
  dialog.classList.add('is-closing');
  window.clearTimeout(modalCloseTimer);
  modalCloseTimer = window.setTimeout(() => {
    dialog.classList.remove('is-closing');
    if (dialog.open) dialog.close();
  }, 190);
}

function setupModal() {
  const dialog = document.getElementById('detail-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  if (!dialog || !closeBtn) return;

  closeBtn.addEventListener('click', closeModal);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeModal();
  });
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeModal();
  });
  dialog.addEventListener('close', () => {
    window.clearTimeout(modalCloseTimer);
    dialog.classList.remove('is-open', 'is-closing');
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
      state.lastFocusedElement.focus();
    }
  });
}

function renderMetadata() {
  document.title = CV_DATA.meta.pageTitle;
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) descMeta.setAttribute('content', CV_DATA.meta.description);
  const brandNameEl = document.getElementById('brand-name');
  if (brandNameEl) brandNameEl.textContent = CV_DATA.profile.brandLabel;
}

function buildFaceHtml(sideKey) {
  const sideData = CV_DATA.sides[sideKey];
  const hero = sideData.hero;
  const about = sideData.about;
  const closing = sideData.closing;
  const eduMeta = sideData.educationMeta;
  const credMeta = sideData.credentialsMeta;
  const c = CV_DATA.contact;
  const displayLines = Array.isArray(closing.displayLines) ? closing.displayLines : ['Mari', 'Kerja', 'Sama.'];

  const heroMetaHtml = [c.location, sideData.fullLabel]
    .map((item) => `<span class="hero-meta-item">${escapeHtml(item)}</span>`)
    .join('');

  const aboutParagraphsHtml = about.paragraphs
    .map((text) => `<p class="about-paragraph">${escapeHtml(text)}</p>`)
    .join('');

  const aboutFooterHtml =
    Array.isArray(about.socials) && about.socials.length > 0
      ? `<div class="about-socials" aria-label="Media sosial ${escapeHtml(sideData.label)}">
          ${about.socials
            .map((item, idx) => {
              const innerHtml = `
                <span class="about-social-icon">${getSocialSvg(item.name)}</span>
                <span class="about-social-meta">
                  <span class="about-social-name">${escapeHtml(item.name)}</span>
                  <span class="about-social-handle">${escapeHtml(item.handle)}</span>
                </span>
              `;
              if (item.url) {
                return `
                  <a
                    href="${escapeHtml(item.url)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="about-social-card"
                    data-reveal="up"
                    style="--stagger-i: ${idx}"
                    aria-label="Buka ${escapeHtml(item.name)} ${escapeHtml(item.handle)}"
                  >
                    ${innerHtml}
                    ${getArrowUpRightSvg()}
                  </a>
                `;
              }
              return `
                <div
                  class="about-social-card is-placeholder"
                  aria-disabled="true"
                  data-reveal="up"
                  style="--stagger-i: ${idx}"
                >
                  ${innerHtml}
                </div>
              `;
            })
            .join('')}
        </div>`
      : `<div class="about-highlights">
          ${(about.highlights ?? [])
            .map(
              (item, idx) => `
              <div class="highlight-item" data-reveal="up" style="--stagger-i: ${idx}">
                <span class="highlight-label">${escapeHtml(item.label)}</span>
                <span class="highlight-value">${escapeHtml(item.value)}</span>
              </div>
            `
            )
            .join('')}
        </div>`;

  const educationCardsHtml = (sideData.education ?? [])
    .map(
      (edu, idx) => `
      <article class="edu-card" data-reveal="up" style="--stagger-i: ${idx}">
        <div class="edu-head">
          <div>
            <h3 class="edu-school">${escapeHtml(edu.institution)}</h3>
            <div class="edu-degree">${escapeHtml(edu.degree)}</div>
          </div>
          <span class="duration-badge">${escapeHtml(edu.period)}</span>
        </div>
        <div class="edu-meta">
          <span>${escapeHtml(edu.location)}</span>
          <span class="text-emphasis">${escapeHtml(edu.score)}</span>
        </div>
        <p class="edu-focus">${escapeHtml(edu.focus)}</p>
        <div class="course-tags">
          ${edu.courses.map((course) => `<span class="course-tag">${escapeHtml(course)}</span>`).join('')}
        </div>
      </article>
    `
    )
    .join('');

  const statsHtml = sideData.stats
    .map(
      (item) => `
      <div class="stat-cell">
        <span class="stat-number" data-stat-value="${escapeHtml(item.value)}" data-stat-suffix="${escapeHtml(item.suffix)}">
          ${escapeHtml(item.value)}${escapeHtml(item.suffix)}
        </span>
        <span class="stat-label">${escapeHtml(item.label)}</span>
      </div>
    `
    )
    .join('');

  const customTabs = Array.isArray(sideData.projectsMeta.tabs) && sideData.projectsMeta.tabs.length > 0;
  const projectCategories = customTabs
    ? sideData.projectsMeta.tabs
    : ['Semua', ...new Set(sideData.projects.map((p) => p.category))];
  const activeProjCat = state.sides[sideKey].projectCategory;
  const projectFiltersHtml = projectCategories
    .map(
      (cat) => `
      <button
        type="button"
        class="filter-btn ${cat === activeProjCat ? 'is-active' : ''}"
        data-proj-filter="${escapeHtml(cat)}"
        aria-pressed="${cat === activeProjCat ? 'true' : 'false'}"
      >
        ${escapeHtml(cat)}
      </button>
    `
    )
    .join('');

  const hasInternships = Array.isArray(sideData.internships) && sideData.internships.length > 0;
  const hasExperience = Array.isArray(sideData.experience) && sideData.experience.length > 0;
  const hasCertificates = Array.isArray(sideData.certificates) && sideData.certificates.length > 0;

  const internshipSectionHtml = hasInternships
    ? `
    <section id="${sideKey}-internship" class="section" data-section-key="internship" aria-labelledby="${sideKey}-intern-heading">
      <div class="container">
        <div class="section-header-row" data-reveal="up">
          <div>
            <h2 id="${sideKey}-intern-heading" class="section-title">${escapeHtml(sideData.internshipMeta.heading)}</h2>
            <p class="section-subtitle">${escapeHtml(sideData.internshipMeta.subtitle)}</p>
          </div>
        </div>
        <div class="experience-grid">
          ${sideData.internships
            .map(
              (item, index) => `
              <article class="exp-card" data-reveal="up" style="--stagger-i: ${Math.min(index, 5)}">
                <div class="exp-top">
                  <h3 class="exp-role">${escapeHtml(item.role)}</h3>
                  <span class="duration-badge">${escapeHtml(item.duration)}</span>
                </div>
                <div>
                  <div class="exp-org">${escapeHtml(item.organization)}</div>
                  <div class="exp-meta">${escapeHtml(item.type)} | ${escapeHtml(item.period)}</div>
                </div>
                <ul class="exp-points">
                  ${(item.points ?? []).map((pt) => `<li class="exp-point">${getSparkSvg()}<span>${escapeHtml(pt)}</span></li>`).join('')}
                </ul>
              </article>
            `
            )
            .join('')}
        </div>
      </div>
    </section>
  `
    : '';

  let credentialsHeaderExtra = '';
  let credentialsContentHtml = '';

  if (hasExperience) {
    const expFiltersHtml = ['Semua', ...new Set(sideData.experience.map((e) => e.category))]
      .map(
        (cat, idx) => `
        <button
          type="button"
          class="filter-btn ${idx === 0 ? 'is-active' : ''}"
          data-exp-filter="${escapeHtml(cat)}"
          aria-pressed="${idx === 0 ? 'true' : 'false'}"
        >
          ${escapeHtml(cat)}
        </button>
      `
      )
      .join('');

    credentialsHeaderExtra = `
      <div class="filter-bar" data-role="exp-filters" role="group" aria-label="Filter kategori pengalaman">
        ${expFiltersHtml}
      </div>
    `;
    credentialsContentHtml = `<div class="experience-grid" data-role="exp-grid"></div>`;
  } else if (hasCertificates) {
    credentialsContentHtml = `
      <div class="certificates-grid">
        ${sideData.certificates
          .map(
            (cert, idx) => `
            <article class="cert-card" data-reveal="up" style="--stagger-i: ${idx}">
              <div class="cert-top">
                <span class="category-badge">${escapeHtml(cert.category)}</span>
                <span class="cert-year">${escapeHtml(cert.year)}</span>
              </div>
              <div>
                <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
                <div class="cert-issuer">${escapeHtml(cert.issuer)}</div>
              </div>
              <div class="cert-bottom">
                <span class="cert-id">ID: ${escapeHtml(cert.credentialId)}</span>
                <button type="button" class="btn-outline btn-compact" data-cert-id="${escapeHtml(cert.id)}">
                  <span>Lihat Rincian</span>
                </button>
              </div>
            </article>
          `
          )
          .join('')}
      </div>
    `;
  }

  const socialsHtml = c.socials
    .map(
      (s, idx) => `
      <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="closing-row-card" data-reveal="up" style="--stagger-i: ${idx + 2}">
        <span class="closing-icon-box">${getSocialSvg(s.name)}</span>
        <span class="closing-row-content">
          <span class="closing-row-label">${escapeHtml(s.name)}</span>
          <span class="closing-row-value">${escapeHtml(s.handle)}</span>
        </span>
        ${getArrowUpRightSvg()}
      </a>
    `
    )
    .join('');

  const headlineHtml = displayLines
    .map((line, index) => {
      const accentClass = index === displayLines.length - 1 ? ' closing-headline-accent' : '';
      return `<span class="closing-headline-line${accentClass}">${escapeHtml(line)}</span>`;
    })
    .join('');

  const heroSummaryHtml = hero.summary
    ? `<p class="hero-summary">${escapeHtml(hero.summary)}</p>`
    : '';

  return `
    <section id="${sideKey}-profile" class="hero-section" data-section-key="profile" aria-labelledby="${sideKey}-hero-name">
      <div class="container hero-container">
        <div class="hero-lockup hero-stagger" style="--hero-i: 1" aria-hidden="true">
          <span class="hero-port">${escapeHtml(hero.wordLeft)}</span>
          <span class="folio-frame">
            <span class="anchor-handle anchor-tl"></span>
            <span class="anchor-handle anchor-tr"></span>
            <span class="anchor-handle anchor-bl"></span>
            <span class="anchor-handle anchor-br"></span>
            <span class="hero-folio-stack">
              <span class="hero-folio hero-folio-sizer" aria-hidden="true">${escapeHtml(hero.wordRight)}</span>
              <span class="hero-folio hero-folio-typed" data-hero-typed="${sideKey}">${escapeHtml(hero.wordRight)}</span>
            </span>
          </span>
        </div>

        <div class="hero-identity hero-stagger" style="--hero-i: 2">
          <span class="hero-greeting">${escapeHtml(hero.greeting)}</span>
          <h1 id="${sideKey}-hero-name" class="hero-name">${escapeHtml(CV_DATA.profile.name)}</h1>
          <p class="hero-roles">${escapeHtml(hero.roles.join(' | '))}</p>
          ${heroSummaryHtml}
        </div>

        <div class="hero-actions hero-stagger" style="--hero-i: 3">
          <a href="#${sideKey}-projects" class="btn-primary">Lihat Proyek ${escapeHtml(sideData.label)}</a>
          <a href="#${sideKey}-about" class="btn-outline">Lihat Profil</a>
        </div>

        <div class="hero-meta-bar hero-stagger" style="--hero-i: 4">${heroMetaHtml}</div>
      </div>
    </section>

    <section id="${sideKey}-about" class="section" data-section-key="about" aria-labelledby="${sideKey}-about-heading">
      <div class="container">
        <div class="about-grid">
          <div class="portrait-frame" data-reveal="scale">
            <div class="portrait-flow-stage" aria-hidden="true">
              <div class="portrait-flow-track">
                <img src="${escapeHtml(sideData.portraitBg)}" alt="" class="portrait-flow-tile" width="800" height="2280" />
              </div>
            </div>
            <img
              src="${escapeHtml(sideData.photo)}"
              alt="${escapeHtml(sideData.photoAlt)}"
              class="portrait-img"
              width="800"
              height="1000"
            />
          </div>
          <div class="about-body" data-reveal="up" style="--stagger-i: 1">
            <h2 id="${sideKey}-about-heading" class="section-title">${escapeHtml(about.heading)}</h2>
            <p class="about-lead">${escapeHtml(about.lead)}</p>
            ${aboutParagraphsHtml}
            ${aboutFooterHtml}
          </div>
        </div>
      </div>
    </section>

    <section id="${sideKey}-education" class="section section-alt" data-section-key="education" aria-labelledby="${sideKey}-edu-heading">
      <div class="container">
        <div class="section-header-row" data-reveal="up">
          <div>
            <h2 id="${sideKey}-edu-heading" class="section-title">${escapeHtml(eduMeta.heading)}</h2>
            <p class="section-subtitle">${escapeHtml(eduMeta.subtitle)}</p>
          </div>
        </div>
        <div class="education-list">${educationCardsHtml}</div>
      </div>
    </section>

    <section id="${sideKey}-skills" class="section" data-section-key="skills" aria-labelledby="${sideKey}-skills-heading">
      <div class="container">
        <div class="stat-strip" data-role="stats-strip" data-reveal="up" aria-label="Ringkasan pencapaian ${escapeHtml(sideData.label)}">
          ${statsHtml}
        </div>

        <div class="section-header-row" data-reveal="up">
          <div>
            <h2 id="${sideKey}-skills-heading" class="section-title">${escapeHtml(sideData.skillsMeta.heading)}</h2>
            <p class="section-subtitle">${escapeHtml(sideData.skillsMeta.subtitle)}</p>
          </div>
          <div class="segmented-tabs" data-role="skills-tabs" role="tablist" aria-label="Jenis keahlian ${escapeHtml(sideData.label)}">
            <button type="button" role="tab" class="tab-btn is-active" data-skill-tab="technical" aria-selected="true">
              Technical Skills
            </button>
            <button type="button" role="tab" class="tab-btn" data-skill-tab="soft" aria-selected="false">
              Soft Skills
            </button>
          </div>
        </div>

        <div class="skills-split" data-role="skills-panel" role="tabpanel">
          <div class="skills-selector-list" data-role="skills-selector" aria-label="Daftar bidang keahlian"></div>
          <div class="skills-showcase-card" data-role="skills-showcase" aria-live="polite"></div>
        </div>
      </div>
    </section>

    <section id="${sideKey}-projects" class="section section-alt" data-section-key="projects" aria-labelledby="${sideKey}-projects-heading">
      <div class="container">
        <div class="section-header-row" data-reveal="up">
          <div>
            <h2 id="${sideKey}-projects-heading" class="section-title">${escapeHtml(sideData.projectsMeta.heading)}</h2>
            <p class="section-subtitle">${escapeHtml(sideData.projectsMeta.subtitle)}</p>
          </div>
          <div class="filter-bar" data-role="project-filters" role="group" aria-label="Filter kategori proyek ${escapeHtml(sideData.label)}">
            ${projectFiltersHtml}
          </div>
        </div>

        <div class="projects-grid" data-role="projects-grid"></div>
      </div>
    </section>

    ${internshipSectionHtml}

    <section id="${sideKey}-credentials" class="section${hasInternships ? ' section-alt' : ''}" data-section-key="credentials" aria-labelledby="${sideKey}-cred-heading">
      <div class="container">
        <div class="section-header-row" data-reveal="up">
          <div>
            <h2 id="${sideKey}-cred-heading" class="section-title">${escapeHtml(credMeta.heading)}</h2>
            <p class="section-subtitle">${escapeHtml(credMeta.subtitle)}</p>
          </div>
          ${credentialsHeaderExtra}
        </div>
        ${credentialsContentHtml}
      </div>
    </section>

    <footer id="${sideKey}-contact" class="section${hasInternships ? '' : ' section-alt'} section-closing" data-section-key="contact" aria-labelledby="${sideKey}-contact-heading">
      <div class="container">
        <div class="closing-grid">
          <div class="closing-left" data-reveal="up" style="--stagger-i: 0">
            <span class="closing-kicker">${escapeHtml(closing.heading)}</span>
            <h2 id="${sideKey}-contact-heading" class="closing-headline">${headlineHtml}</h2>
            <p class="closing-lead">${escapeHtml(closing.leadLine)}</p>
            <p class="closing-sub">${escapeHtml(closing.subheading)}</p>
            <span class="closing-meta">${escapeHtml(closing.meta)}</span>
            <button type="button" class="btn-contrast" data-role="closing-print-btn">
              ${getDownloadSvg()}
              <span>Unduh / Cetak CV</span>
            </button>
          </div>

          <div class="closing-right">
            <button type="button" class="closing-row-card" data-role="copy-email-btn" data-reveal="up" style="--stagger-i: 1">
              <span class="closing-icon-box">${getMailSvg()}</span>
              <span class="closing-row-content">
                <span class="closing-row-label">Email</span>
                <span class="closing-row-value">${escapeHtml(c.email)}</span>
              </span>
              ${getCopySvg()}
            </button>

            ${socialsHtml}

            <button type="button" class="btn-outline closing-message-btn" data-role="open-contact-modal" data-reveal="up" style="--stagger-i: ${c.socials.length + 2}">
              ${getSendSvg()}
              <span>Kirim Email Langsung</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  `;
}

function openProjectDetailModal(proj, sideKey) {
  const stackTags = proj.stack
    .map((s) => `<span class="course-tag">${escapeHtml(s)}</span>`)
    .join('');

  const galleryItems =
    Array.isArray(proj.gallery) && proj.gallery.length > 0
      ? proj.gallery
      : [{ src: proj.image, alt: proj.imageAlt }];
  const galleryHtml =
    galleryItems.length > 1
      ? `
        <div class="modal-gallery" role="group" aria-label="Galeri foto proyek">
          ${galleryItems
            .map(
              (item, idx) => `
              <button
                type="button"
                class="modal-gallery-thumb ${idx === 0 ? 'is-active' : ''}"
                data-gallery-idx="${idx}"
                aria-pressed="${idx === 0 ? 'true' : 'false'}"
                aria-label="Tampilkan foto ${idx + 1}: ${escapeHtml(item.alt || proj.title)}"
              >
                <img src="${escapeHtml(item.src)}" alt="" width="160" height="100" />
              </button>
            `
            )
            .join('')}
        </div>
      `
      : '';

  const sessionsHtml =
    Array.isArray(proj.sessions) && proj.sessions.length > 0
      ? `
        <div>
          <h4 class="modal-block-title">Rangkaian Produksi (${proj.sessions.length}x)</h4>
          <div class="modal-sessions">
            ${proj.sessions
              .map(
                (s) => `
              <div class="modal-session-item">
                <div class="modal-session-head">
                  <span class="modal-session-title">${escapeHtml(s.label)}</span>
                  <span class="modal-session-role">${escapeHtml(s.role)}</span>
                </div>
                <p class="modal-block-text">${escapeHtml(s.desc)}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      `
      : '';

  openModal({
    category: `${proj.category} | ${proj.year}`,
    title: proj.title,
    bodyHtml: `
      <img id="modal-preview-img" src="${escapeHtml(galleryItems[0].src)}" alt="${escapeHtml(galleryItems[0].alt || proj.imageAlt)}" class="modal-img" width="1280" height="800" />
      ${galleryHtml}
      <p class="modal-block-text">${escapeHtml(proj.summary)}</p>
      ${sessionsHtml}
      <div>
        <h4 class="modal-block-title">Tantangan</h4>
        <p class="modal-block-text">${escapeHtml(proj.problem)}</p>
      </div>
      <div>
        <h4 class="modal-block-title">Pendekatan &amp; Solusi</h4>
        <p class="modal-block-text">${escapeHtml(proj.solution)}</p>
      </div>
      <div>
        <h4 class="modal-block-title">Hasil Utama</h4>
        <p class="modal-block-text">${escapeHtml(proj.impact)}</p>
      </div>
      <div class="course-tags">${stackTags}</div>
      <div class="modal-actions">
        <a href="#${sideKey}-contact" class="btn-outline" data-modal-contact>
          <span>Diskusikan Proyek</span>
          ${getArrowUpRightSvg()}
        </a>
      </div>
    `,
  });
  const previewImg = document.getElementById('modal-preview-img');
  const thumbButtons = Array.from(document.querySelectorAll('.modal-gallery-thumb'));
  thumbButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-gallery-idx'));
      const chosen = galleryItems[idx];
      if (!chosen || !previewImg) return;
      previewImg.setAttribute('src', chosen.src);
      previewImg.setAttribute('alt', chosen.alt || proj.imageAlt);
      thumbButtons.forEach((tb) => {
        const active = tb === btn;
        tb.classList.toggle('is-active', active);
        tb.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    });
  });
  document.querySelector('[data-modal-contact]')?.addEventListener('click', closeModal);
}

function renderFaceProjects(sideKey, animateSwap = false) {
  const face = document.getElementById(`side-${sideKey}`);
  const grid = face?.querySelector('[data-role="projects-grid"]');
  if (!grid) return;

  const sideData = CV_DATA.sides[sideKey];
  const sideState = state.sides[sideKey];
  const items =
    sideState.projectCategory === 'Semua'
      ? sideData.projects
      : sideData.projects.filter((p) => p.category === sideState.projectCategory);

  if (sideKey === 'design') {
    grid.classList.add('projects-grid--folders');
    grid.innerHTML = items
      .map((proj, index) =>
        buildFolderCardHtml(proj, index, {
          animateSwap,
          inlineModal: proj.category === 'Broadcasting',
        })
      )
      .join('');
    bindFolderCards(grid, {
      newTab: true,
      onInlineProject: (projectId) => {
        const proj = sideData.projects.find((item) => item.id === projectId);
        if (proj) openProjectDetailModal(proj, sideKey);
      },
    });
    return;
  }

  grid.classList.remove('projects-grid--folders');
  grid.innerHTML = items
    .map(
      (proj, index) => `
      <article class="project-card${animateSwap ? ' is-card-enter' : ''}"${animateSwap ? '' : ' data-reveal="up"'} style="--stagger-i: ${Math.min(index, 5)}">
        <button type="button" class="project-trigger" data-project-id="${escapeHtml(proj.id)}">
          <div class="project-media">
            <img
              src="${escapeHtml(proj.image)}"
              alt="${escapeHtml(proj.imageAlt)}"
              class="project-img"
              width="1280"
              height="800"
            />
            <span class="project-reveal-bar">
              <span>${escapeHtml(proj.role)}</span>
              <span>Lihat Detail</span>
            </span>
          </div>
          <div class="project-face">
            <h3 class="project-title">${escapeHtml(proj.title)}</h3>
            <span class="category-badge">${escapeHtml(proj.category)}</span>
          </div>
        </button>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('[data-project-id]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const id = trigger.getAttribute('data-project-id');
      const proj = sideData.projects.find((item) => item.id === id);
      if (proj) openProjectDetailModal(proj, sideKey);
    });
  });
}

function renderFaceExperience(sideKey, animateSwap = false) {
  const face = document.getElementById(`side-${sideKey}`);
  const grid = face?.querySelector('[data-role="exp-grid"]');
  if (!grid) return;

  const sideData = CV_DATA.sides[sideKey];
  const sideState = state.sides[sideKey];
  const items =
    sideState.expCategory === 'Semua'
      ? sideData.experience
      : sideData.experience.filter((item) => item.category === sideState.expCategory);

  grid.innerHTML = items
    .map(
      (item, index) => `
      <article class="exp-card${animateSwap ? ' is-card-enter' : ''}"${animateSwap ? '' : ' data-reveal="up"'} style="--stagger-i: ${Math.min(index, 5)}">
        <div class="exp-top">
          <h3 class="exp-role">${escapeHtml(item.role)}</h3>
          <span class="duration-badge">${escapeHtml(item.duration)}</span>
        </div>
        <div>
          <div class="exp-org">${escapeHtml(item.organization)}</div>
          <div class="exp-meta">${escapeHtml(item.type)} | ${escapeHtml(item.period)}</div>
        </div>
        <ul class="exp-points">
          ${item.points.map((pt) => `<li class="exp-point">${getSparkSvg()}<span>${escapeHtml(pt)}</span></li>`).join('')}
        </ul>
      </article>
    `
    )
    .join('');
}

function renderFaceSkills(sideKey, { rebuildSelectors = true } = {}) {
  const face = document.getElementById(`side-${sideKey}`);
  const selector = face?.querySelector('[data-role="skills-selector"]');
  const showcase = face?.querySelector('[data-role="skills-showcase"]');
  const panel = face?.querySelector('[data-role="skills-panel"]');
  if (!selector || !showcase || !panel) return;

  const sideData = CV_DATA.sides[sideKey];
  const sideState = state.sides[sideKey];
  const list = sideData.skills[sideState.skillTab] ?? [];
  const active = list.find((s) => s.id === sideState.activeSkillId) ?? list[0];
  if (!active) return;

  sideState.activeSkillId = active.id;
  if (!showcase.hasAttribute('data-reveal')) {
    showcase.setAttribute('data-reveal', 'scale');
  }

  if (rebuildSelectors) {
    const enterClass = sideState.skillsInitialized ? ' is-card-enter' : '';
    const revealAttr = sideState.skillsInitialized ? '' : ' data-reveal="up"';
    selector.innerHTML = list
      .map(
        (item, index) => `
        <button
          type="button"
          class="skill-selector-btn${enterClass} ${item.id === active.id ? 'is-active' : ''}"
          data-skill-id="${escapeHtml(item.id)}"
          data-skill-index="${index}"
          aria-pressed="${item.id === active.id ? 'true' : 'false'}"${revealAttr}
          style="--stagger-i: ${index}"
        >
          <span class="skill-selector-title">${escapeHtml(item.title)}</span>
          <span class="skill-selector-desc">${escapeHtml(item.shortDesc)}</span>
        </button>
      `
      )
      .join('');

    const buttons = Array.from(selector.querySelectorAll('[data-skill-id]'));
    buttons.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        sideState.activeSkillId = btn.getAttribute('data-skill-id') ?? '';
        renderFaceSkills(sideKey, { rebuildSelectors: false });
      });

      btn.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
        event.preventDefault();
        const nextIdx =
          event.key === 'ArrowDown'
            ? (idx + 1) % buttons.length
            : (idx - 1 + buttons.length) % buttons.length;
        const targetBtn = buttons[nextIdx];
        sideState.activeSkillId = targetBtn.getAttribute('data-skill-id') ?? '';
        renderFaceSkills(sideKey, { rebuildSelectors: false });
        selector.querySelector(`[data-skill-index="${nextIdx}"]`)?.focus();
      });
    });

    sideState.skillsInitialized = true;
  } else {
    selector.querySelectorAll('[data-skill-id]').forEach((btn) => {
      const isCurrent = btn.getAttribute('data-skill-id') === active.id;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
    });
  }

  const toolsHtml = active.tools
    .map(
      (tool, idx) => `
      <div class="tool-chip" style="--chip-i: ${idx}">
        <span>${escapeHtml(tool.name)}</span>
        <span class="tool-level">${escapeHtml(tool.level)}</span>
      </div>
    `
    )
    .join('');

  showcase.innerHTML = `
    <div class="showcase-content">
      <div>
        <h3 class="showcase-title">${escapeHtml(active.title)}</h3>
        <p class="showcase-desc">${escapeHtml(active.detailDesc)}</p>
      </div>

      <div class="tool-list" aria-label="Daftar perangkat dan kompetensi">
        ${toolsHtml}
      </div>

      <div class="deliverable-box">
        <div>
          <div class="deliverable-kicker">${escapeHtml(active.deliverable.label)}</div>
          <h4 class="deliverable-title">${escapeHtml(active.deliverable.title)}</h4>
          <p class="deliverable-desc">${escapeHtml(active.deliverable.desc)}</p>
        </div>
        <span class="deliverable-metric">${escapeHtml(active.deliverable.metric)}</span>
      </div>
    </div>
  `;
}

async function copyTextToClipboard(text, successMsg, fallbackMsg) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
    showToast(successMsg);
  } catch {
    showToast(fallbackMsg || successMsg);
  }
}

function buildContactUrls({ recipient, sideLabel, name, email, organization, topic, subject, message }) {
  const finalSubject = subject ? subject : `[${topic}] Pesan dari ${name}`;
  const formattedBody = [
    'Halo Nadhif Wira Rasendria,',
    '',
    `Saya menghubungi melalui portofolio sisi ${sideLabel} dengan detail berikut:`,
    `Nama: ${name}`,
    `Email: ${email}`,
    `Perusahaan / Instansi: ${organization || '-'}`,
    `Keperluan: ${topic}`,
    '',
    'Pesan:',
    message,
  ].join('\n');

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${encodeURIComponent(finalSubject)}&body=${encodeURIComponent(formattedBody)}`;
  const mailtoUrl = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(finalSubject)}&body=${encodeURIComponent(formattedBody)}`;

  return { finalSubject, formattedBody, gmailUrl, mailtoUrl };
}

function openContactModal(sideKey) {
  const recipient = CV_DATA.contact.email;
  const sideData = CV_DATA.sides[sideKey];
  const formCfg = CV_DATA.contact.contactForm ?? {};
  const topics =
    Array.isArray(formCfg.topics) && formCfg.topics.length > 0
      ? formCfg.topics
      : ['Rekrutmen / Hire', 'Tawaran Magang', 'Kolaborasi Proyek', 'Proyek Freelance'];
  let selectedTopic = formCfg.defaultTopics?.[sideKey] ?? topics[0];

  const topicPillsHtml = topics
    .map((topic) => {
      const isSelected = topic === selectedTopic;
      return `
        <button
          type="button"
          class="topic-pill ${isSelected ? 'is-active' : ''}"
          role="radio"
          data-topic="${escapeHtml(topic)}"
          aria-checked="${isSelected ? 'true' : 'false'}"
        >
          ${escapeHtml(topic)}
        </button>
      `;
    })
    .join('');

  openModal({
    category: `Ajakan Kerja Sama | ${recipient}`,
    title: 'Kirim Pesan ke Nadhif',
    focusSelector: '#cf-name',
    bodyHtml: `
      <form id="contact-hire-form" class="contact-form" novalidate>
        <p class="contact-form-intro">
          Isi formulir di bawah untuk tawaran hire, magang, atau ajakan kerja sama. Pesan ditujukan ke
          <span class="text-emphasis">${escapeHtml(recipient)}</span>.
        </p>

        <div class="form-group">
          <span class="form-label">Keperluan</span>
          <div class="topic-pills" role="radiogroup" aria-label="Pilih keperluan pesan">
            ${topicPillsHtml}
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label" for="cf-name">Nama Lengkap <span class="form-required">*</span></label>
            <input id="cf-name" name="name" type="text" class="form-input" autocomplete="name" placeholder="Contoh: Andi Pratama" required />
            <span class="field-error" data-error-for="name"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="cf-email">Email Anda <span class="form-required">*</span></label>
            <input id="cf-email" name="email" type="email" class="form-input" autocomplete="email" placeholder="nama@perusahaan.com" required />
            <span class="field-error" data-error-for="email"></span>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label" for="cf-org">Perusahaan / Instansi (Opsional)</label>
            <input id="cf-org" name="organization" type="text" class="form-input" autocomplete="organization" placeholder="Nama perusahaan atau komunitas" />
          </div>

          <div class="form-group">
            <label class="form-label" for="cf-subject">Subjek Singkat (Opsional)</label>
            <input id="cf-subject" name="subject" type="text" class="form-input" placeholder="Misal: Tawaran Magang NOC / Desain" />
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="cf-message">Pesan &amp; Detail Ajakan <span class="form-required">*</span></label>
          <textarea id="cf-message" name="message" class="form-textarea" rows="4" placeholder="Ceritakan singkat posisi, proyek, atau jadwal diskusi yang ditawarkan..." required></textarea>
          <span class="field-error" data-error-for="message"></span>
        </div>

        <div class="form-status" id="cf-status" role="status" aria-live="polite" hidden></div>

        <div class="contact-form-actions">
          <button type="submit" class="btn-primary contact-submit-btn" id="cf-submit-btn">
            ${getSendSvg()}
            <span>Kirim Pesan</span>
          </button>
          <button type="button" class="btn-outline" id="cf-gmail-btn">
            <span>Buka di Gmail Web</span>
            ${getArrowUpRightSvg()}
          </button>
        </div>
      </form>
    `,
  });

  const modalBody = document.getElementById('modal-body');
  const form = document.getElementById('contact-hire-form');
  if (!modalBody || !form) return;

  const nameInput = document.getElementById('cf-name');
  const emailInput = document.getElementById('cf-email');
  const orgInput = document.getElementById('cf-org');
  const subjectInput = document.getElementById('cf-subject');
  const messageInput = document.getElementById('cf-message');
  const statusEl = document.getElementById('cf-status');
  const submitBtn = document.getElementById('cf-submit-btn');
  const gmailBtn = document.getElementById('cf-gmail-btn');

  const pillButtons = Array.from(form.querySelectorAll('.topic-pill'));
  pillButtons.forEach((pill) => {
    pill.addEventListener('click', () => {
      selectedTopic = pill.getAttribute('data-topic') || topics[0];
      pillButtons.forEach((btn) => {
        const active = btn === pill;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-checked', active ? 'true' : 'false');
      });
    });
  });

  function setFieldError(fieldKey, inputEl, errorMsg) {
    const errEl = form.querySelector(`[data-error-for="${fieldKey}"]`);
    if (errorMsg) {
      inputEl?.setAttribute('aria-invalid', 'true');
      if (errEl) errEl.textContent = errorMsg;
    } else {
      inputEl?.removeAttribute('aria-invalid');
      if (errEl) errEl.textContent = '';
    }
  }

  [
    ['name', nameInput],
    ['email', emailInput],
    ['message', messageInput],
  ].forEach(([key, inputEl]) => {
    inputEl?.addEventListener('input', () => setFieldError(key, inputEl, ''));
  });

  function validateAndRead() {
    const name = String(nameInput?.value ?? '').trim();
    const email = String(emailInput?.value ?? '').trim();
    const organization = String(orgInput?.value ?? '').trim();
    const subject = String(subjectInput?.value ?? '').trim();
    const message = String(messageInput?.value ?? '').trim();

    setFieldError('name', nameInput, '');
    setFieldError('email', emailInput, '');
    setFieldError('message', messageInput, '');

    let firstInvalid = null;
    if (name.length < 2) {
      setFieldError('name', nameInput, 'Masukkan nama lengkap Anda.');
      firstInvalid = firstInvalid || nameInput;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError('email', emailInput, 'Masukkan alamat email yang valid.');
      firstInvalid = firstInvalid || emailInput;
    }
    if (message.length < 10) {
      setFieldError('message', messageInput, 'Tuliskan detail pesan minimal 10 karakter.');
      firstInvalid = firstInvalid || messageInput;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return null;
    }

    return {
      recipient,
      sideLabel: sideData.label,
      name,
      email,
      organization,
      topic: selectedTopic,
      subject,
      message,
    };
  }

  function showFallbackStatus(urls) {
    if (!statusEl) return;
    statusEl.className = 'form-status is-fallback';
    statusEl.hidden = false;
    statusEl.innerHTML = `
      <p class="form-status-text">
        Pengiriman otomatis gagal terhubung dari browser. Silakan kirim langsung lewat Gmail Web, aplikasi email, atau salin draft pesan Anda.
      </p>
      <div class="form-status-actions">
        <a href="${escapeHtml(urls.gmailUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary btn-compact">
          <span>Kirim via Gmail Web</span>
          ${getArrowUpRightSvg()}
        </a>
        <a href="${escapeHtml(urls.mailtoUrl)}" class="btn-outline btn-compact">
          <span>Aplikasi Email</span>
          ${getArrowUpRightSvg()}
        </a>
        <button type="button" class="btn-outline btn-compact" id="cf-copy-draft-btn">
          ${getCopySvg()}
          <span>Salin Draft</span>
        </button>
      </div>
    `;

    document.getElementById('cf-copy-draft-btn')?.addEventListener('click', () => {
      copyTextToClipboard(urls.formattedBody, 'Draft pesan berhasil disalin', 'Gagal menyalin draft pesan');
    });
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const payload = validateAndRead();
    if (!payload) return;

    const urls = buildContactUrls(payload);
    if (statusEl) {
      statusEl.hidden = true;
      statusEl.innerHTML = '';
    }
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `${getSendSvg()}<span>Mengirim pesan...</span>`;
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 9000);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          instansi: payload.organization || '-',
          keperluan: payload.topic,
          sisi_portofolio: payload.sideLabel,
          message: payload.message,
          _subject: urls.finalSubject,
          _replyto: payload.email,
          _template: 'table',
          _captcha: 'false',
        }),
        signal: controller.signal,
      });

      const data = await response.json().catch(() => null);
      if (response.ok && (data?.success === true || data?.success === 'true')) {
        modalBody.innerHTML = `
          <div class="contact-success-card">
            <div class="contact-success-icon" aria-hidden="true">${getCheckSvg()}</div>
            <h4 class="contact-success-title">Pesan Terkirim!</h4>
            <p class="modal-block-text">
              Terima kasih, <span class="text-emphasis">${escapeHtml(payload.name)}</span>. Pesan dengan topik
              <span class="text-emphasis">${escapeHtml(payload.topic)}</span> telah dikirim ke
              <span class="text-emphasis">${escapeHtml(recipient)}</span>.
            </p>
            <p class="contact-success-note">
              Catatan: pada pengiriman pertama kali via FormSubmit, inbox ${escapeHtml(recipient)} akan menerima email aktivasi satu kali untuk mengonfirmasi penerimaan pesan.
            </p>
            <div class="contact-success-actions">
              <a href="${escapeHtml(urls.gmailUrl)}" target="_blank" rel="noopener noreferrer" class="btn-outline btn-compact">
                <span>Buka via Gmail Web</span>
                ${getArrowUpRightSvg()}
              </a>
              <button type="button" class="btn-outline btn-compact" id="cf-success-copy-btn">
                ${getCopySvg()}
                <span>Salin Draft</span>
              </button>
              <button type="button" class="btn-primary btn-compact" id="cf-send-another-btn">
                <span>Kirim Pesan Lain</span>
              </button>
            </div>
          </div>
        `;

        document.getElementById('cf-success-copy-btn')?.addEventListener('click', () => {
          copyTextToClipboard(urls.formattedBody, 'Draft pesan berhasil disalin', 'Gagal menyalin draft pesan');
        });
        document.getElementById('cf-send-another-btn')?.addEventListener('click', () => openContactModal(sideKey));
        showToast(`Pesan berhasil dikirim ke ${recipient}`);
        return;
      }

      throw new Error('Submission failed');
    } catch {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `${getSendSvg()}<span>Kirim Pesan</span>`;
      }
      showFallbackStatus(urls);
      showToast('Gunakan Gmail Web atau salin draft untuk mengirim');
    } finally {
      window.clearTimeout(timeoutId);
    }
  });

  gmailBtn?.addEventListener('click', () => {
    const payload = validateAndRead();
    if (!payload) return;
    const urls = buildContactUrls(payload);
    window.open(urls.gmailUrl, '_blank', 'noopener,noreferrer');
    showToast(`Membuka Gmail Web untuk ${recipient}`);
  });
}

function bindFaceEvents(sideKey) {
  const face = document.getElementById(`side-${sideKey}`);
  if (!face) return;
  const sideData = CV_DATA.sides[sideKey];
  const sideState = state.sides[sideKey];

  const projFilterWrap = face.querySelector('[data-role="project-filters"]');
  const projButtons = Array.from(projFilterWrap?.querySelectorAll('[data-proj-filter]') ?? []);
  projButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      sideState.projectCategory = btn.getAttribute('data-proj-filter') ?? 'Semua';
      projButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      syncGlidePill(projFilterWrap, btn, 'glide-pill-solid');
      renderFaceProjects(sideKey, true);
    });
  });

  const expFilterWrap = face.querySelector('[data-role="exp-filters"]');
  const expButtons = Array.from(expFilterWrap?.querySelectorAll('[data-exp-filter]') ?? []);
  expButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      sideState.expCategory = btn.getAttribute('data-exp-filter') ?? 'Semua';
      expButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      syncGlidePill(expFilterWrap, btn, 'glide-pill-solid');
      renderFaceExperience(sideKey, true);
    });
  });

  const tabsWrap = face.querySelector('[data-role="skills-tabs"]');
  const tabButtons = Array.from(tabsWrap?.querySelectorAll('[data-skill-tab]') ?? []);
  tabButtons.forEach((tab) => {
    tab.addEventListener('click', () => {
      const nextTab = tab.getAttribute('data-skill-tab');
      if (nextTab !== 'technical' && nextTab !== 'soft') return;
      sideState.skillTab = nextTab;
      sideState.activeSkillId = sideData.skills[nextTab][0]?.id ?? '';
      tabButtons.forEach((t) => {
        const isCurrent = t === tab;
        t.classList.toggle('is-active', isCurrent);
        t.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
      });
      syncGlidePill(tabsWrap, tab, 'glide-pill-solid');
      renderFaceSkills(sideKey, { rebuildSelectors: true });
    });
  });

  face.querySelectorAll('[data-cert-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-cert-id');
      const cert = sideData.certificates.find((item) => item.id === id);
      if (!cert) return;

      const imageHtml = cert.image
        ? `<img src="${escapeHtml(cert.image)}" alt="${escapeHtml(cert.imageAlt || cert.title)}" class="modal-img modal-img--cert" width="1938" height="1313" />`
        : '';
      const pdfActionHtml = cert.pdf
        ? `<div class="modal-actions">
            <a href="${escapeHtml(cert.pdf)}" target="_blank" rel="noopener noreferrer" class="btn-primary btn-compact">
              <span>Buka Sertifikat PDF</span>
              ${getArrowUpRightSvg()}
            </a>
          </div>`
        : '';

      openModal({
        category: `${cert.category} | ${cert.date || cert.year}`,
        title: cert.title,
        bodyHtml: `
          ${imageHtml}
          <div>
            <h4 class="modal-block-title">Penyelenggara</h4>
            <p class="modal-block-text">${escapeHtml(cert.issuer)}</p>
          </div>
          <div>
            <h4 class="modal-block-title">Kredensial &amp; Tahun</h4>
            <p class="modal-block-text cert-id">${escapeHtml(cert.credentialId)}</p>
          </div>
          <div>
            <h4 class="modal-block-title">Ringkasan Materi</h4>
            <p class="modal-block-text">${escapeHtml(cert.summary)}</p>
          </div>
          <div class="course-tags">
            ${cert.skills.map((sk) => `<span class="course-tag">${escapeHtml(sk)}</span>`).join('')}
          </div>
          ${pdfActionHtml}
        `,
      });
    });
  });

  const copyBtn = face.querySelector('[data-role="copy-email-btn"]');
  copyBtn?.addEventListener('click', () => {
    const email = CV_DATA.contact.email;
    copyTextToClipboard(email, 'Alamat email berhasil disalin', `Email: ${email}`);
  });

  face.querySelector('[data-role="open-contact-modal"]')?.addEventListener('click', () => {
    openContactModal(sideKey);
  });

  face.querySelector('[data-role="closing-print-btn"]')?.addEventListener('click', triggerPrint);
}

function renderFace(sideKey) {
  const canvas = document.getElementById(`canvas-${sideKey}`);
  if (!canvas) return;
  canvas.innerHTML = buildFaceHtml(sideKey);
  renderFaceProjects(sideKey, false);
  renderFaceExperience(sideKey, false);
  renderFaceSkills(sideKey, { rebuildSelectors: true });
  bindFaceEvents(sideKey);
}

function updateSwitcherUi(activeSide) {
  document.querySelectorAll('[data-side-switch]').forEach((btn) => {
    const match = btn.getAttribute('data-side-switch') === activeSide;
    btn.classList.toggle('is-active', match);
    btn.setAttribute('aria-pressed', match ? 'true' : 'false');
  });

  const headerSwitcher = document.getElementById('header-side-switcher');
  syncGlidePill(headerSwitcher, headerSwitcher?.querySelector('.side-switch-btn.is-active'), 'glide-pill-solid');
}

function syncSideChrome() {
  const activeSide = state.side;
  const sideData = CV_DATA.sides[activeSide];

  document.title = `Nadhif Wira Rasendria | Portofolio ${sideData.label}`;
  const brandHomeLink = document.getElementById('brand-home-link');
  if (brandHomeLink) brandHomeLink.setAttribute('href', `#${activeSide}-profile`);

  const hasInternships = Array.isArray(sideData.internships) && sideData.internships.length > 0;
  document.querySelectorAll('.nav-link[data-nav-key], .drawer-link[data-nav-key]').forEach((link) => {
    const key = link.getAttribute('data-nav-key');
    if (!key) return;
    link.setAttribute('href', `#${activeSide}-${key}`);
    if (key === 'internship') {
      link.hidden = !hasInternships;
      if (sideData.internshipMeta?.navLabel) {
        link.textContent = sideData.internshipMeta.navLabel;
      }
    } else if (key === 'credentials') {
      link.textContent = sideData.credentialsMeta.navLabel;
    }
  });

  updateSwitcherUi(activeSide);

  try {
    const url = new URL(window.location.href);
    url.searchParams.set('side', sideData.urlParam || activeSide);
    window.history.replaceState(null, '', url);
  } catch {
    // Ignore history restrictions
  }
}

function setupActiveHeroTyping() {
  stopActiveTyping();
  const face = document.getElementById(`side-${state.side}`);
  const target = face?.querySelector(`[data-hero-typed="${state.side}"]`);
  const hero = face?.querySelector('.hero-section');
  if (!target || !hero) return;

  const word = CV_DATA.sides[state.side].hero.wordRight || 'Folio';
  if (prefersReducedMotion()) {
    target.textContent = word;
    target.classList.remove('is-typing');
    return;
  }

  let charCount = 0;
  let phase = 'typing';
  let timerId = 0;
  let caretTimerId = 0;
  let isVisible = true;
  let stopped = false;

  const isFlipArrival = document.documentElement.classList.contains('is-side-flip-arrival');
  if (isFlipArrival) {
    // Tampilkan kata utuh pada frame awal agar snapshot View Transition terlihat jelas
    charCount = word.length;
    phase = 'hold';
    target.textContent = word;
    target.classList.remove('is-typing');
  } else {
    target.textContent = '';
    target.classList.add('is-typing');
  }

  function clearTimers() {
    window.clearTimeout(timerId);
    window.clearTimeout(caretTimerId);
  }

  function scheduleTick(delay) {
    window.clearTimeout(timerId);
    if (stopped || !isVisible) return;
    timerId = window.setTimeout(tick, delay);
  }

  function tick() {
    if (stopped || !isVisible) return;
    if (phase === 'typing') {
      target.classList.add('is-typing');
      charCount += 1;
      target.textContent = word.slice(0, charCount);
      if (charCount >= word.length) {
        phase = 'hold';
        caretTimerId = window.setTimeout(() => {
          if (!stopped && phase === 'hold') target.classList.remove('is-typing');
        }, 700);
        scheduleTick(2800);
        return;
      }
      scheduleTick(145);
      return;
    }
    if (phase === 'hold') {
      phase = 'erasing';
      target.classList.add('is-typing');
      scheduleTick(120);
      return;
    }
    if (phase === 'erasing') {
      target.classList.add('is-typing');
      charCount = Math.max(0, charCount - 1);
      target.textContent = word.slice(0, charCount);
      if (charCount === 0) {
        phase = 'typing';
        scheduleTick(400);
        return;
      }
      scheduleTick(75);
    }
  }

  let observer = null;
  if (typeof IntersectionObserver !== 'undefined') {
    observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const nowVisible = entry.isIntersecting;
        if (nowVisible === isVisible) return;
        isVisible = nowVisible;
        if (isVisible) scheduleTick(220);
        else clearTimers();
      },
      { threshold: 0.1 }
    );
    observer.observe(hero);
  }

  stopActiveTyping = () => {
    stopped = true;
    clearTimers();
    observer?.disconnect();
    target.textContent = word;
    target.classList.remove('is-typing');
  };

  scheduleTick(isFlipArrival ? 1400 : 240);
}

function setupScrollReveal() {
  revealObserver?.disconnect();
  const activeFace = document.getElementById(`side-${state.side}`);
  if (!activeFace) return;

  const nodes = Array.from(activeFace.querySelectorAll('[data-reveal]'));
  if (nodes.length === 0) return;

  if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
    revealAllInScope(activeFace);
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        revealElement(entry.target);
        revealObserver?.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
  );

  nodes.forEach((node) => {
    if (node.getBoundingClientRect().top < window.innerHeight * 0.96) {
      revealElement(node);
    } else {
      revealObserver.observe(node);
    }
  });
}

function setupStatRollup() {
  if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') return;

  document.querySelectorAll('[data-role="stats-strip"]').forEach((strip) => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();

        strip.querySelectorAll('.stat-number').forEach((el) => {
          const raw = el.getAttribute('data-stat-value') ?? '0';
          const suffix = el.getAttribute('data-stat-suffix') ?? '';
          const target = Number(raw);
          if (!Number.isFinite(target)) return;

          const decimals = raw.includes('.') ? raw.split('.')[1].length : 0;
          const duration = 800;
          const start = performance.now();
          function step(now) {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            const value = (target * eased).toFixed(decimals);
            el.textContent = `${value}${suffix}`;
            if (t < 1) {
              requestAnimationFrame(step);
            } else {
              el.textContent = `${raw}${suffix}`;
            }
          }
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(strip);
  });
}

function setupScrollEffects() {
  const header = document.getElementById('top');
  const progressEl = document.getElementById('scroll-progress');
  const backdropEl = document.getElementById('page-backdrop');
  const heroBlurEl = document.getElementById('backdrop-hero-blur');

  let ticking = false;

  function update() {
    ticking = false;
    if (state.isFlipping) return;

    const activeFace = document.getElementById(`side-${state.side}`);
    const hero = activeFace?.querySelector('.hero-section');
    const y = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.max(0, Math.min(1, y / maxScroll));

    if (progressEl) {
      progressEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
      progressEl.classList.toggle('is-active', y > 8);
    }

    if (header) {
      header.classList.toggle('is-scrolled', y > 24);
    }

    if (backdropEl && hero) {
      const heroHeight = Math.max(320, hero.offsetHeight);
      const fadeStart = heroHeight * 0.16;
      const fadeEnd = heroHeight * 0.72;
      const rawT = Math.max(0, Math.min(1, (y - fadeStart) / Math.max(1, fadeEnd - fadeStart)));
      const eased = rawT * rawT * (3 - 2 * rawT);
      const heroOpacity = 1 - eased;
      const scrollScale = 0.985 + 0.015 * eased;

      backdropEl.style.setProperty('--hero-bg-opacity', heroOpacity.toFixed(4));
      backdropEl.style.setProperty('--scroll-bg-opacity', eased.toFixed(4));
      backdropEl.style.setProperty('--scroll-bg-scale', scrollScale.toFixed(4));

      if (heroBlurEl) {
        heroBlurEl.classList.toggle('is-paused', eased >= 0.99);
      }
    }
  }

  function requestUpdate() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }

  refreshScrollEffects = update;
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  update();
}

function setupScrollSpy() {
  const primaryNav = document.querySelector('.primary-nav');
  const links = Array.from(document.querySelectorAll('.nav-link[data-nav-key]'));

  function setActiveTarget(activeKey) {
    let activeLink = null;
    links.forEach((link) => {
      const match = activeKey !== null && link.getAttribute('data-nav-key') === activeKey;
      if (match) {
        link.setAttribute('aria-current', 'location');
        activeLink = link;
      } else {
        link.removeAttribute('aria-current');
      }
    });
    syncGlidePill(primaryNav, activeLink, 'glide-pill-nav');
  }

  function resolveActiveSection() {
    if (state.isFlipping) return;
    const activeFace = document.getElementById(`side-${state.side}`);
    const aboutSection = activeFace?.querySelector('[data-section-key="about"]');
    const y = window.scrollY;

    if (aboutSection && y < aboutSection.offsetTop - 160) {
      setActiveTarget(null);
      return;
    }

    if (window.innerHeight + y >= document.documentElement.scrollHeight - 24) {
      setActiveTarget('contact');
      return;
    }

    const keys = ['about', 'education', 'skills', 'projects', 'internship', 'credentials', 'contact'];
    const firstVisible = keys.find((k) => visibleSpyKeys.has(k));
    if (firstVisible) {
      setActiveTarget(firstVisible);
    }
  }

  function attachSpyObserver() {
    spyObserver?.disconnect();
    visibleSpyKeys.clear();
    const activeFace = document.getElementById(`side-${state.side}`);
    if (!activeFace || typeof IntersectionObserver === 'undefined') return;

    const tracked = ['about', 'education', 'skills', 'projects', 'internship', 'credentials', 'contact']
      .map((k) => activeFace.querySelector(`[data-section-key="${k}"]`))
      .filter(Boolean);

    spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const key = entry.target.getAttribute('data-section-key');
          if (!key) return;
          if (entry.isIntersecting) visibleSpyKeys.add(key);
          else visibleSpyKeys.delete(key);
        });
        resolveActiveSection();
      },
      { rootMargin: '-22% 0px -58% 0px' }
    );

    tracked.forEach((sec) => spyObserver.observe(sec));
    resolveActiveSection();
  }

  let spyTick = false;
  window.addEventListener(
    'scroll',
    () => {
      if (spyTick) return;
      spyTick = true;
      requestAnimationFrame(() => {
        spyTick = false;
        resolveActiveSection();
      });
    },
    { passive: true }
  );

  refreshScrollSpy = attachSpyObserver;
  attachSpyObserver();
}

function measureTargetScroll(targetSide, targetSection) {
  const toFace = document.getElementById(`side-${targetSide}`);
  const toCanvas = toFace?.querySelector('.face-scroll-canvas');
  if (!toFace || !toCanvas) return 0;

  const wasHidden = toFace.hidden;
  if (wasHidden) {
    toFace.style.visibility = 'hidden';
    toFace.style.position = 'fixed';
    toFace.style.top = '0';
    toFace.style.insetInline = '0';
    toFace.style.pointerEvents = 'none';
    toFace.style.zIndex = '-1';
    toFace.hidden = false;
  }

  revealAllInScope(toFace);
  let targetY = 0;
  if (targetSection) {
    const el = document.getElementById(`${targetSide}-${targetSection}`);
    if (el) {
      const maxScroll = Math.max(0, toCanvas.offsetHeight - window.innerHeight);
      const navHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 64;
      targetY = Math.max(0, Math.min(maxScroll, el.offsetTop - navHeight - 16));
    }
  }

  if (wasHidden) {
    toFace.hidden = true;
    toFace.style.visibility = '';
    toFace.style.position = '';
    toFace.style.top = '';
    toFace.style.insetInline = '';
    toFace.style.pointerEvents = '';
    toFace.style.zIndex = '';
  }

  return Math.round(targetY);
}

function flipToSide(targetSide, { targetSection = null } = {}) {
  if (!SIDE_KEYS.includes(targetSide) || state.isFlipping) return;

  if (targetSide === state.side) {
    if (targetSection) {
      document.getElementById(`${state.side}-${targetSection}`)?.scrollIntoView({ behavior: 'smooth' });
    }
    return;
  }

  const fromSide = state.side;
  const fromFace = document.getElementById(`side-${fromSide}`);
  const toFace = document.getElementById(`side-${targetSide}`);
  const fromCanvas = fromFace?.querySelector('.face-scroll-canvas');
  const toCanvas = toFace?.querySelector('.face-scroll-canvas');
  const stage = document.getElementById('flip-stage');
  const card = document.getElementById('flip-card');
  if (!fromFace || !toFace || !fromCanvas || !toCanvas || !stage || !card) return;

  const toScrollY = measureTargetScroll(targetSide, targetSection);

  if (prefersReducedMotion()) {
    stopActiveTyping();
    fromFace.hidden = true;
    toFace.hidden = false;
    state.side = targetSide;
    document.documentElement.setAttribute('data-side', targetSide);
    syncSideChrome();
    revealAllInScope(toFace);
    window.scrollTo({ top: toScrollY, behavior: 'instant' });
    setupActiveHeroTyping();
    refreshScrollSpy();
    refreshScrollEffects();
    requestAnimationFrame(syncAllGlidePills);
    return;
  }

  state.isFlipping = true;
  stopActiveTyping();
  closeDrawer(false);

  const fromScrollY = window.scrollY;
  const isForward = fromSide === 'design' && targetSide === 'telecom';

  let sheen = card.querySelector('.flip-sheen');
  if (!sheen) {
    sheen = document.createElement('div');
    sheen.className = 'flip-sheen';
    sheen.setAttribute('aria-hidden', 'true');
    card.appendChild(sheen);
  }

  updateSwitcherUi(targetSide);

  document.body.classList.add('is-flipping');
  stage.classList.add('is-flipping', isForward ? 'is-flip-forward' : 'is-flip-backward');

  fromFace.hidden = false;
  toFace.hidden = false;
  fromFace.classList.add('is-face-front');
  toFace.classList.add('is-face-back', isForward ? 'is-face-back-forward' : 'is-face-back-backward');

  fromCanvas.style.transform = `translate3d(0, ${-fromScrollY}px, 0)`;
  toCanvas.style.transform = `translate3d(0, ${-toScrollY}px, 0)`;

  const midTimer = window.setTimeout(() => {
    document.documentElement.setAttribute('data-side', targetSide);
    const nextSideData = CV_DATA.sides[targetSide];
    const nextHasInternships = Array.isArray(nextSideData.internships) && nextSideData.internships.length > 0;
    document.querySelectorAll('.nav-link[data-nav-key="internship"], .drawer-link[data-nav-key="internship"]').forEach((el) => {
      el.hidden = !nextHasInternships;
      if (nextSideData.internshipMeta?.navLabel) {
        el.textContent = nextSideData.internshipMeta.navLabel;
      }
    });
    document.querySelectorAll('.nav-link[data-nav-key="credentials"], .drawer-link[data-nav-key="credentials"]').forEach((el) => {
      el.textContent = nextSideData.credentialsMeta.navLabel;
    });
  }, 420);

  let settled = false;
  let safetyTimer = 0;

  function finishFlip() {
    if (settled) return;
    settled = true;
    window.clearTimeout(midTimer);
    window.clearTimeout(safetyTimer);
    card.removeEventListener('animationend', onAnimationEnd);

    fromCanvas.style.transform = '';
    toCanvas.style.transform = '';
    fromFace.hidden = true;
    fromFace.classList.remove('is-face-front');
    toFace.classList.remove('is-face-back', 'is-face-back-forward', 'is-face-back-backward');
    stage.classList.remove('is-flipping', 'is-flip-forward', 'is-flip-backward');
    document.body.classList.remove('is-flipping');

    state.side = targetSide;
    state.isFlipping = false;
    document.documentElement.setAttribute('data-side', targetSide);
    syncSideChrome();

    window.scrollTo({ top: toScrollY, behavior: 'instant' });
    setupScrollReveal();
    setupActiveHeroTyping();
    refreshScrollSpy();
    refreshScrollEffects();
    requestAnimationFrame(syncAllGlidePills);
  }

  function onAnimationEnd(event) {
    if (event.target !== card) return;
    finishFlip();
  }

  card.addEventListener('animationend', onAnimationEnd);
  safetyTimer = window.setTimeout(finishFlip, 980);
}

function setupSideSwitchListeners() {
  document.addEventListener('click', (event) => {
    const trigger = event.target?.closest?.('[data-side-switch]');
    if (!trigger) return;
    const targetSide = trigger.getAttribute('data-side-switch');
    if (targetSide === 'telecom') {
      closeDrawer(false);
      try {
        sessionStorage.setItem('side-flip-intent', JSON.stringify({ to: 'network', ts: Date.now() }));
      } catch {
        // Abaikan pembatasan storage
      }
      if ('onpagereveal' in window || prefersReducedMotion()) {
        window.location.assign('./network.html');
        return;
      }
      document.documentElement.classList.add('is-fallback-flip-out');
      window.setTimeout(() => {
        window.location.assign('./network.html');
      }, 360);
      return;
    }
    const targetSection = trigger.getAttribute('data-flip-section') || null;
    flipToSide(targetSide, { targetSection });
  });
}

function renderPrintCv() {
  const sheet = document.getElementById('print-cv-sheet');
  if (!sheet) return;
  const { profile, contact, printCv } = CV_DATA;

  const linkedinSocial = (contact.socials ?? []).find((s) =>
    String(s.name ?? '').toLowerCase().includes('linkedin')
  );
  const githubSocial = (contact.socials ?? []).find((s) =>
    String(s.name ?? '').toLowerCase().includes('github')
  );

  const contactRows = [
    { label: 'Alamat:', valueHtml: `<span class="print-contact-value">${escapeHtml(contact.location)}</span>` },
    {
      label: 'Email:',
      valueHtml: `<a class="print-contact-link" href="mailto:${escapeHtml(contact.email)}">${escapeHtml(contact.email)}</a>`,
    },
    linkedinSocial
      ? {
          label: 'LinkedIn:',
          valueHtml: `<a class="print-contact-link" href="${escapeHtml(linkedinSocial.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(linkedinSocial.handle)}</a>`,
        }
      : null,
    githubSocial
      ? {
          label: 'GitHub:',
          valueHtml: `<a class="print-contact-link" href="${escapeHtml(githubSocial.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(githubSocial.handle)}</a>`,
        }
      : null,
  ].filter(Boolean);

  const contactTableHtml = contactRows
    .map((row) => `<span class="print-contact-label">${escapeHtml(row.label)}</span>${row.valueHtml}`)
    .join('');

  const educationHtml = (printCv.education ?? [])
    .map((edu) => {
      const subText = String(edu.score ?? '').includes('IPK')
        ? `${edu.degree} - ${edu.score}`
        : edu.degree;
      return `
        <article class="print-edu-item">
          <div class="print-row-head">
            <span class="print-row-title">${escapeHtml(edu.institution)}</span>
            <span class="print-row-period">${escapeHtml(edu.period)}</span>
          </div>
          <div class="print-row-sub">${escapeHtml(subText)}</div>
        </article>
      `;
    })
    .join('');

  const orgGroups = new Map();
  for (const exp of (printCv.experience ?? []).filter((item) => item.category === 'Organisasi')) {
    if (!orgGroups.has(exp.organization)) orgGroups.set(exp.organization, []);
    orgGroups.get(exp.organization).push(exp);
  }

  const orgHtml = Array.from(orgGroups.entries())
    .map(([orgName, roles]) => {
      const rolesHtml = roles
        .map((r, idx) => {
          const bulletsHtml = (r.points ?? []).map((pt) => `<li>${escapeHtml(pt)}</li>`).join('');
          if (idx === 0) {
            return `
              <div class="print-role-group">
                <div class="print-row-head">
                  <span class="print-row-title">${escapeHtml(orgName)}</span>
                  <span class="print-row-period">${escapeHtml(r.period)}</span>
                </div>
                <div class="print-role-name">${escapeHtml(r.role)}</div>
                <ul class="print-bullets">${bulletsHtml}</ul>
              </div>
            `;
          }
          return `
            <div class="print-role-group">
              <div class="print-row-head print-subrole-head">
                <span class="print-row-title">${escapeHtml(r.role)}</span>
                <span class="print-row-period">${escapeHtml(r.period)}</span>
              </div>
              <ul class="print-bullets">${bulletsHtml}</ul>
            </div>
          `;
        })
        .join('');
      return `<article class="print-org-block">${rolesHtml}</article>`;
    })
    .join('');

  const projectBullets = [
    ...(printCv.projects ?? []).map((proj) => proj.summary),
    ...(printCv.experience ?? [])
      .filter((item) => item.category !== 'Organisasi' && Array.isArray(item.points) && item.points[0])
      .map((item) => item.points[0]),
  ].filter(Boolean);

  const projectsHtml = projectBullets.map((line) => `<li>${escapeHtml(line)}</li>`).join('');
  const certsHtml = (printCv.certificates ?? [])
    .map(
      (cert) =>
        `<li><span class="print-label-inline">${escapeHtml(cert.title)}</span> - ${escapeHtml(cert.issuer)} (${escapeHtml(cert.year)})</li>`
    )
    .join('');

  sheet.innerHTML = `
    <header class="print-header">
      <div class="print-photo-frame">
        <img
          src="${escapeHtml(profile.photo)}"
          alt="${escapeHtml(profile.photoAlt)}"
          class="print-photo"
          width="800"
          height="1000"
        />
      </div>
      <div class="print-identity">
        <h1 class="print-name">${escapeHtml(String(profile.name ?? '').toUpperCase())}</h1>
        <div class="print-contact-table">${contactTableHtml}</div>
      </div>
    </header>

    <section class="print-section">
      <h2 class="print-section-title">PROFIL</h2>
      <p class="print-paragraph">${escapeHtml(printCv.profileSummary)}</p>
    </section>

    <section class="print-section">
      <h2 class="print-section-title">PENDIDIKAN</h2>
      <div class="print-edu-list">${educationHtml}</div>
    </section>

    <section class="print-section">
      <h2 class="print-section-title">PENGALAMAN ORGANISASI</h2>
      <div class="print-org-list">${orgHtml}</div>
    </section>

    <section class="print-section">
      <h2 class="print-section-title">PENGALAMAN PROJECT</h2>
      <ul class="print-bullets">${projectsHtml}</ul>
    </section>

    <section class="print-section">
      <h2 class="print-section-title">KEAHLIAN</h2>
      <ul class="print-bullets">
        <li><span class="print-label-inline">Hardskill:</span> ${escapeHtml(printCv.hardskills.join(', '))}</li>
        <li><span class="print-label-inline">Softskill:</span> ${escapeHtml(printCv.softskills.join(', '))}</li>
        <li><span class="print-label-inline">Bahasa:</span> ${escapeHtml(printCv.bahasa)}.</li>
      </ul>
    </section>

    <section class="print-section">
      <h2 class="print-section-title">PELATIHAN &amp; SERTIFIKASI</h2>
      <ul class="print-bullets">${certsHtml}</ul>
    </section>
  `;
}

function prepareForPrint() {
  revealAllImmediate();
  renderPrintCv();
  document.getElementById('print-cv-sheet')?.removeAttribute('aria-hidden');
}

function restoreAfterPrint() {
  document.getElementById('print-cv-sheet')?.setAttribute('aria-hidden', 'true');
}

function triggerPrint() {
  prepareForPrint();
  window.print();
}

function setupThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  let themeTimer = 0;

  function syncButton(theme) {
    const isLight = theme === 'light';
    btn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
    btn.setAttribute('aria-label', isLight ? 'Ganti ke mode gelap' : 'Ganti ke mode terang');
  }

  const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  syncButton(current);

  btn.addEventListener('click', () => {
    const active = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = active === 'light' ? 'dark' : 'light';
    if (!prefersReducedMotion()) {
      document.documentElement.classList.add('theme-transitioning');
      window.clearTimeout(themeTimer);
      themeTimer = window.setTimeout(() => {
        document.documentElement.classList.remove('theme-transitioning');
      }, 350);
    }
    document.documentElement.setAttribute('data-theme', next);
    syncButton(next);
    try {
      localStorage.setItem('cv-theme', next);
    } catch {
      // Ignore storage failures
    }
    showToast(next === 'light' ? 'Mode terang aktif' : 'Mode gelap aktif');
  });
}

function setupPrintButtons() {
  document.getElementById('print-cv-btn')?.addEventListener('click', triggerPrint);
  document.getElementById('drawer-print-btn')?.addEventListener('click', () => {
    closeDrawer(false);
    triggerPrint();
  });
}

function setupMobileDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  const openBtn = document.getElementById('mobile-menu-open');
  const closeBtn = document.getElementById('mobile-menu-close');
  const backdrop = document.getElementById('drawer-backdrop');
  if (!drawer || !openBtn || !closeBtn || !backdrop) return;
  let drawerCloseTimer = 0;

  function open() {
    window.clearTimeout(drawerCloseTimer);
    drawer.hidden = false;
    document.documentElement.classList.add('drawer-open');
    document.body.classList.add('drawer-open');
    openBtn.setAttribute('aria-expanded', 'true');
    openBtn.setAttribute('aria-label', 'Tutup menu navigasi');
    requestAnimationFrame(() => {
      drawer.classList.add('is-open');
    });
    closeBtn.focus();
  }

  closeDrawer = function close(restoreFocus = true) {
    window.clearTimeout(drawerCloseTimer);
    drawer.classList.remove('is-open');
    openBtn.setAttribute('aria-expanded', 'false');
    openBtn.setAttribute('aria-label', 'Buka menu navigasi');
    document.documentElement.classList.remove('drawer-open');
    document.body.classList.remove('drawer-open');
    const delay = prefersReducedMotion() ? 0 : 340;
    drawerCloseTimer = window.setTimeout(() => {
      drawer.hidden = true;
      if (restoreFocus) openBtn.focus();
    }, delay);
  };

  openBtn.addEventListener('click', () => {
    if (drawer.classList.contains('is-open')) {
      closeDrawer(true);
    } else {
      open();
    }
  });
  closeBtn.addEventListener('click', () => closeDrawer(true));
  backdrop.addEventListener('click', () => closeDrawer(true));

  drawer.querySelectorAll('.drawer-link').forEach((link) => {
    link.addEventListener('click', () => closeDrawer(false));
  });

  document.addEventListener('keydown', (event) => {
    if (drawer.hidden) return;
    if (event.key === 'Escape') {
      closeDrawer();
      return;
    }
    if (event.key !== 'Tab') return;

    const focusables = Array.from(
      drawer.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')
    ).filter((el) => !el.hasAttribute('disabled') && !el.hidden);

    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}

function setupGlideResizeSync() {
  let resizeRaf = 0;
  window.addEventListener(
    'resize',
    () => {
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        syncAllGlidePills();
      });
    },
    { passive: true }
  );

  document.fonts?.ready.then(() => {
    requestAnimationFrame(syncAllGlidePills);
  });
}

function init() {
  if (!prefersReducedMotion() && typeof IntersectionObserver !== 'undefined') {
    document.documentElement.classList.add('js-motion');
  }
  window.addEventListener('beforeprint', prepareForPrint);
  window.addEventListener('afterprint', restoreAfterPrint);

  renderMetadata();
  renderFace('design');
  renderFace('telecom');

  document.getElementById('side-design').hidden = state.side !== 'design';
  document.getElementById('side-telecom').hidden = state.side !== 'telecom';

  renderPrintCv();
  syncSideChrome();
  setupSideSwitchListeners();
  setupThemeToggle();
  setupMobileDrawer();
  setupPrintButtons();
  setupModal();
  setupActiveHeroTyping();
  setupScrollReveal();
  setupStatRollup();
  setupScrollEffects();
  setupScrollSpy();
  setupGlideResizeSync();
  requestAnimationFrame(syncAllGlidePills);
}

init();
