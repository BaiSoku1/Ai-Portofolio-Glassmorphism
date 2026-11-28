export const prefersReducedMotion = (): boolean =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isTouchDevice = (): boolean =>
  window.matchMedia('(hover: none)').matches || navigator.maxTouchPoints > 0;
