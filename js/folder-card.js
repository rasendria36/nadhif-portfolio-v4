export function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function getArrowUpRightSvg() {
  return `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M7 7h10v10" />
  </svg>`;
}

/**
 * Ambil 3 dokumen untuk susunan kipas di dalam folder Creative.
 * Sampul utama (index 0) selalu ditempatkan di posisi tengah.
 */
export function getFolderPreviewDocs(proj) {
  const gallery =
    Array.isArray(proj.gallery) && proj.gallery.length > 0
      ? proj.gallery
      : [{ src: proj.image, alt: proj.imageAlt }];

  if (gallery.length >= 3) {
    return [
      { item: gallery[1], cropClass: '' },
      { item: gallery[0], cropClass: '' },
      { item: gallery[2], cropClass: '' },
    ];
  }

  if (gallery.length === 2) {
    return [
      { item: gallery[1], cropClass: 'doc-crop-left' },
      { item: gallery[0], cropClass: '' },
      { item: gallery[1], cropClass: 'doc-crop-right' },
    ];
  }

  const single = gallery[0];
  return [
    { item: single, cropClass: 'doc-crop-left' },
    { item: single, cropClass: 'doc-crop-center' },
    { item: single, cropClass: 'doc-crop-right' },
  ];
}

export function buildFolderCardHtml(proj, index, { animateSwap = false, isCurrent = false, inlineModal = false } = {}) {
  const [leftDoc, centerDoc, rightDoc] = getFolderPreviewDocs(proj);
  const href = `./project.html?id=${encodeURIComponent(proj.id)}`;
  const targetAttr = isCurrent ? '' : ' target="_blank" rel="opener"';
  const currentPill = isCurrent
    ? '<span class="folder-current-pill">Sedang Dibuka</span>'
    : '';
  const triggerOpenTag = inlineModal
    ? `<button
        type="button"
        class="folder-trigger"
        data-folder-project-id="${escapeHtml(proj.id)}"
        data-folder-inline="true"
        aria-label="Buka detail proyek ${escapeHtml(proj.title)}"
      >`
    : `<a
        class="folder-trigger"
        href="${escapeHtml(href)}"${targetAttr}
        data-folder-project-id="${escapeHtml(proj.id)}"
        aria-label="Buka folder proyek ${escapeHtml(proj.title)}"
      >`;
  const triggerCloseTag = inlineModal ? '</button>' : '</a>';

  return `
    <article class="folder-card${animateSwap ? ' is-card-enter' : ''}${isCurrent ? ' is-current' : ''}"${animateSwap ? '' : ' data-reveal="up"'} style="--stagger-i: ${Math.min(index, 5)}">
      ${triggerOpenTag}
        <div class="folder-shell">
          <div class="folder-stage">
            <div class="folder-back" aria-hidden="true"></div>
            <div class="folder-docs" aria-hidden="true">
              <figure class="folder-doc folder-doc--left ${leftDoc.cropClass}">
                <img src="${escapeHtml(leftDoc.item.src)}" alt="" width="320" height="240" />
              </figure>
              <figure class="folder-doc folder-doc--center ${centerDoc.cropClass}">
                <img src="${escapeHtml(centerDoc.item.src)}" alt="" width="320" height="240" />
              </figure>
              <figure class="folder-doc folder-doc--right ${rightDoc.cropClass}">
                <img src="${escapeHtml(rightDoc.item.src)}" alt="" width="320" height="240" />
              </figure>
            </div>
            <div class="folder-pocket-wrap">
              <div class="folder-pocket">
                <div class="folder-dots" aria-hidden="true">
                  <span class="folder-dot"></span>
                  <span class="folder-dot"></span>
                  <span class="folder-dot"></span>
                </div>
                <div class="folder-pocket-body">
                  <div class="folder-meta">
                    ${currentPill}
                    <h3 class="folder-title">${escapeHtml(proj.title)}</h3>
                  </div>
                  <span class="folder-arrow-circle" aria-hidden="true">${getArrowUpRightSvg()}</span>
                </div>
              </div>
              <svg class="folder-pocket-rim" viewBox="0 0 360 220" preserveAspectRatio="none" aria-hidden="true">
                <path
                  d="M 1 42 Q 1 32 10 32 L 48 32 C 66 32 72 1 94 1 L 266 1 C 288 1 294 32 312 32 L 350 32 Q 359 32 359 42"
                  fill="none"
                  stroke="var(--color-folder-pocket-rim)"
                  stroke-width="1.6"
                  vector-effect="non-scaling-stroke"
                />
              </svg>
            </div>
          </div>
        </div>
      ${triggerCloseTag}
    </article>
  `;
}

/**
 * Jalankan animasi dokumen keluar saat folder diklik sebelum membuka proyek.
 * Mendukung mode tab baru (halaman utama), modal inline, maupun pindah proyek dalam halaman (showcase).
 */
export function bindFolderCards(container, { newTab = true, onOpenProject = null, onInlineProject = null } = {}) {
  if (!container) return;
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  container.querySelectorAll('.folder-trigger').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return;
      }

      const card = trigger.closest('.folder-card');
      const projectId = trigger.getAttribute('data-folder-project-id') ?? '';
      const isInline = trigger.getAttribute('data-folder-inline') === 'true';
      const targetHref = trigger.getAttribute('href') || `./project.html?id=${encodeURIComponent(projectId)}`;

      if (isInline) {
        event.preventDefault();
        onInlineProject?.(projectId);
        return;
      }

      if (reduceMotion()) {
        event.preventDefault();
        if (newTab) {
          const win = window.open(targetHref, '_blank');
          if (!win) {
            window.location.assign(targetHref);
          }
        } else if (onOpenProject) {
          onOpenProject(projectId);
        } else {
          window.location.assign(targetHref);
        }
        return;
      }

      event.preventDefault();
      if (!card || card.classList.contains('is-opening')) return;

      card.classList.add('is-opening');

      let cleared = false;
      function cleanupOpening() {
        if (cleared) return;
        cleared = true;
        card.classList.remove('is-opening');
        window.removeEventListener('focus', cleanupOpening);
        document.removeEventListener('visibilitychange', onVisChange);
      }
      function onVisChange() {
        if (document.visibilityState === 'visible') {
          cleanupOpening();
        }
      }

      window.setTimeout(() => {
        if (newTab) {
          const win = window.open(targetHref, '_blank');
          if (!win) {
            window.location.assign(targetHref);
          }
          window.addEventListener('focus', cleanupOpening, { once: true });
          document.addEventListener('visibilitychange', onVisChange);
        } else if (onOpenProject) {
          onOpenProject(projectId);
        } else {
          window.location.assign(targetHref);
        }
      }, 380);

      window.setTimeout(cleanupOpening, 760);
    });
  });
}
