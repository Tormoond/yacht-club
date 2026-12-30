// Same breakpoints as in the styles
export const tabletQuery = window.matchMedia('(min-width: 768px)');
export const desktopQuery = window.matchMedia('(min-width: 1280px)');

export const isReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;
