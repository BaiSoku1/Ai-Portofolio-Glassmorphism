import { animate, hover } from 'motion';
import { prefersReducedMotion } from '../utils/prefers';

export const attachButtonHover = (el: HTMLElement) => {
  if (prefersReducedMotion()) return;
  hover(el, () => {
    animate(el, { scale: 1.02 }, { duration: 0.25, easing: 'ease-out' });
    return () => {
      animate(el, { scale: 1 }, { duration: 0.25, easing: 'ease-out' });
    };
  });
};

export const animateTabSwitch = (el: HTMLElement) => {
  if (prefersReducedMotion()) return;
  animate(el, { scale: [1, 0.94, 1] }, { duration: 0.4, easing: 'ease-out' });
};

export const revealStagger = (els: Element[]) => {
  if (prefersReducedMotion()) return;
  animate(
    els,
    { opacity: [0, 1], transform: ['translateY(16px)', 'translateY(0)'] },
    { duration: 0.6, delay: (i: number) => i * 0.06, easing: 'ease-out' }
  );
};

export const pulseElement = (el: HTMLElement) => {
  if (prefersReducedMotion()) return;
  animate(el, { scale: [1, 1.08, 1] }, { duration: 0.5, easing: 'ease-out' });
};
