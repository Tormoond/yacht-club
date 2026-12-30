import { gsap, onMotionReady } from './gsap';
import { splitWords } from './split-words';

const textRef = document.querySelector('.js-footer-text');

if (textRef) {
  // Words light up one by one while the text scrolls into view
  onMotionReady(() => {
    gsap.fromTo(
      splitWords(textRef),
      { opacity: 0.18 },
      {
        opacity: 1,
        ease: 'none',
        stagger: 0.1,
        scrollTrigger: {
          trigger: textRef,
          start: 'top 92%',
          end: 'bottom 82%',
          scrub: 0.8,
        },
      }
    );
  });
}
