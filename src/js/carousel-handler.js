import EmblaCarousel from 'embla-carousel';
import spriteUrl from '../img/icons.svg';
import { desktopQuery, isReducedMotion } from './media-queries';

const carouselRefs = document.querySelectorAll('.js-carousel');

const createButton = (className, label, content = '') =>
  `<button class="${className}" type="button" aria-label="${label}">${content}</button>`;

const createIcon = name =>
  `<svg aria-hidden="true"><use href="${spriteUrl}#icon-${name}"></use></svg>`;

const createControls = item => {
  const controlsRef = document.createElement('div');
  const arrow = 'icon-button carousel-arrow';
  controlsRef.className = 'carousel-controls';
  controlsRef.innerHTML = `
    <div class="carousel-dots"></div>
    <div class="carousel-arrows">
      ${createButton(arrow, `Previous ${item}`, createIcon('prev'))}
      ${createButton(arrow, `Next ${item}`, createIcon('next'))}
    </div>`;
  return controlsRef;
};

const toggleArrow = (arrowRef, isEnabled) => {
  arrowRef.classList.toggle('is-disabled', !isEnabled);
  arrowRef.setAttribute('aria-disabled', String(!isEnabled));
};

carouselRefs.forEach(carouselRef => {
  const { item } = carouselRef.dataset;
  const controlsRef = createControls(item);
  const dotsRef = controlsRef.querySelector('.carousel-dots');
  const [prevRef, nextRef] = controlsRef.querySelectorAll('.carousel-arrow');
  carouselRef.after(controlsRef);

  // On desktop the cards are a plain grid
  const embla = EmblaCarousel(carouselRef, {
    align: 'start',
    duration: isReducedMotion ? 0 : 24,
    breakpoints: { [desktopQuery.media]: { active: false } },
  });

  const render = () => {
    const isActive = !desktopQuery.matches;
    carouselRef.classList.toggle('is-active', isActive);
    if (!isActive) return;

    const snaps = embla.scrollSnapList();
    const current = embla.selectedScrollSnap();
    if (dotsRef.children.length !== snaps.length) {
      dotsRef.innerHTML = snaps
        .map((_, i) => createButton('carousel-dot', `Go to ${item} ${i + 1}`))
        .join('');
    }
    [...dotsRef.children].forEach((dotRef, i) => {
      dotRef.classList.toggle('is-active', i === current);
      dotRef.setAttribute('aria-current', String(i === current));
    });
    toggleArrow(prevRef, embla.canScrollPrev());
    toggleArrow(nextRef, embla.canScrollNext());
    controlsRef.hidden = snaps.length < 2;
  };

  prevRef.addEventListener('click', () => embla.scrollPrev());
  nextRef.addEventListener('click', () => embla.scrollNext());
  dotsRef.addEventListener('click', event => {
    const index = [...dotsRef.children].indexOf(event.target);
    if (index >= 0) embla.scrollTo(index);
  });

  embla.on('select', render);
  embla.on('reInit', render);
  desktopQuery.addEventListener('change', () => requestAnimationFrame(render));
  render();
});
