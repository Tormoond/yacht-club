import { gsap, onMotionReady } from './gsap';
import { splitWords } from './split-words';

const splitTextRefs = document.querySelectorAll('.js-split-text');
const revealRefs = document.querySelectorAll('.js-reveal');
const revealGroupRefs = document.querySelectorAll('.js-reveal-group');

const animateFadeUp = (targets, trigger) =>
  gsap.fromTo(
    targets,
    { y: 40, autoAlpha: 0 },
    {
      y: 0,
      autoAlpha: 1,
      duration: 1,
      ease: 'power4.out',
      stagger: 0.09,
      // Transforms would break position: sticky and fixed children
      clearProps: 'transform',
      scrollTrigger: { trigger, start: 'top 85%', once: true },
    }
  );

onMotionReady(() => {
  splitTextRefs.forEach(textRef => {
    const wordRefs = splitWords(textRef);
    gsap.set(textRef, { autoAlpha: 1 });
    gsap.fromTo(
      wordRefs,
      { yPercent: 110 },
      {
        yPercent: 0,
        duration: 1,
        ease: 'power4.out',
        stagger: 0.04,
        scrollTrigger: { trigger: textRef, start: 'top 85%', once: true },
      }
    );
  });

  revealRefs.forEach(ref => animateFadeUp(ref, ref));
  revealGroupRefs.forEach(ref => animateFadeUp([...ref.children], ref));
});
