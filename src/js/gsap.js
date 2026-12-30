import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isReducedMotion } from './media-queries';

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'power3.out', duration: 0.9 });

// Runs an animation once fonts are ready, so text is measured with the right one.
// With reduced motion nothing runs and the page stays in its finished state.
export const onMotionReady = callback => {
  if (isReducedMotion) return;
  document.fonts.ready.then(() => {
    document.documentElement.classList.add('is-motion-ready');
    callback();
  });
};

export { gsap, ScrollTrigger };
