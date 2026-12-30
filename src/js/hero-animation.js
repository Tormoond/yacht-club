import { gsap, onMotionReady } from './gsap';
import { splitWords } from './split-words';

const heroRef = document.querySelector('.js-hero');
const imageRef = document.querySelector('.js-hero-image');
const titleRef = document.querySelector('.js-hero-title');
const contentRef = document.querySelector('.js-hero-content');
const fadeRefs = document.querySelectorAll('.js-hero-fade');
const headerBarRef = document.querySelector('.js-header-bar');

const animateIntro = () => {
  const wordRefs = splitWords(titleRef);
  gsap.set(titleRef, { autoAlpha: 1 });

  gsap
    .timeline({ defaults: { ease: 'expo.out' } })
    .fromTo(
      imageRef,
      { scale: 1.18, filter: 'brightness(0.55)' },
      { scale: 1.04, filter: 'brightness(1)', duration: 2.6 },
      0
    )
    .fromTo(
      headerBarRef,
      { y: -24, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 1.2 },
      0.35
    )
    .fromTo(
      wordRefs,
      { yPercent: 110 },
      { yPercent: 0, duration: 1.2, stagger: 0.055 },
      0.45
    )
    .fromTo(
      fadeRefs,
      { y: 24, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.1 },
      0.7
    );
};

// The photo moves slower than the page, the text lifts away
const animateOnScroll = () => {
  gsap.to(imageRef, {
    yPercent: 14,
    scale: 1.12,
    ease: 'none',
    scrollTrigger: {
      trigger: heroRef,
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
    },
  });
  gsap.to(contentRef, {
    y: -90,
    autoAlpha: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: heroRef,
      start: '35% top',
      end: '90% top',
      scrub: 1,
    },
  });
};

if (heroRef && imageRef && titleRef && contentRef && headerBarRef) {
  onMotionReady(() => {
    animateIntro();
    animateOnScroll();
  });
}
