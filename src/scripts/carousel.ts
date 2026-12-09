import EmblaCarousel from 'embla-carousel';

export function initSceneCarousel(section: HTMLElement): () => void {
  const viewport = section.querySelector<HTMLElement>('[data-carousel-viewport]');
  const prevBtn = section.querySelector<HTMLButtonElement>('[data-carousel-prev]');
  const nextBtn = section.querySelector<HTMLButtonElement>('[data-carousel-next]');
  const counterEl = section.querySelector<HTMLElement>('[data-carousel-counter]');

  if (!viewport) return () => {};

  const embla = EmblaCarousel(viewport, {
    loop: true,
    align: 'start',
    skipSnaps: false,
  });

  const total = embla.slideNodes().length;

  const syncCounter = () => {
    if (!counterEl) return;
    const current = String(embla.selectedScrollSnap() + 1).padStart(2, '0');
    const max = String(total).padStart(2, '0');
    counterEl.textContent = `${current} / ${max}`;
  };

  syncCounter();
  embla.on('select', syncCounter);

  const onPrev = () => embla.scrollPrev();
  const onNext = () => embla.scrollNext();

  prevBtn?.addEventListener('click', onPrev);
  nextBtn?.addEventListener('click', onNext);

  return () => {
    prevBtn?.removeEventListener('click', onPrev);
    nextBtn?.removeEventListener('click', onNext);
    embla.destroy();
  };
}
