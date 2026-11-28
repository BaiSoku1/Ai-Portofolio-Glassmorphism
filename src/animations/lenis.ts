import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../utils/prefers';

gsap.registerPlugin(ScrollTrigger);

export interface SmoothScrollController {
  lenis: Lenis | null;
  destroy: () => void;
}

export const initSmoothScroll = (): SmoothScrollController => {
  if (prefersReducedMotion()) {
    ScrollTrigger.refresh();
    return { lenis: null, destroy: () => ScrollTrigger.getAll().forEach((t) => t.kill()) };
  }

  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => 1 - Math.pow(1 - t, 3),
    smoothWheel: true,
    touchMultiplier: 1.6,
  });

  const onScroll = () => ScrollTrigger.update();
  lenis.on('scroll', onScroll);

  const raf = (time: number) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };
  const rafId = requestAnimationFrame(raf);

  const progress = document.querySelector<HTMLElement>('.scroll-progress');
  if (progress) {
    lenis.on('scroll', () => {
      const p = lenis.progress ?? 0;
      progress.style.transform = `scaleX(${p})`;
    });
  }

  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener('resize', refresh);
  window.addEventListener('load', refresh);

  return {
    lenis,
    destroy: () => {
      cancelAnimationFrame(rafId);
      lenis.off('scroll', onScroll);
      lenis.destroy();
      window.removeEventListener('resize', refresh);
      window.removeEventListener('load', refresh);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    },
  };
};
