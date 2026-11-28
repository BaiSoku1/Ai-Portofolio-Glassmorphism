import { isTouchDevice, prefersReducedMotion } from '../utils/prefers';
import { on } from '../utils/dom';

export const mountCursor = (): (() => void) => {
  if (isTouchDevice() || prefersReducedMotion()) return () => {};

  const cursor = document.createElement('div');
  cursor.className = 'cursor';
  document.body.appendChild(cursor);

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let curX = mouseX;
  let curY = mouseY;
  let raf = 0;

  const tick = () => {
    curX += (mouseX - curX) * 0.2;
    curY += (mouseY - curY) * 0.2;
    cursor.style.transform = `translate(${curX}px, ${curY}px) translate(-50%, -50%)`;
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);

  const onMove = (e: MouseEvent) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.classList.add('is-active');
  };

  const onOver = (e: MouseEvent) => {
    const target = e.target as Element | null;
    if (!target) return;
    if (target.closest('a, button, [data-hover]')) {
      cursor.classList.add('is-hover');
    } else {
      cursor.classList.remove('is-hover');
    }
  };

  const offMove = on(window, 'mousemove', onMove);
  const offOver = on(document, 'mouseover', onOver);

  return () => {
    cancelAnimationFrame(raf);
    offMove();
    offOver();
    cursor.remove();
  };
};
