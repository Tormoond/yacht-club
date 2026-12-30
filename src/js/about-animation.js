import { gsap, onMotionReady } from './gsap';
import { tabletQuery } from './media-queries';

const photoRef = document.querySelector('.js-about-photo');
const imageRef = document.querySelector('.js-about-image');

if (photoRef && imageRef) {
  onMotionReady(() => {
    // The wide photo opens up as it enters the screen
    gsap.matchMedia().add(tabletQuery.media, () => {
      gsap.fromTo(
        photoRef,
        { clipPath: 'inset(0% 7% 0% 7% round 30px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 30px)',
          ease: 'none',
          scrollTrigger: {
            trigger: photoRef,
            start: 'top 95%',
            end: 'top 30%',
            scrub: 1,
          },
        }
      );
    });

    gsap.fromTo(
      imageRef,
      { yPercent: -6 },
      {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: photoRef,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  });
}
