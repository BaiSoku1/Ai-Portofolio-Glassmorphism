import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../utils/prefers';

gsap.registerPlugin(ScrollTrigger);

export const revealOnScroll = (el: Element, options: { y?: number; delay?: number } = {}) => {
  if (prefersReducedMotion()) {
    gsap.set(el, { opacity: 1, y: 0 });
    return;
  }
  gsap.fromTo(
    el,
    { opacity: 0, y: options.y ?? 32 },
    {
      opacity: 1,
      y: 0,
      duration: 1,
      delay: options.delay ?? 0,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        once: true,
      },
    }
  );
};

export const staggerReveal = (items: Element[], options: { stagger?: number } = {}) => {
  if (prefersReducedMotion()) {
    gsap.set(items, { opacity: 1, y: 0 });
    return;
  }
  gsap.fromTo(
    items,
    { opacity: 0, y: 36 },
    {
      opacity: 1,
      y: 0,
      duration: 0.9,
      stagger: options.stagger ?? 0.08,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: items[0] as Element,
        start: 'top 85%',
        once: true,
      },
    }
  );
};

export const textReveal = (el: Element) => {
  if (prefersReducedMotion()) {
    gsap.set(el, { clipPath: 'inset(0 0 0% 0)' });
    return;
  }
  gsap.fromTo(
    el,
    { clipPath: 'inset(0 0 100% 0)', y: 20 },
    {
      clipPath: 'inset(0 0 0% 0)',
      y: 0,
      duration: 1.1,
      ease: 'power4.out',
    }
  );
};

export const heroIntro = (root: HTMLElement) => {
  if (prefersReducedMotion()) {
    gsap.set(root.querySelectorAll('[data-hero]'), { opacity: 1, y: 0 });
    return;
  }
  const targets = root.querySelectorAll<HTMLElement>('[data-hero]');
  gsap.set(targets, { opacity: 0, y: 28 });
  gsap.to(targets, {
    opacity: 1,
    y: 0,
    duration: 1,
    stagger: 0.09,
    ease: 'power3.out',
    delay: 0.15,
  });
};

export const parallax = (el: Element, strength = 40) => {
  if (prefersReducedMotion()) return;
  gsap.to(el, {
    y: strength,
    ease: 'none',
    scrollTrigger: {
      trigger: el,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });
};
