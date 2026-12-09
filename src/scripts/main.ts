import type { DesktopMotionHandle } from './desktopMotion';
import type { BrushController } from './brushWebGL';

interface HeaderStage {
  id: string;
  kanji: string;
  label: string;
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const CURTAIN_EASE = 'cubic-bezier(0.87, 0, 0.13, 1)';

let activeCleanup: (() => void) | null = null;
let transitionsWired = false;
let initialBooted = false;
let hasMountedOnce = false;

function cancelPanelAnimations(panel: HTMLElement) {
  for (const anim of panel.getAnimations()) {
    anim.cancel();
  }
}

function setupDialogs(getDesktop: () => DesktopMotionHandle | null, signal: AbortSignal) {
  const navDialog = document.getElementById('nav-dialog') as HTMLDialogElement | null;
  const lightbox = document.getElementById('scene-lightbox') as HTMLDialogElement | null;

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    for (const dialog of document.querySelectorAll<HTMLDialogElement>('dialog[closedby="any"]')) {
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e); }, { signal });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e)) dialog.close();
      }, { signal });
    }
  }

  const syncLenisOnOpen = () => getDesktop()?.stopLenis();
  const syncLenisOnClose = (dialog: HTMLDialogElement) => {
    dialog.returnValue = '';
    getDesktop()?.startLenis();
  };

  if (navDialog) {
    document.querySelectorAll('[data-open-nav-dialog]').forEach((btn) => {
      btn.addEventListener(
        'click',
        () => {
          syncLenisOnOpen();
          navDialog.showModal();
        },
        { signal }
      );
    });

    navDialog.querySelectorAll<HTMLAnchorElement>('[data-nav-dialog-link]').forEach((link) => {
      link.addEventListener(
        'click',
        (e) => {
          navDialog.close();
          const targetUrl = new URL(link.href, location.href);
          if (targetUrl.origin === location.origin && targetUrl.pathname === location.pathname && targetUrl.hash) {
            const target = document.querySelector<HTMLElement>(targetUrl.hash);
            if (target) {
              e.preventDefault();
              const desktop = getDesktop();
              if (desktop) {
                desktop.scrollToTarget(target);
              } else {
                target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
              }
            }
          }
        },
        { signal }
      );
    });

    navDialog.addEventListener('close', () => syncLenisOnClose(navDialog), { signal });
  }

  if (lightbox) {
    const imgEl = lightbox.querySelector<HTMLImageElement>('[data-lightbox-img]');
    const titleEl = lightbox.querySelector<HTMLElement>('[data-lightbox-title]');
    const tagEl = lightbox.querySelector<HTMLElement>('[data-lightbox-tag]');
    const captionEl = lightbox.querySelector<HTMLElement>('[data-lightbox-caption]');
    const kanjiEl = lightbox.querySelector<HTMLElement>('[data-lightbox-kanji]');
    const galleryControls = lightbox.querySelector<HTMLElement>('[data-lightbox-gallery-controls]');
    const prevBtn = lightbox.querySelector<HTMLButtonElement>('[data-lightbox-prev]');
    const nextBtn = lightbox.querySelector<HTMLButtonElement>('[data-lightbox-next]');

    const galleryTriggers = Array.from(
      document.querySelectorAll<HTMLButtonElement>('[data-open-lightbox][data-gallery-index]')
    );
    let activeGalleryIdx = -1;

    const populateLightbox = (trigger: HTMLElement) => {
      if (imgEl) {
        const nextSrc = trigger.dataset.lightboxSrc ?? '';
        if (nextSrc) {
          imgEl.src = nextSrc;
          imgEl.hidden = false;
        } else {
          imgEl.removeAttribute('src');
          imgEl.hidden = true;
        }
        imgEl.alt = trigger.dataset.lightboxAlt ?? '';
      }
      if (titleEl) titleEl.textContent = trigger.dataset.lightboxTitle ?? '';
      if (tagEl) tagEl.textContent = trigger.dataset.lightboxTag ?? '';
      if (captionEl) captionEl.textContent = trigger.dataset.lightboxCaption ?? '';
      if (kanjiEl) kanjiEl.textContent = trigger.dataset.lightboxKanji ?? '';

      const gIdx = trigger.dataset.galleryIndex;
      if (gIdx !== undefined && galleryTriggers.length > 0) {
        activeGalleryIdx = Number(gIdx);
        if (galleryControls) galleryControls.hidden = false;
      } else {
        activeGalleryIdx = -1;
        if (galleryControls) galleryControls.hidden = true;
      }
    };

    const stepGallery = (delta: number) => {
      if (activeGalleryIdx < 0 || galleryTriggers.length === 0) return;
      const nextIdx = (activeGalleryIdx + delta + galleryTriggers.length) % galleryTriggers.length;
      populateLightbox(galleryTriggers[nextIdx]);
    };

    document.querySelectorAll<HTMLElement>('[data-open-lightbox]').forEach((trigger) => {
      trigger.addEventListener(
        'click',
        () => {
          populateLightbox(trigger);
          syncLenisOnOpen();
          lightbox.showModal();
        },
        { signal }
      );
    });

    prevBtn?.addEventListener('click', () => stepGallery(-1), { signal });
    nextBtn?.addEventListener('click', () => stepGallery(1), { signal });

    lightbox.addEventListener(
      'keydown',
      (e) => {
        if (!lightbox.open || activeGalleryIdx < 0) return;
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stepGallery(-1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          stepGallery(1);
        }
      },
      { signal }
    );

    lightbox.addEventListener(
      'close',
      () => {
        if (imgEl) {
          imgEl.removeAttribute('src');
          imgEl.hidden = true;
        }
        syncLenisOnClose(lightbox);
      },
      { signal }
    );
  }

  const chapterDialog = document.getElementById('chapter-dialog') as HTMLDialogElement | null;
  if (chapterDialog) {
    const imgEl = chapterDialog.querySelector<HTMLImageElement>('[data-chapter-modal-img]');
    const partEl = chapterDialog.querySelector<HTMLElement>('[data-chapter-modal-part]');
    const counterEl = chapterDialog.querySelector<HTMLElement>('[data-chapter-modal-counter]');
    const subtitleEl = chapterDialog.querySelector<HTMLElement>('[data-chapter-modal-subtitle]');
    const titleEl = chapterDialog.querySelector<HTMLElement>('[data-chapter-modal-title]');
    const bodyEl = chapterDialog.querySelector<HTMLElement>('[data-chapter-modal-body]');
    const quoteEl = chapterDialog.querySelector<HTMLElement>('[data-chapter-modal-quote]');
    const kanjiEl = chapterDialog.querySelector<HTMLElement>('[data-chapter-modal-kanji]');
    const prevBtn = chapterDialog.querySelector<HTMLButtonElement>('[data-chapter-modal-prev]');
    const nextBtn = chapterDialog.querySelector<HTMLButtonElement>('[data-chapter-modal-next]');

    const chapterTriggers = Array.from(
      document.querySelectorAll<HTMLButtonElement>('[data-open-chapter-dialog]')
    );
    let activeChapterIdx = -1;

    const populateChapter = (idx: number) => {
      if (chapterTriggers.length === 0) return;
      const wrapped = ((idx % chapterTriggers.length) + chapterTriggers.length) % chapterTriggers.length;
      const trigger = chapterTriggers[wrapped];
      activeChapterIdx = wrapped;

      if (partEl) partEl.textContent = trigger.dataset.chapterPart ?? '';
      if (counterEl) {
        counterEl.textContent = `${String(wrapped + 1).padStart(2, '0')} / ${String(chapterTriggers.length).padStart(2, '0')}`;
      }
      if (subtitleEl) subtitleEl.textContent = trigger.dataset.chapterSubtitle ?? '';
      if (titleEl) titleEl.textContent = trigger.dataset.chapterTitle ?? '';
      if (bodyEl) bodyEl.textContent = trigger.dataset.chapterBody ?? '';
      if (quoteEl) quoteEl.textContent = trigger.dataset.chapterQuote ?? '';
      if (kanjiEl) kanjiEl.textContent = trigger.dataset.chapterKanji ?? '';

      if (imgEl) {
        const nextSrc = trigger.dataset.chapterImg ?? '';
        if (nextSrc) {
          imgEl.src = nextSrc;
          imgEl.hidden = false;
        } else {
          imgEl.removeAttribute('src');
          imgEl.hidden = true;
        }
        imgEl.alt = trigger.dataset.chapterAlt ?? '';
      }
    };

    chapterTriggers.forEach((trigger, idx) => {
      trigger.addEventListener(
        'click',
        () => {
          const parsedIdx = Number(trigger.dataset.chapterIndex ?? idx);
          populateChapter(Number.isNaN(parsedIdx) ? idx : parsedIdx);
          syncLenisOnOpen();
          chapterDialog.showModal();
        },
        { signal }
      );
    });

    prevBtn?.addEventListener('click', () => populateChapter(activeChapterIdx - 1), { signal });
    nextBtn?.addEventListener('click', () => populateChapter(activeChapterIdx + 1), { signal });

    chapterDialog.addEventListener(
      'keydown',
      (e) => {
        if (!chapterDialog.open || activeChapterIdx < 0) return;
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          populateChapter(activeChapterIdx - 1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          populateChapter(activeChapterIdx + 1);
        }
      },
      { signal }
    );

    chapterDialog.addEventListener(
      'close',
      () => {
        if (imgEl) {
          imgEl.removeAttribute('src');
          imgEl.hidden = true;
        }
        activeChapterIdx = -1;
        syncLenisOnClose(chapterDialog);
      },
      { signal }
    );
  }
}

function setupHeroCore(signal: AbortSignal) {
  const stage = document.querySelector<HTMLElement>('[data-mv-stage]');
  if (!stage) return;

  const sceneCount = Number(stage.dataset.mvSceneCount ?? '0');
  if (sceneCount < 2) return;

  let hydrated = false;
  const hydrateDeferredSlides = () => {
    if (hydrated) return;
    hydrated = true;
    stage.querySelectorAll<HTMLElement>('[data-mv-deferred-slide]').forEach((slot) => {
      const src = slot.dataset.deferredSrc;
      if (!src || slot.childElementCount > 0) return;
      const img = document.createElement('img');
      img.src = src;
      img.alt = slot.dataset.deferredAlt ?? '';
      img.width = Number(slot.dataset.deferredW) || 720;
      img.height = Number(slot.dataset.deferredH) || 405;
      img.decoding = 'async';
      img.className = 'size-full object-cover';
      slot.appendChild(img);
    });
  };

  window.addEventListener('ghibli:hydrate-hero', hydrateDeferredSlides, { once: true, signal });

  stage.addEventListener(
    'pointerenter',
    () => {
      if (!reducedMotion) hydrateDeferredSlides();
    },
    { once: true, signal }
  );

  const tracks = Array.from(stage.querySelectorAll<HTMLElement>('[data-mv-track]'));
  const maxShiftPercent = ((sceneCount - 1) / sceneCount) * 100;
  let activeIdx = 0;
  let touchStartX = 0;
  let touchStartY = 0;
  let trackingTouch = false;

  const applyTouchSlide = (nextIdx: number) => {
    activeIdx = Math.min(sceneCount - 1, Math.max(0, nextIdx));
    const targetXPercent = -(activeIdx / (sceneCount - 1)) * maxShiftPercent;
    tracks.forEach((track) => {
      track.style.transform = `translate3d(${targetXPercent}%, 0, 0)`;
    });
  };

  stage.addEventListener(
    'pointerdown',
    (e) => {
      if (e.pointerType !== 'touch') return;
      hydrateDeferredSlides();
      touchStartX = e.clientX;
      touchStartY = e.clientY;
      trackingTouch = true;
    },
    { signal }
  );

  stage.addEventListener(
    'pointerup',
    (e) => {
      if (!trackingTouch || e.pointerType !== 'touch') return;
      trackingTouch = false;
      const dx = e.clientX - touchStartX;
      const dy = e.clientY - touchStartY;
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
        applyTouchSlide(dx < 0 ? activeIdx + 1 : activeIdx - 1);
      }
    },
    { signal }
  );
}

function setupLazyBrush(signal: AbortSignal): () => void {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-brush-canvas]');
  const surface = document.querySelector<HTMLElement>('[data-brush-surface]');
  const toggleBtn = document.querySelector<HTMLButtonElement>('[data-brush-reveal-toggle]');
  if (!canvas) return () => {};

  const useWebGL = !reducedMotion && window.matchMedia('(min-width: 768px) and (pointer: fine)').matches;

  if (!useWebGL) {
    canvas.hidden = true;
    canvas.dataset.renderer = reducedMotion ? 'fallback' : 'css-mobile';
    const veil = document.querySelector<HTMLElement>('[data-brush-mobile-veil]');
    if (reducedMotion || !veil) {
      if (toggleBtn) toggleBtn.hidden = true;
      return () => {};
    }

    const openLabel = toggleBtn?.dataset.labelOpen ?? 'Lihat Gambar Penuh';
    const closeLabel = toggleBtn?.dataset.labelClose ?? 'Tutup Lagi';
    let revealed = false;

    const toggleMobileVeil = () => {
      revealed = !revealed;
      veil.style.opacity = revealed ? '0' : '1';
      if (toggleBtn?.firstElementChild) {
        toggleBtn.firstElementChild.textContent = revealed ? closeLabel : openLabel;
      }
    };

    toggleBtn?.addEventListener('click', toggleMobileVeil, { signal });
    surface?.addEventListener('click', toggleMobileVeil, { signal });
    return () => {};
  }

  let controller: BrushController | null = null;
  let loadPromise: Promise<BrushController | null> | null = null;

  const ensureLoaded = (): Promise<BrushController | null> => {
    if (loadPromise) return loadPromise;
    loadPromise = import('./brushWebGL').then(({ initBrushWebGL }) => {
      if (signal.aborted) return null;
      controller = initBrushWebGL(canvas, reducedMotion);
      if (!controller && toggleBtn) {
        toggleBtn.hidden = true;
      }
      return controller;
    });
    return loadPromise;
  };

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        void ensureLoaded();
      }
    },
    { rootMargin: '240px 0px', threshold: 0.01 }
  );
  observer.observe(canvas);

  surface?.addEventListener('pointerenter', () => void ensureLoaded(), { once: true, signal });

  if (toggleBtn) {
    const openLabel = toggleBtn.dataset.labelOpen ?? 'Lihat Gambar Penuh';
    const closeLabel = toggleBtn.dataset.labelClose ?? 'Tutup Lagi';

    toggleBtn.addEventListener(
      'click',
      async () => {
        const ctrl = await ensureLoaded();
        if (!ctrl || signal.aborted) return;
        const nextState = !ctrl.isRevealed();
        ctrl.setForceReveal(nextState);
        if (toggleBtn.firstElementChild) {
          toggleBtn.firstElementChild.textContent = nextState ? closeLabel : openLabel;
        }
      },
      { signal }
    );
  }

  return () => {
    observer.disconnect();
    controller?.destroy();
    controller = null;
  };
}

function setupLazyCarousel(): () => void {
  const section = document.querySelector<HTMLElement>('[data-carousel-section]');
  if (!section) return () => {};

  let initialized = false;
  let destroyCarousel: (() => void) | null = null;

  const loadAndInit = async () => {
    if (initialized) return;
    initialized = true;
    const { initSceneCarousel } = await import('./carousel');
    destroyCarousel = initSceneCarousel(section);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        void loadAndInit();
      }
    },
    { rootMargin: '400px 0px' }
  );

  observer.observe(section);
  return () => {
    observer.disconnect();
    destroyCarousel?.();
  };
}

function setupHeaderAndLedgerDriver(signal: AbortSignal) {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  const sealKanji = document.querySelector<HTMLElement>('[data-seal-kanji]');
  const sealLabel = document.querySelector<HTMLElement>('[data-seal-label]');

  const isStory = header?.dataset.pageKind === 'story';
  let stages: HeaderStage[] = [];
  if (isStory && header?.dataset.stages) {
    try {
      stages = JSON.parse(header.dataset.stages) as HeaderStage[];
    } catch {
      stages = [];
    }
  }

  let stageOffsets: Array<{ top: number; kanji: string; label: string }> = [];

  const measureStages = () => {
    if (!isStory || stages.length === 0 || window.innerWidth < 640) return;
    stageOffsets = stages
      .map((s) => {
        const el = document.getElementById(s.id);
        if (!el) return null;
        return {
          top: el.getBoundingClientRect().top + window.scrollY,
          kanji: s.kanji,
          label: s.label,
        };
      })
      .filter((x): x is { top: number; kanji: string; label: string } => x !== null);
  };

  let stagesMeasured = false;
  if (isStory && stages.length > 0 && window.innerWidth >= 640) {
    window.setTimeout(() => {
      if (!signal.aborted && !stagesMeasured) {
        measureStages();
        stagesMeasured = true;
      }
    }, 350);
  }
  let prevY = window.scrollY;
  let anchorY = prevY;
  let dir = 0;
  let lastStageKey = '';
  let rafScheduled = false;

  const update = () => {
    rafScheduled = false;
    if (isStory && !stagesMeasured) {
      measureStages();
      stagesMeasured = true;
    }
    const y = window.scrollY;
    if (header) {
      if (y <= 90) {
        header.setAttribute('data-hidden', 'false');
        dir = 0;
        anchorY = y;
      } else if (y > prevY + 0.5) {
        if (dir !== 1) {
          dir = 1;
          anchorY = prevY;
        }
        if (y > 140 && y - anchorY > 24) {
          header.setAttribute('data-hidden', 'true');
        }
      } else if (y < prevY - 0.5) {
        if (dir !== -1) {
          dir = -1;
          anchorY = prevY;
        }
        if (anchorY - y > 120) {
          header.setAttribute('data-hidden', 'false');
        }
      }
    }
    prevY = y;

    if (isStory && sealKanji && sealLabel && stageOffsets.length > 0) {
      const probe = y + window.innerHeight * 0.35;
      let active = stageOffsets[0];
      for (const s of stageOffsets) {
        if (probe >= s.top) active = s;
      }
      const key = `${active.kanji}|${active.label}`;
      if (key !== lastStageKey) {
        lastStageKey = key;
        sealKanji.textContent = active.kanji;
        sealLabel.textContent = active.label;
      }
    }
  };

  const onScroll = () => {
    if (!rafScheduled) {
      rafScheduled = true;
      requestAnimationFrame(update);
    }
  };

  const onRefresh = () => {
    if (stagesMeasured) {
      measureStages();
    }
    onScroll();
  };

  window.addEventListener('scroll', onScroll, { passive: true, signal });
  window.addEventListener('resize', onRefresh, { passive: true, signal });
  window.addEventListener('ghibli:layout-refresh', onRefresh, { signal });
}

function setupReloadCurtain(signal: AbortSignal) {
  document.querySelectorAll<HTMLAnchorElement>('a[data-astro-reload]').forEach((anchor) => {
    anchor.addEventListener(
      'click',
      (e) => {
        if (reducedMotion || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        const cur = document.getElementById('curtain');
        const panel = cur?.querySelector<HTMLElement>('.curtain__panel');
        if (!cur || !panel) return;

        e.preventDefault();
        cur.dataset.active = '1';
        cancelPanelAnimations(panel);
        cur.style.visibility = 'visible';
        const anim = panel.animate(
          [{ transform: 'translate3d(0, 100%, 0)' }, { transform: 'translate3d(0, 0, 0)' }],
          { duration: 360, easing: CURTAIN_EASE, fill: 'forwards' }
        );
        anim.finished
          .catch(() => {})
          .finally(() => {
            window.location.href = anchor.href;
          });
      },
      { signal }
    );
  });
}

function mountPage() {
  activeCleanup?.();
  activeCleanup = null;

  const controller = new AbortController();
  const { signal } = controller;

  let desktopHandle: DesktopMotionHandle | null = null;

  setupDialogs(() => desktopHandle, signal);
  setupHeroCore(signal);
  setupHeaderAndLedgerDriver(signal);
  setupReloadCurtain(signal);

  const destroyBrush = setupLazyBrush(signal);
  const destroyCarousel = setupLazyCarousel();

  // Defer GSAP / ScrollTrigger / Lenis chunk loading until after first paint on desktop only
  if (!reducedMotion && window.matchMedia('(min-width: 768px)').matches) {
    requestAnimationFrame(() => {
      window.setTimeout(() => {
        if (signal.aborted) return;
        import('./desktopMotion').then(({ mountDesktopMotion }) => {
          if (signal.aborted) return;
          desktopHandle = mountDesktopMotion(signal, reducedMotion);
        });
      }, 60);
    });
  }

  activeCleanup = () => {
    controller.abort();
    destroyCarousel();
    destroyBrush();
    desktopHandle?.destroy();
    desktopHandle = null;
  };
}

function wireRouterTransitions() {
  if (transitionsWired) return;
  transitionsWired = true;

  const curtain = document.getElementById('curtain');
  if (curtain) {
    curtain.style.visibility = 'hidden';
  }

  document.addEventListener('astro:before-preparation', (ev) => {
    for (const dialog of document.querySelectorAll<HTMLDialogElement>('dialog[open]')) {
      dialog.close();
    }
    const cur = document.getElementById('curtain');
    const panel = cur?.querySelector<HTMLElement>('.curtain__panel');
    if (reducedMotion || !cur || !panel) return;

    const e = ev as Event & { loader?: () => Promise<void> };
    const origLoader = e.loader;
    if (typeof origLoader === 'function') {
      e.loader = async () => {
        cur.dataset.active = '1';
        cancelPanelAnimations(panel);
        cur.style.visibility = 'visible';
        const enterAnim = panel.animate(
          [{ transform: 'translate3d(0, 100%, 0)' }, { transform: 'translate3d(0, 0, 0)' }],
          { duration: 460, easing: CURTAIN_EASE, fill: 'forwards' }
        );
        await Promise.all([origLoader(), enterAnim.finished.catch(() => {})]);
      };
    }
  });

  document.addEventListener('astro:before-swap', () => {
    activeCleanup?.();
    activeCleanup = null;
  });

  document.addEventListener('astro:after-swap', () => {
    document.documentElement.setAttribute('data-js', '');
    if (!location.hash) {
      window.scrollTo(0, 0);
    }
  });

  document.addEventListener('astro:page-load', () => {
    initialBooted = true;
    const cur = document.getElementById('curtain');
    const panel = cur?.querySelector<HTMLElement>('.curtain__panel');
    const isRouteSwap = cur?.dataset.active === '1';

    if (!hasMountedOnce && !isRouteSwap) {
      hasMountedOnce = true;
      requestAnimationFrame(() => window.setTimeout(mountPage, 0));
    } else {
      hasMountedOnce = true;
      mountPage();
    }

    if (cur) {
      if (reducedMotion) {
        cur.style.visibility = 'hidden';
      } else if (isRouteSwap && panel) {
        delete cur.dataset.active;
        cancelPanelAnimations(panel);
        const exitAnim = panel.animate(
          [{ transform: 'translate3d(0, 0, 0)' }, { transform: 'translate3d(0, -100%, 0)' }],
          { duration: 540, delay: 200, easing: CURTAIN_EASE, fill: 'forwards' }
        );
        exitAnim.finished
          .then(() => {
            cur.style.visibility = 'hidden';
          })
          .catch(() => {});
      }
    }
  });
}

wireRouterTransitions();

window.setTimeout(() => {
  if (!initialBooted && !activeCleanup) {
    initialBooted = true;
    hasMountedOnce = true;
    mountPage();
  }
}, 250);
