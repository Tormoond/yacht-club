import { gsap, onMotionReady } from './gsap';

const panelRef = document.querySelector('.js-activities');
const activityRefs = document.querySelectorAll('.js-activity');
const photoRef = document.querySelector('.js-image-reveal');

// The panel rises, then each line draws in, followed by its number and text
const animatePanel = () => {
  const timeline = gsap.timeline({
    scrollTrigger: { trigger: panelRef, start: 'top 78%', once: true },
  });

  timeline.fromTo(
    panelRef,
    { y: 48, autoAlpha: 0 },
    { y: 0, autoAlpha: 1, duration: 1.1, ease: 'power4.out' },
    0
  );

  activityRefs.forEach((activityRef, i) => {
    const start = 0.25 + i * 0.12;
    timeline
      .fromTo(
        activityRef.querySelector('.js-activity-number'),
        { yPercent: 60, autoAlpha: 0 },
        { yPercent: 0, autoAlpha: 1 },
        start
      )
      .fromTo(
        activityRef.querySelector('.js-activity-line'),
        { scaleX: 0 },
        { scaleX: 1, duration: 1.1, ease: 'expo.out' },
        start + 0.05
      )
      .fromTo(
        activityRef.querySelectorAll('.js-activity-text'),
        { y: 12, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.8 },
        start + 0.2
      );
  });
};

const animatePhoto = () => {
  gsap
    .timeline({
      scrollTrigger: { trigger: photoRef, start: 'top 82%', once: true },
    })
    .fromTo(
      photoRef,
      { clipPath: 'inset(100% 0% 0% 0% round 30px)' },
      {
        clipPath: 'inset(0% 0% 0% 0% round 30px)',
        duration: 1.3,
        ease: 'power4.inOut',
      }
    )
    .fromTo(
      photoRef.querySelector('img'),
      { scale: 1.2 },
      { scale: 1, duration: 1.8, ease: 'expo.out' },
      0.1
    );
};

onMotionReady(() => {
  if (panelRef) animatePanel();
  if (photoRef) animatePhoto();
});
