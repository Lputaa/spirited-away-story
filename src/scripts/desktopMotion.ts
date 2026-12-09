import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export interface DesktopMotionHandle {
  stopLenis: () => void;
  startLenis: () => void;
  scrollToTarget: (el: HTMLElement) => void;
  destroy: () => void;
}

export function mountDesktopMotion(
  signal: AbortSignal,
  reducedMotion: boolean
): DesktopMotionHandle {
  const lenis = reducedMotion
    ? null
    : new Lenis({
        duration: 1.05,
        smoothWheel: true,
      });

  if (lenis) {
    lenis.on('scroll', ScrollTrigger.update);
  }

  const onTick = (time: number) => {
    lenis?.raf(time * 1000);
  };

  if (lenis) {
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);
  }

  const onRefresh = () => {
    window.dispatchEvent(new CustomEvent('ghibli:layout-refresh'));
  };
  ScrollTrigger.addEventListener('refresh', onRefresh);

  const ctx = gsap.context(() => {
    // Desktop cursor-driven 3-panel Hero slider
    const stage = document.querySelector<HTMLElement>('[data-mv-stage]');
    if (stage && !reducedMotion) {
      const sceneCount = Number(stage.dataset.mvSceneCount ?? '0');
      const tracks = Array.from(stage.querySelectorAll<HTMLElement>('[data-mv-track]'));
      if (sceneCount > 1 && tracks.length > 0) {
        const maxShiftPercent = ((sceneCount - 1) / sceneCount) * 100;
        tracks.forEach((t) => {
          t.style.transform = '';
        });

        const quickSlides = tracks.map((track, idx) =>
          gsap.quickTo(track, 'xPercent', {
            duration: 0.45 + idx * 0.14,
            ease: 'power3.out',
          })
        );

        stage.addEventListener(
          'pointermove',
          (e) => {
            if (e.pointerType === 'touch') return;
            window.dispatchEvent(new CustomEvent('ghibli:hydrate-hero'));
            const rect = stage.getBoundingClientRect();
            if (!rect.width) return;
            const progress = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
            const targetXPercent = -progress * maxShiftPercent;
            quickSlides.forEach((slideTo) => slideTo(targetXPercent));
          },
          { signal }
        );
      }
    }

    if (lenis) {
      document
        .querySelectorAll<HTMLAnchorElement>('a[href*="#"]:not([data-nav-dialog-link])')
        .forEach((anchor) => {
          anchor.addEventListener(
            'click',
            (e) => {
              const targetUrl = new URL(anchor.href, location.href);
              if (
                targetUrl.origin === location.origin &&
                targetUrl.pathname === location.pathname &&
                targetUrl.hash
              ) {
                const target = document.querySelector<HTMLElement>(targetUrl.hash);
                if (target) {
                  e.preventDefault();
                  lenis.scrollTo(target, { offset: 0 });
                }
              }
            },
            { signal }
          );
        });
    }

    if (!reducedMotion) {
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
        const scStage = document.querySelector<HTMLElement>('[data-chapters-stage]');
        const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter-card]'));

        if (!scStage || cards.length < 2) return;

        const holdDuration = 0.6;
        const slideDuration = 1;
        const totalUnits = cards.length * holdDuration + (cards.length - 1) * slideDuration;

        cards.forEach((card, index) => {
          gsap.set(card, { yPercent: index === 0 ? 0 : 100 });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: scStage,
            start: 'top top',
            pin: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
            end: () => `+=${Math.round(totalUnits * scStage.clientHeight * 0.72)}`,
          },
        });

        tl.to({}, { duration: holdDuration });

        for (let i = 1; i < cards.length; i++) {
          const slideStart = tl.duration();
          tl.to(cards[i], { yPercent: 0, ease: 'none', duration: slideDuration }, slideStart);
          const prevDim = cards[i - 1].querySelector<HTMLElement>('[data-chapter-dim]');
          if (prevDim) {
            tl.to(prevDim, { opacity: 0.45, ease: 'none', duration: slideDuration }, slideStart);
          }
          tl.to({}, { duration: holdDuration });
        }
      });

      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 22,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 16 },
          {
            y: -16,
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
  });

  ScrollTrigger.refresh();
  onRefresh();

  return {
    stopLenis: () => lenis?.stop(),
    startLenis: () => lenis?.start(),
    scrollToTarget: (el: HTMLElement) => {
      if (lenis) {
        lenis.start();
        lenis.scrollTo(el, { offset: 0 });
      } else {
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    destroy() {
      ScrollTrigger.removeEventListener('refresh', onRefresh);
      if (lenis) {
        gsap.ticker.remove(onTick);
      }
      ctx.revert();
      lenis?.destroy();
    },
  };
}
