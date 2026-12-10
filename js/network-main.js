import { CV_DATA } from './network-data.js';

let supportsDisplayTransition;

function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    supportsDisplayTransition = false;
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

async function closeTopLayer(dialog) {
  if (!dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 450)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }
  dialog.close();
}

function wireDialogFallbacks(dialog) {
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeTopLayer(dialog);
  });

  dialog.addEventListener('close', () => {
    dialog.removeAttribute('data-closing');
    dialog.returnValue = '';
  });

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutside(e);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e)) closeTopLayer(dialog);
      pressedOutside = false;
    });
  }
}

function initMobileNav() {
  const toggleBtn = document.getElementById('nav-toggle-btn');
  const overlay = document.getElementById('nav-overlay');
  if (!toggleBtn || !overlay) return () => {};

  const setOpen = (isOpen, restoreFocus = false) => {
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    overlay.setAttribute('data-nav-open', String(isOpen));
    overlay.inert = !isOpen;
    document.documentElement.classList.toggle('nav-locked', isOpen);
    if (!isOpen && restoreFocus) toggleBtn.focus();
  };

  setOpen(false);

  toggleBtn.addEventListener('click', () => {
    const next = toggleBtn.getAttribute('aria-expanded') !== 'true';
    setOpen(next);
  });

  overlay.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target.closest('[data-nav-backdrop], [data-nav-close]')) {
      setOpen(false, true);
      return;
    }
    if (target.closest('a, [data-print-cv]')) {
      setOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && overlay.getAttribute('data-nav-open') === 'true') {
      setOpen(false, true);
    }
  });

  const desktopMq = window.matchMedia('(min-width: 1191px)');
  desktopMq.addEventListener('change', (e) => {
    if (e.matches) setOpen(false);
  });

  return () => setOpen(false);
}

function evalCubic(u, p1, p2) {
  const inv = 1 - u;
  return 3 * inv * inv * u * p1 + 3 * inv * u * u * p2 + u * u * u;
}

// Monotonic cubic-bezier(0.32, 0, 0.15, 1): fast launch, long smooth settle
function cubicBezierEase(t) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  let lo = 0;
  let hi = 1;
  let u = t;
  for (let i = 0; i < 10; i++) {
    u = (lo + hi) * 0.5;
    if (evalCubic(u, 0.32, 0.15) < t) lo = u;
    else hi = u;
  }
  u = (lo + hi) * 0.5;
  return evalCubic(u, 0, 1);
}

function getVisualTop(el) {
  const rect = el.getBoundingClientRect();
  const padTop = parseFloat(getComputedStyle(el).paddingTop) || 0;
  return rect.top + (padTop >= 48 ? padTop : 0);
}

function computeSectionScrollTop(targetEl) {
  if (targetEl.id === 'profile') return 0;
  const isBottomDock = window.matchMedia('(max-width: 768px)').matches;
  const topNav = document.querySelector('.top-nav');
  const navHeight = isBottomDock ? 0 : (topNav?.getBoundingClientRect().height || 56);
  const rect = targetEl.getBoundingClientRect();
  const padTop = parseFloat(getComputedStyle(targetEl).paddingTop) || 0;
  const offset = isBottomDock
    ? (padTop >= 48 ? 16 - padTop : 16)
    : (padTop >= 48 ? navHeight + 28 - padTop : navHeight + 24);
  const rawY = window.scrollY + rect.top - offset;
  const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  return Math.max(0, Math.min(maxY, rawY));
}

function focusSectionWithoutScroll(targetEl) {
  if (!(targetEl instanceof HTMLElement)) return;
  let addedTabIndex = false;
  if (!targetEl.hasAttribute('tabindex') && targetEl.tabIndex < 0) {
    targetEl.setAttribute('tabindex', '-1');
    addedTabIndex = true;
  }
  targetEl.focus({ preventScroll: true });
  if (addedTabIndex) {
    targetEl.addEventListener('blur', () => targetEl.removeAttribute('tabindex'), { once: true });
  }
}

function initNavExperience(closeMobileNav, revealUpTo) {
  const topNav = document.querySelector('.top-nav');
  const navBar = document.querySelector('.nav-bar');
  const indicator = document.querySelector('.nav-indicator');
  const desktopLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const mobileLinks = Array.from(document.querySelectorAll('.mobile-nav-list a[href^="#"]'));
  const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const scrollCancelKeys = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']);

  const desktopLinkMap = new Map();
  desktopLinks.forEach((link) => {
    const id = link.getAttribute('href')?.slice(1);
    if (id) desktopLinkMap.set(id, link);
  });

  const mobileLinkMap = new Map();
  mobileLinks.forEach((link) => {
    const id = link.getAttribute('href')?.slice(1);
    if (id) mobileLinkMap.set(id, link);
  });

  const trackedIds = ['profile', ...desktopLinkMap.keys(), 'contact'];
  const trackedSections = trackedIds
    .map((id) => document.getElementById(id))
    .filter((el) => el instanceof HTMLElement);

  let currentActiveId = null;
  let currentDesktopId = null;
  let lockedSectionId = null;
  let activeScroll = null;
  let scrollToken = 0;
  let spyRaf = 0;

  const positionIndicator = (activeLink) => {
    if (!indicator || !navBar) return;
    if (!activeLink) {
      indicator.removeAttribute('data-visible');
      return;
    }
    const navRect = navBar.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    if (navRect.width === 0 || linkRect.width === 0) {
      indicator.removeAttribute('data-visible');
      return;
    }
    const x = linkRect.left - navRect.left;
    const w = linkRect.width;
    const wasVisible = indicator.getAttribute('data-visible') === 'true';
    if (!wasVisible) {
      indicator.removeAttribute('data-ready');
      indicator.style.width = `${w}px`;
      indicator.style.transform = `translate3d(${x}px, -50%, 0)`;
      indicator.getBoundingClientRect();
      indicator.setAttribute('data-visible', 'true');
      requestAnimationFrame(() => {
        if (indicator.getAttribute('data-visible') === 'true') {
          indicator.setAttribute('data-ready', 'true');
        }
      });
    } else {
      indicator.style.width = `${w}px`;
      indicator.style.transform = `translate3d(${x}px, -50%, 0)`;
    }
  };

  const setActiveSection = (nextId, forcePosition = false) => {
    const sectionId = nextId || null;
    const desktopId = desktopLinkMap.has(sectionId) ? sectionId : null;
    if (!forcePosition && sectionId === currentActiveId) return;
    currentActiveId = sectionId;
    currentDesktopId = desktopId;

    desktopLinks.forEach((link) => {
      const id = link.getAttribute('href')?.slice(1);
      if (id === desktopId) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });

    mobileLinks.forEach((link) => {
      const id = link.getAttribute('href')?.slice(1);
      if (id === sectionId && mobileLinkMap.has(sectionId)) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });

    positionIndicator(desktopId ? desktopLinkMap.get(desktopId) : null);
  };

  const computeActiveSectionId = () => {
    const isBottomDock = window.matchMedia('(max-width: 768px)').matches;
    const navHeight = isBottomDock ? 0 : (topNav?.getBoundingClientRect().height || 56);
    const threshold = navHeight + 140;
    let activeId = trackedSections[0]?.id || 'profile';
    for (const section of trackedSections) {
      if (getVisualTop(section) <= threshold) {
        activeId = section.id;
      }
    }
    return activeId;
  };

  const syncScrollState = () => {
    if (topNav) {
      topNav.setAttribute('data-scrolled', String(window.scrollY > 8));
    }
    if (lockedSectionId) {
      setActiveSection(lockedSectionId);
      return;
    }
    setActiveSection(computeActiveSectionId());
  };

  const stopActiveScroll = () => {
    if (!activeScroll) return;
    cancelAnimationFrame(activeScroll.rafId);
    window.removeEventListener('wheel', activeScroll.onInterrupt);
    window.removeEventListener('touchstart', activeScroll.onInterrupt);
    window.removeEventListener('keydown', activeScroll.onKeyInterrupt);
    activeScroll = null;
  };

  const smoothScrollToTarget = (targetEl, hash, { focusTarget = false } = {}) => {
    if (!targetEl) return;
    closeMobileNav();
    stopActiveScroll();

    const token = ++scrollToken;
    const targetId = targetEl.id;
    lockedSectionId = targetId || null;
    setActiveSection(targetId, true);
    revealUpTo?.(targetEl);

    if (hash && window.location.hash !== hash) {
      try {
        history.pushState(null, '', hash);
      } catch {
        // Ignore pushState restrictions
      }
    }

    const startY = window.scrollY;
    const targetY = computeSectionScrollTop(targetEl);
    const distance = Math.abs(targetY - startY);

    const finish = () => {
      if (token !== scrollToken) return;
      lockedSectionId = null;
      if (focusTarget) focusSectionWithoutScroll(targetEl);
      syncScrollState();
    };

    if (reducedMotionMq.matches || distance < 2) {
      window.scrollTo({ top: targetY, left: 0, behavior: 'instant' });
      finish();
      return;
    }

    const duration = Math.round(Math.min(820, Math.max(420, 320 + Math.sqrt(distance) * 7)));
    const startTime = performance.now();

    const onInterrupt = () => {
      stopActiveScroll();
      if (token === scrollToken) {
        lockedSectionId = null;
        syncScrollState();
      }
    };

    const onKeyInterrupt = (event) => {
      if (scrollCancelKeys.has(event.key)) onInterrupt();
    };

    window.addEventListener('wheel', onInterrupt, { passive: true });
    window.addEventListener('touchstart', onInterrupt, { passive: true });
    window.addEventListener('keydown', onKeyInterrupt, { passive: true });

    const step = (now) => {
      if (token !== scrollToken) return;
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = cubicBezierEase(t);
      const nextY = startY + (targetY - startY) * eased;
      window.scrollTo({ top: nextY, left: 0, behavior: 'instant' });

      if (t < 1) {
        if (activeScroll) activeScroll.rafId = requestAnimationFrame(step);
      } else {
        stopActiveScroll();
        finish();
      }
    };

    activeScroll = { rafId: 0, onInterrupt, onKeyInterrupt };
    activeScroll.rafId = requestAnimationFrame(step);
  };

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = event.target;
    if (!(target instanceof Element)) return;
    const link = target.closest('a[href^="#"]');
    if (!link || link.classList.contains('skip-link')) return;
    const hash = link.getAttribute('href');
    if (!hash || hash === '#') return;
    const section = document.getElementById(hash.slice(1));
    if (!section) return;

    event.preventDefault();
    smoothScrollToTarget(section, hash, { focusTarget: event.detail === 0 });
  });

  window.addEventListener(
    'scroll',
    () => {
      if (spyRaf) return;
      spyRaf = requestAnimationFrame(() => {
        spyRaf = 0;
        syncScrollState();
      });
    },
    { passive: true }
  );

  const reposition = () => {
    syncScrollState();
    positionIndicator(currentDesktopId ? desktopLinkMap.get(currentDesktopId) : null);
  };

  window.addEventListener('resize', reposition, { passive: true });
  if (navBar && 'ResizeObserver' in window) {
    new ResizeObserver(reposition).observe(navBar);
  }
  document.fonts?.ready?.then(reposition);

  syncScrollState();
  return smoothScrollToTarget;
}

function initMarqueeControl() {
  const strip = document.querySelector('.marquee-strip');
  const btn = document.getElementById('marquee-toggle-btn');
  if (!strip || !btn) return;

  btn.addEventListener('click', () => {
    const paused = strip.getAttribute('data-marquee-paused') === 'true';
    const nextPaused = !paused;
    strip.setAttribute('data-marquee-paused', String(nextPaused));
    btn.setAttribute('aria-pressed', String(nextPaused));
    btn.setAttribute('aria-label', nextPaused ? 'Jalankan teks berjalan' : 'Jeda teks berjalan');
  });
}

function initPrintSupport() {
  const certSnapshot = new Map();

  window.addEventListener('beforeprint', () => {
    certSnapshot.clear();
    document.querySelectorAll('details[name="cv-certs"]').forEach((el) => {
      certSnapshot.set(el, el.open);
      el.removeAttribute('name');
      el.open = true;
    });
  });

  window.addEventListener('afterprint', () => {
    certSnapshot.forEach((wasOpen, el) => {
      el.open = wasOpen;
      el.setAttribute('name', 'cv-certs');
    });
    certSnapshot.clear();
  });

  document.querySelectorAll('[data-print-cv]').forEach((btn) => {
    btn.addEventListener('click', () => window.print());
  });
}

function copyFallback(text) {
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand('copy');
  area.remove();
  return ok;
}

function parseMaxTransitionMs(el) {
  const style = getComputedStyle(el);
  const toMsList = (val) =>
    val.split(',').map((part) => {
      const s = part.trim();
      if (s.endsWith('ms')) return parseFloat(s) || 0;
      if (s.endsWith('s')) return (parseFloat(s) || 0) * 1000;
      return 0;
    });
  const durations = toMsList(style.transitionDuration);
  const delays = toMsList(style.transitionDelay);
  const count = Math.max(durations.length, delays.length);
  let maxMs = 0;
  for (let i = 0; i < count; i++) {
    const d = durations[i % durations.length] || 0;
    const delay = delays[i % delays.length] || 0;
    maxMs = Math.max(maxMs, d + delay);
  }
  return maxMs > 0 ? maxMs : 750;
}

function initScrollReveal() {
  const revealNodes = Array.from(document.querySelectorAll('[data-reveal]'));
  if (revealNodes.length === 0) return () => {};

  const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const markImmediate = (el) => {
    el.dataset.revealed = 'true';
    el.dataset.revealDone = 'true';
  };

  if (reducedMotionMq.matches || !('IntersectionObserver' in window)) {
    revealNodes.forEach(markImmediate);
    return () => {};
  }

  document.documentElement.classList.add('has-reveal');

  const markRevealed = (el) => {
    if (el.dataset.revealed === 'true') return;
    el.dataset.revealed = 'true';
    const totalMs = parseMaxTransitionMs(el);
    let doneTimer = 0;
    const finish = () => {
      clearTimeout(doneTimer);
      el.dataset.revealDone = 'true';
      el.removeEventListener('transitionend', onEnd);
    };
    const onEnd = (event) => {
      if (event.target === el && event.propertyName === 'opacity') finish();
    };
    el.addEventListener('transitionend', onEnd);
    doneTimer = setTimeout(finish, totalMs + 60);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          markRevealed(entry.target);
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
  );

  const initialFold = window.innerHeight * 0.96;
  for (const el of revealNodes) {
    if (el.closest('[hidden]')) continue;
    if (el.getBoundingClientRect().top < initialFold) {
      markRevealed(el);
    } else {
      observer.observe(el);
    }
  }

  reducedMotionMq.addEventListener('change', (e) => {
    if (e.matches) {
      observer.disconnect();
      revealNodes.forEach(markImmediate);
    }
  });

  return (targetEl) => {
    if (!targetEl) return;
    const targetBottom = targetEl.getBoundingClientRect().bottom;
    for (const el of revealNodes) {
      if (el.dataset.revealed === 'true' || el.closest('[hidden]')) continue;
      if (targetEl.contains(el) || el.contains(targetEl) || el.getBoundingClientRect().top <= targetBottom) {
        markRevealed(el);
        observer.unobserve(el);
      }
    }
  };
}

function initPillSliders() {
  const groups = Array.from(document.querySelectorAll('[data-pill-slider]'));
  if (groups.length === 0) return () => {};
  document.documentElement.classList.add('has-pill-slider');

  const syncGroup = (group) => {
    if (!(group instanceof Element)) return;
    const slider = group.querySelector('.pill-slider');
    const activeBtn = group.querySelector('.pill-tab[aria-selected="true"], .pill-tab[aria-pressed="true"]');
    if (!(slider instanceof HTMLElement) || !(activeBtn instanceof HTMLElement)) {
      slider?.removeAttribute('data-visible');
      return;
    }

    const groupRect = group.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    if (groupRect.width === 0 || btnRect.width === 0) return;

    const x = btnRect.left - groupRect.left - group.clientLeft + group.scrollLeft;
    const y = btnRect.top - groupRect.top - group.clientTop + group.scrollTop;
    const w = btnRect.width;
    const h = btnRect.height;
    const wasVisible = slider.getAttribute('data-visible') === 'true';

    if (!wasVisible) {
      slider.removeAttribute('data-ready');
      slider.style.width = `${w}px`;
      slider.style.height = `${h}px`;
      slider.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      slider.getBoundingClientRect();
      slider.setAttribute('data-visible', 'true');
      requestAnimationFrame(() => {
        if (slider.getAttribute('data-visible') === 'true') {
          slider.setAttribute('data-ready', 'true');
        }
      });
    } else {
      slider.style.width = `${w}px`;
      slider.style.height = `${h}px`;
      slider.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }
  };

  const syncAll = () => groups.forEach(syncGroup);
  syncAll();
  window.addEventListener('resize', syncAll, { passive: true });
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver((entries) => entries.forEach((entry) => syncGroup(entry.target)));
    groups.forEach((group) => ro.observe(group));
  }
  document.fonts?.ready?.then(syncAll);

  return syncGroup;
}

function initClipboardCopy() {
  const statusNodes = document.querySelectorAll('[data-copy-status]');
  let hideTimerId;
  let clearTimerId;

  const announce = (msg) => {
    clearTimeout(hideTimerId);
    clearTimeout(clearTimerId);
    statusNodes.forEach((node) => {
      node.textContent = msg;
      requestAnimationFrame(() => {
        node.dataset.visible = 'true';
      });
    });
    hideTimerId = setTimeout(() => {
      statusNodes.forEach((node) => {
        delete node.dataset.visible;
      });
      clearTimerId = setTimeout(() => {
        statusNodes.forEach((node) => {
          node.textContent = '';
        });
      }, 220);
    }, 2800);
  };

  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = CV_DATA.contact.email;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(email);
        } else if (!copyFallback(email)) {
          throw new Error('Copy unsupported');
        }
        announce('Email disalin');
      } catch {
        if (copyFallback(email)) announce('Email disalin');
        else announce(email);
      }
    });
  });
}

function initTabs(syncPillSlider) {
  const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.querySelectorAll('[data-tabs]').forEach((root) => {
    const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
    const panels = tabs.map((tab) =>
      root.querySelector(`[role="tabpanel"][aria-labelledby="${CSS.escape(tab.id)}"]`)
    );
    const pillGroup = root.querySelector('[data-pill-slider]');

    const activate = (nextTab, focus = false) => {
      const alreadyActive = nextTab.getAttribute('aria-selected') === 'true';
      tabs.forEach((tab, idx) => {
        const selected = tab === nextTab;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        const panel = panels[idx];
        if (panel) {
          panel.hidden = !selected;
          if (selected) {
            panel.setAttribute('tabindex', '0');
            panel.querySelectorAll('.skills-card, [data-reveal]').forEach((el) => {
              el.dataset.revealed = 'true';
              el.dataset.revealDone = 'true';
            });
            if (!alreadyActive && !reducedMotionMq.matches) {
              clearTimeout(panel._enterTimer);
              panel.classList.remove('is-panel-entering');
              panel.getBoundingClientRect();
              panel.classList.add('is-panel-entering');
              panel._enterTimer = setTimeout(() => {
                panel.classList.remove('is-panel-entering');
              }, 520);
            }
          } else {
            panel.removeAttribute('tabindex');
            panel.classList.remove('is-panel-entering');
          }
        }
      });

      syncPillSlider?.(pillGroup);
      if (focus) {
        nextTab.focus();
        nextTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activate(tab, false));
      tab.addEventListener('keydown', (e) => {
        let next = -1;
        if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next === -1) return;
        e.preventDefault();
        activate(tabs[next], true);
      });
    });
  });
}

function animateFilteredGrid(items, shouldShowFn) {
  const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  items.forEach((item) => {
    item._filterAnim?.cancel();
    item._filterAnim = null;
  });

  if (reducedMotionMq.matches || typeof Element.prototype.animate !== 'function') {
    items.forEach((item) => {
      const show = shouldShowFn(item);
      item.hidden = !show;
      if (show) {
        item.dataset.revealed = 'true';
        item.dataset.revealDone = 'true';
      }
    });
    return;
  }

  const firstRects = new Map();
  items.forEach((item) => {
    if (!item.hidden) firstRects.set(item, item.getBoundingClientRect());
  });

  const shownItems = [];
  items.forEach((item) => {
    const show = shouldShowFn(item);
    item.hidden = !show;
    if (show) {
      item.dataset.revealed = 'true';
      item.dataset.revealDone = 'true';
      shownItems.push(item);
    }
  });

  let enterIdx = 0;
  shownItems.forEach((item) => {
    const first = firstRects.get(item);
    const last = item.getBoundingClientRect();
    if (first) {
      const dx = first.left - last.left;
      const dy = first.top - last.top;
      if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
        const anim = item.animate(
          [
            { transform: `translate3d(${dx}px, ${dy}px, 0)` },
            { transform: 'translate3d(0, 0, 0)' },
          ],
          { duration: 360, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        );
        item._filterAnim = anim;
        anim.addEventListener('finish', () => {
          if (item._filterAnim === anim) item._filterAnim = null;
        });
      }
    } else {
      const anim = item.animate(
        [
          { opacity: 0, transform: 'translate3d(0, 12px, 0) scale(0.98)' },
          { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
        ],
        {
          duration: 340,
          delay: Math.min(enterIdx * 40, 200),
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'backwards',
        }
      );
      enterIdx += 1;
      item._filterAnim = anim;
      anim.addEventListener('finish', () => {
        if (item._filterAnim === anim) item._filterAnim = null;
      });
    }
  });
}

function initFilters(syncPillSlider) {
  const expBtns = document.querySelectorAll('[data-exp-filter]');
  const expRows = Array.from(document.querySelectorAll('#experience-list > [data-exp-category]'));
  expBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.getAttribute('aria-pressed') === 'true') return;
      const filter = btn.dataset.expFilter || 'Semua';
      expBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      syncPillSlider?.(btn.closest('[data-pill-slider]'));
      animateFilteredGrid(expRows, (row) => filter === 'Semua' || row.dataset.expCategory === filter);
    });
  });

  const projBtns = document.querySelectorAll('[data-project-filter]');
  const projTiles = Array.from(document.querySelectorAll('#projects-grid > [data-project-category]'));
  projBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.getAttribute('aria-pressed') === 'true') return;
      const filter = btn.dataset.projectFilter || 'Semua';
      projBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      syncPillSlider?.(btn.closest('[data-pill-slider]'));
      animateFilteredGrid(projTiles, (tile) => filter === 'Semua' || tile.dataset.projectCategory === filter);
    });
  });
}

function initDetailsFallback() {
  if (!Object.hasOwn(HTMLDetailsElement.prototype, 'name')) {
    document.addEventListener(
      'toggle',
      (event) => {
        const details = event.target;
        if (!(details instanceof HTMLDetailsElement) || !details.open || !details.hasAttribute('name')) return;
        const group = CSS.escape(details.getAttribute('name'));
        for (const other of document.querySelectorAll(`details[name="${group}"]`)) {
          if (other !== details) other.open = false;
        }
      },
      { capture: true }
    );
  }
}

function buildDossierRow(label, text) {
  const row = document.createElement('div');
  row.className = 'modal-dossier-row';
  const dt = document.createElement('dt');
  dt.textContent = label;
  const dd = document.createElement('dd');
  dd.textContent = text;
  row.append(dt, dd);
  return row;
}

function initDetailModal(smoothScrollToTarget) {
  const dialog = document.getElementById('detail-modal');
  const titleEl = document.getElementById('modal-title');
  const metaEl = document.getElementById('modal-meta');
  const visualEl = document.getElementById('modal-visual');
  const imgEl = document.getElementById('modal-img');
  const bodyEl = document.getElementById('modal-body');
  const actionsEl = document.getElementById('modal-actions');
  const closeBtn = document.getElementById('modal-close-btn');
  if (!dialog || !titleEl || !metaEl || !visualEl || !imgEl || !bodyEl || !actionsEl) return;

  wireDialogFallbacks(dialog);
  closeBtn?.addEventListener('click', () => closeTopLayer(dialog));

  const openModalWith = (config) => {
    metaEl.textContent = config.meta;
    titleEl.textContent = config.title;
    bodyEl.replaceChildren();
    actionsEl.replaceChildren();

    visualEl.classList.toggle('modal-visual--cert', Boolean(config.isCert));
    if (config.image) {
      imgEl.src = config.image;
      imgEl.alt = config.imageAlt || config.title;
      visualEl.hidden = false;
    } else {
      visualEl.hidden = true;
    }

    const intro = document.createElement('p');
    intro.textContent = config.summary;
    bodyEl.appendChild(intro);

    if (config.rows?.length) {
      const dl = document.createElement('dl');
      dl.className = 'modal-dossier';
      config.rows.forEach(([label, text]) => dl.appendChild(buildDossierRow(label, text)));
      bodyEl.appendChild(dl);
    }

    if (config.tags?.length) {
      const tagsWrap = document.createElement('div');
      tagsWrap.className = 'modal-tags';
      config.tags.forEach((tag) => {
        const span = document.createElement('span');
        span.className = 'modal-tag';
        span.textContent = tag;
        tagsWrap.appendChild(span);
      });
      bodyEl.appendChild(tagsWrap);
    }

    let cta;
    if (config.pdfUrl) {
      cta = document.createElement('a');
      cta.href = config.pdfUrl;
      cta.target = '_blank';
      cta.rel = 'noopener noreferrer';
      cta.className = 'btn btn-primary';
      cta.setAttribute('autofocus', '');
      cta.textContent = config.ctaLabel;
    } else {
      cta = document.createElement('a');
      cta.href = '#contact';
      cta.className = 'btn btn-primary';
      cta.setAttribute('autofocus', '');
      cta.textContent = config.ctaLabel;
      cta.addEventListener('click', async (event) => {
        event.preventDefault();
        const isKeyboard = event.detail === 0;
        await closeTopLayer(dialog);
        const contactEl = document.getElementById('contact');
        if (contactEl) {
          smoothScrollToTarget?.(contactEl, '#contact', { focusTarget: isKeyboard });
        }
      });
    }

    const closeAction = document.createElement('button');
    closeAction.type = 'button';
    closeAction.className = 'btn btn-secondary btn-secondary-bordered';
    closeAction.textContent = 'Tutup';
    closeAction.addEventListener('click', () => closeTopLayer(dialog));

    actionsEl.append(cta, closeAction);
    dialog.showModal();
    dialog.scrollTop = 0;
  };

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const project = CV_DATA.projects.find((item) => item.id === btn.dataset.openProject);
      if (!project) return;
      openModalWith({
        meta: `${project.category} / ${project.year} / ${project.role}`,
        title: project.title,
        image: project.image,
        imageAlt: project.imageAlt,
        summary: project.summary,
        rows: [
          ['Konteks', project.problem],
          ['Pendekatan', project.solution],
          ['Hasil', project.impact],
        ],
        tags: project.stack,
        ctaLabel: 'Diskusikan proyek',
      });
    });
  });

  document.querySelectorAll('[data-open-cert]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cert = CV_DATA.certificates.find((item) => item.id === btn.dataset.openCert);
      if (!cert) return;
      openModalWith({
        meta: `${cert.category} / ${cert.date || cert.year}`,
        title: cert.title,
        image: cert.image,
        imageAlt: cert.imageAlt,
        isCert: true,
        pdfUrl: cert.pdf,
        summary: cert.summary,
        rows: [
          ['Penerbit', cert.issuer],
          ['Tanggal selesai', cert.date || cert.year],
          ['Instruktur', cert.instructor || '-'],
          ['Kredensial', cert.credentialId],
        ],
        tags: cert.skills,
        ctaLabel: 'Buka sertifikat PDF',
      });
    });
  });
}

// Formulir hire / kerja sama: dikirim ke email Nadhif lewat FormSubmit, cadangan mailto jika gagal.
function initContactForm() {
  const dialog = document.getElementById('contact-modal');
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('contact-form-status');
  if (!dialog || !form || !statusEl) return;
  const recipient = CV_DATA.contact.email;

  document.querySelectorAll('[data-open-contact-form]').forEach((btn) => {
    btn.addEventListener('click', () => {
      statusEl.textContent = '';
      form.hidden = false;
      dialog.showModal();
    });
  });
  dialog.querySelectorAll('[data-close-contact]').forEach((btn) => {
    btn.addEventListener('click', () => dialog.close());
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form));
    const subject = `[Portofolio Network] ${data.keperluan} - ${data.name}`;
    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.disabled = true;
    statusEl.textContent = 'Mengirim pesan...';

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 9000);
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          instansi: data.instansi || '-',
          keperluan: data.keperluan,
          sisi_portofolio: 'Network',
          message: data.message,
          _subject: subject,
          _replyto: data.email,
          _template: 'table',
          _captcha: 'false',
        }),
        signal: controller.signal,
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !(result?.success === true || result?.success === 'true')) throw new Error('gagal');
      form.reset();
      statusEl.textContent = `Terima kasih, pesan sudah terkirim ke ${recipient}.`;
    } catch {
      const body = `${data.message}\n\n${data.name} (${data.email})${data.instansi ? ` - ${data.instansi}` : ''}`;
      const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      statusEl.innerHTML = '';
      const link = document.createElement('a');
      link.href = mailto;
      link.textContent = 'buka aplikasi email';
      statusEl.append('Koneksi gagal, ketikan tetap tersimpan. Coba lagi atau ', link, '.');
    } finally {
      window.clearTimeout(timeoutId);
      submitBtn.disabled = false;
    }
  });
}

function initThemeToggle() {
  const STORAGE_KEY = 'cv-theme'; // sama dengan halaman Creative agar tema konsisten
  const toggleBtn = document.getElementById('theme-toggle-btn');
  const root = document.documentElement;
  const colorSchemeMq = window.matchMedia('(prefers-color-scheme: dark)');
  const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  let transitionTimerId;

  const getSavedTheme = () => {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === 'dark' || value === 'light' ? value : null;
    } catch {
      return null;
    }
  };

  const saveTheme = (theme) => {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures in private or restricted contexts
    }
  };

  const applyTheme = (theme, { animate = false } = {}) => {
    const resolved = theme === 'dark' ? 'dark' : 'light';
    if (animate && !reducedMotionMq.matches) {
      root.classList.add('theme-transitioning');
      clearTimeout(transitionTimerId);
      transitionTimerId = setTimeout(() => {
        root.classList.remove('theme-transitioning');
      }, 300);
    }
    root.setAttribute('data-theme', resolved);
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', String(resolved === 'dark'));
      toggleBtn.setAttribute(
        'aria-label',
        resolved === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'
      );
    }
  };

  const attrTheme = root.getAttribute('data-theme');
  const initialTheme =
    attrTheme === 'dark' || attrTheme === 'light'
      ? attrTheme
      : getSavedTheme() || (colorSchemeMq.matches ? 'dark' : 'light');

  applyTheme(initialTheme, { animate: false });

  toggleBtn?.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    saveTheme(next);
    applyTheme(next, { animate: true });
  });

  colorSchemeMq.addEventListener('change', (event) => {
    if (!getSavedTheme()) {
      applyTheme(event.matches ? 'dark' : 'light', { animate: true });
    }
  });
}

function initSideSwitcher() {
  const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('.side-switch a[aria-current="page"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
    });
  });

  document.querySelectorAll('a[href*="side=creative"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return;
      }
      try {
        sessionStorage.setItem('side-flip-intent', JSON.stringify({ to: 'creative', ts: Date.now() }));
      } catch {
        // Abaikan pembatasan storage
      }
      if ('onpagereveal' in window || reducedMotionMq.matches) return;

      event.preventDefault();
      const targetHref = link.getAttribute('href') || './index.html?side=creative';
      document.documentElement.classList.add('is-fallback-flip-out');
      window.setTimeout(() => {
        window.location.assign(targetHref);
      }, 360);
    });
  });
}

function init() {
  initThemeToggle();
  initSideSwitcher();
  const closeMobileNav = initMobileNav();
  const revealUpTo = initScrollReveal();
  const smoothScrollToTarget = initNavExperience(closeMobileNav, revealUpTo);
  const syncPillSlider = initPillSliders();
  initMarqueeControl();
  initPrintSupport();
  initClipboardCopy();
  initTabs(syncPillSlider);
  initFilters(syncPillSlider);
  initDetailsFallback();
  initDetailModal(smoothScrollToTarget);
  initContactForm();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
