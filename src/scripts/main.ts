import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { initBrushWebGL } from './brushWebGL';

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __openingFallbackTimer?: number;
  }
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function setupDialogs(lenis: Lenis | null) {
  const navDialog = document.getElementById('nav-dialog') as HTMLDialogElement | null;
  const lightbox = document.getElementById('scene-lightbox') as HTMLDialogElement | null;

  // Fallback for browsers without native <dialog closedby="any"> (e.g. Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    for (const dialog of document.querySelectorAll<HTMLDialogElement>('dialog[closedby="any"]')) {
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = outside(e);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e)) dialog.close();
      });
    }
  }

  const syncLenisOnOpen = () => lenis?.stop();
  const syncLenisOnClose = (dialog: HTMLDialogElement) => {
    dialog.returnValue = '';
    lenis?.start();
  };

  if (navDialog) {
    document.querySelectorAll('[data-open-nav-dialog]').forEach((btn) => {
      btn.addEventListener('click', () => {
        syncLenisOnOpen();
        navDialog.showModal();
      });
    });

    navDialog.querySelectorAll<HTMLAnchorElement>('[data-nav-dialog-link]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        navDialog.close();
        if (href && href.startsWith('#')) {
          const target = document.querySelector<HTMLElement>(href);
          if (target) {
            e.preventDefault();
            if (lenis) {
              lenis.start();
              lenis.scrollTo(target, { offset: 0 });
            } else {
              target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
            }
          }
        }
      });
    });

    navDialog.addEventListener('close', () => syncLenisOnClose(navDialog));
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
      trigger.addEventListener('click', () => {
        populateLightbox(trigger);
        syncLenisOnOpen();
        lightbox.showModal();
      });
    });

    prevBtn?.addEventListener('click', () => stepGallery(-1));
    nextBtn?.addEventListener('click', () => stepGallery(1));

    lightbox.addEventListener('keydown', (e) => {
      if (!lightbox.open || activeGalleryIdx < 0) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepGallery(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepGallery(1);
      }
    });

    lightbox.addEventListener('close', () => {
      if (imgEl) {
        imgEl.removeAttribute('src');
        imgEl.hidden = true;
      }
      syncLenisOnClose(lightbox);
    });
  }
}

function setupOpeningAndHero() {
  if (window.__openingFallbackTimer !== undefined) {
    window.clearTimeout(window.__openingFallbackTimer);
  }

  const loader = document.querySelector<HTMLElement>('[data-opening-loader]');
  const loaderBar = document.querySelector<HTMLElement>('[data-loader-bar]');
  const openingSection = document.querySelector<HTMLElement>('[data-opening]');
  const heroCards = document.querySelectorAll<HTMLElement>('[data-mv-card]');
  const heroCopy = document.querySelector<HTMLElement>('[data-mv-copy]');

  const dismissLoader = () => {
    if (loader) {
      loader.hidden = true;
      loader.setAttribute('aria-hidden', 'true');
    }
    openingSection?.setAttribute('aria-busy', 'false');
  };

  if (reducedMotion) {
    dismissLoader();
  } else {
    const tl = gsap.timeline({
      onComplete: dismissLoader,
    });

    if (loaderBar) {
      tl.to(loaderBar, { scaleX: 1, duration: 0.45, ease: 'power2.out' });
    }
    if (loader) {
      tl.to(loader, { yPercent: -100, duration: 0.65, ease: 'power3.inOut' });
    }
    if (heroCards.length > 0) {
      tl.fromTo(
        heroCards,
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.75, stagger: 0.1, ease: 'power3.out', clearProps: 'transform' },
        '-=0.35'
      );
    }
    if (heroCopy) {
      tl.fromTo(
        heroCopy,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out', clearProps: 'transform' },
        '-=0.45'
      );
    }
  }

  // Cursor-driven horizontal image slide across the 3 fixed polygonal hero panels
  setupHeroCursorSlider();
}

function setupHeroCursorSlider() {
  const stage = document.querySelector<HTMLElement>('[data-mv-stage]');
  if (!stage) return;

  const sceneCount = Number(stage.dataset.mvSceneCount ?? '0');
  if (sceneCount < 2) return;

  const tracks = Array.from(stage.querySelectorAll<HTMLElement>('[data-mv-track]'));
  const maxShiftPercent = ((sceneCount - 1) / sceneCount) * 100;
  let activeIdx = 0;

  const quickSlides = reducedMotion
    ? []
    : tracks.map((track, idx) =>
        gsap.quickTo(track, 'xPercent', {
          duration: 0.45 + idx * 0.14,
          ease: 'power3.out',
        })
      );

  function applyProgress(rawProgress: number, immediate = false) {
    const progress = Math.min(1, Math.max(0, rawProgress));
    const targetXPercent = -progress * maxShiftPercent;

    if (reducedMotion || immediate) {
      tracks.forEach((track) => gsap.set(track, { xPercent: targetXPercent }));
    } else {
      quickSlides.forEach((slideTo) => slideTo(targetXPercent));
    }

    activeIdx = Math.min(sceneCount - 1, Math.round(progress * (sceneCount - 1)));
  }

  stage.addEventListener('pointermove', (e) => {
    if (reducedMotion || e.pointerType === 'touch') return;
    const rect = stage.getBoundingClientRect();
    if (!rect.width) return;
    const progress = (e.clientX - rect.left) / rect.width;
    applyProgress(progress);
  });

  // Touch horizontal swipe fallback for mobile
  let touchStartX = 0;
  let touchStartY = 0;
  let trackingTouch = false;

  stage.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'touch') return;
    touchStartX = e.clientX;
    touchStartY = e.clientY;
    trackingTouch = true;
  });

  stage.addEventListener('pointerup', (e) => {
    if (!trackingTouch || e.pointerType !== 'touch') return;
    trackingTouch = false;
    const dx = e.clientX - touchStartX;
    const dy = e.clientY - touchStartY;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
      const next = dx < 0 ? Math.min(sceneCount - 1, activeIdx + 1) : Math.max(0, activeIdx - 1);
      applyProgress(next / (sceneCount - 1));
    }
  });
}

function setupBrushSection() {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-brush-canvas]');
  const toggleBtn = document.querySelector<HTMLButtonElement>('[data-brush-reveal-toggle]');
  if (!canvas) return;

  const controller = initBrushWebGL(canvas, reducedMotion);
  if (!toggleBtn) return;

  if (!controller) {
    toggleBtn.hidden = true;
    return;
  }

  const openLabel = toggleBtn.dataset.labelOpen ?? 'Lihat Gambar Penuh';
  const closeLabel = toggleBtn.dataset.labelClose ?? 'Tutup Lagi';

  toggleBtn.addEventListener('click', () => {
    const nextState = !controller.isRevealed();
    controller.setForceReveal(nextState);
    toggleBtn.textContent = nextState ? closeLabel : openLabel;
  });
}

function setupScrollAnimations() {
  if (reducedMotion) return;

  // Torn paper seam subtle parallax between Hero & Concept
  const tearEl = document.querySelector<HTMLElement>('[data-mv-tear-lower]');
  if (tearEl) {
    gsap.to(tearEl, {
      yPercent: -35,
      ease: 'none',
      scrollTrigger: {
        trigger: '#concept',
        start: 'top bottom',
        end: 'top center',
        scrub: true,
      },
    });
  }

  // Pinned stacked-cover 5-act journey on desktop with reading dwell pause per card
  const mm = gsap.matchMedia();
  mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
    const stage = document.querySelector<HTMLElement>('[data-chapters-stage]');
    const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter-card]'));

    if (!stage || cards.length < 2) return;

    const holdDuration = 0.6;
    const slideDuration = 1;
    const totalUnits = cards.length * holdDuration + (cards.length - 1) * slideDuration;

    cards.forEach((card, index) => {
      gsap.set(card, { yPercent: index === 0 ? 0 : 100 });
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: stage,
        pin: true,
        scrub: 0.75,
        invalidateOnRefresh: true,
        end: () => `+=${Math.round(totalUnits * stage.clientHeight * 0.72)}`,
      },
    });

    // Dwell on Part 01 before Part 02 begins rising
    tl.to({}, { duration: holdDuration });

    for (let i = 1; i < cards.length; i++) {
      const slideStart = tl.duration();
      tl.to(cards[i], { yPercent: 0, ease: 'none', duration: slideDuration }, slideStart);
      const prevDim = cards[i - 1].querySelector<HTMLElement>('[data-chapter-dim]');
      if (prevDim) {
        tl.to(prevDim, { opacity: 0.45, ease: 'none', duration: slideDuration }, slideStart);
      }
      // Dwell on the newly revealed chapter before the next transition or unpin
      tl.to({}, { duration: holdDuration });
    }
  });

  // Character & editorial reveal animations
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 24,
      duration: 0.7,
      ease: 'power2.out',
      clearProps: 'opacity,transform',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true,
      },
    });
  });

  // Subtle vertical parallax on character portraits
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    gsap.fromTo(
      el,
      { y: 18 },
      {
        y: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  });
}

function setupQuickNavigation(lenis: Lenis | null) {
  const nav = document.querySelector<HTMLElement>('[data-fixed-navigation]');
  const hero = document.querySelector<HTMLElement>('#top');
  if (!nav || !hero) return;

  const setVisible = (visible: boolean) => {
    if (visible) {
      nav.removeAttribute('inert');
      nav.classList.remove('invisible', 'opacity-0');
      nav.classList.add('opacity-100');
    } else {
      nav.setAttribute('inert', '');
      nav.classList.add('opacity-0', 'invisible');
      nav.classList.remove('opacity-100');
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const heroInView = entries.some((entry) => entry.isIntersecting);
      setVisible(!heroInView);
    },
    { threshold: 0.12 }
  );
  observer.observe(hero);

  // Smooth anchor scrolling for in-page links when Lenis is active
  if (lenis) {
    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]:not([data-nav-dialog-link])').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector<HTMLElement>(href);
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target, { offset: 0 });
        }
      });
    });
  }
}

function setupLazyCarousel() {
  const section = document.querySelector<HTMLElement>('[data-carousel-section]');
  if (!section) return;

  let initialized = false;
  const loadAndInit = async () => {
    if (initialized) return;
    initialized = true;
    const { initSceneCarousel } = await import('./carousel');
    initSceneCarousel(section, reducedMotion);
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
}

function bootstrap() {
  let lenis: Lenis | null = null;
  if (!reducedMotion) {
    lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis?.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  setupOpeningAndHero();
  setupBrushSection();
  setupScrollAnimations();
  setupQuickNavigation(lenis);
  setupDialogs(lenis);
  setupLazyCarousel();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
} else {
  bootstrap();
}
