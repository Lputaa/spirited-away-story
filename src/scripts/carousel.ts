import EmblaCarousel from 'embla-carousel';
import Autoplay from 'embla-carousel-autoplay';

export function initSceneCarousel(section: HTMLElement, reducedMotion: boolean) {
  const viewport = section.querySelector<HTMLElement>('[data-carousel-viewport]');
  const prevBtn = section.querySelector<HTMLButtonElement>('[data-carousel-prev]');
  const nextBtn = section.querySelector<HTMLButtonElement>('[data-carousel-next]');
  const counterEl = section.querySelector<HTMLElement>('[data-carousel-counter]');

  if (!viewport) return;

  const autoplayPlugin = Autoplay({
    delay: 4200,
    stopOnInteraction: false,
    stopOnMouseEnter: true,
    playOnInit: !reducedMotion,
  });

  const embla = EmblaCarousel(
    viewport,
    {
      loop: true,
      align: 'start',
      skipSnaps: false,
    },
    [autoplayPlugin]
  );

  const total = embla.slideNodes().length;

  function syncCounter() {
    if (!counterEl) return;
    const current = String(embla.selectedScrollSnap() + 1).padStart(2, '0');
    const max = String(total).padStart(2, '0');
    counterEl.textContent = `${current} / ${max}`;
  }

  syncCounter();

  embla.on('select', syncCounter);

  prevBtn?.addEventListener('click', () => embla.scrollPrev());
  nextBtn?.addEventListener('click', () => embla.scrollNext());
}
