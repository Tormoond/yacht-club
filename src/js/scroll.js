import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap';
import { isReducedMotion, tabletQuery } from './media-queries';

const lenis = isReducedMotion
  ? null
  : new Lenis({ lerp: 0.085, wheelMultiplier: 0.95 });

if (lenis) {
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(time => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

export const lockScroll = () => lenis?.stop();
export const unlockScroll = () => lenis?.start();

export const onScrollToElement = elementId => {
  const element = document.getElementById(elementId);
  if (!element) return;

  // The first section starts at the very top, others below the fixed header
  const isTop = elementId === 'hero';
  const headerHeight = tabletQuery.matches ? 92 : 76;

  if (lenis) {
    lenis.scrollTo(isTop ? 0 : element, {
      offset: isTop ? 0 : -headerHeight,
      duration: 1.4,
      easing: t => 1 - Math.pow(1 - t, 4),
    });
    return;
  }

  const offsetTop = element.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: isTop ? 0 : offsetTop - headerHeight });
};

export const onScrollToRentForm = () => {
  const contentRef = document.querySelector('.js-rent-content');
  const titleRef = document.querySelector('.js-rent-title');
  if (!contentRef || !titleRef) return;

  contentRef.classList.remove('is-sent');
  onScrollToElement(contentRef.id);
  // Keyboard and screen reader users continue from the form
  titleRef.tabIndex = -1;
  titleRef.focus({ preventScroll: true });
};
