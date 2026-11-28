import { attachButtonHover } from '../animations/motion';

export interface ButtonOptions {
  label: string;
  icon?: string;
  variant?: 'primary' | 'default' | 'ghost';
  href?: string;
  onClick?: () => void;
  className?: string;
}

export const createButton = (opts: ButtonOptions): HTMLAnchorElement | HTMLButtonElement => {
  const isLink = Boolean(opts.href);
  const tag = isLink ? 'a' : 'button';
  const el = document.createElement(tag) as HTMLAnchorElement | HTMLButtonElement;
  el.className = `btn ${opts.variant === 'primary' ? 'btn--primary' : ''} ${
    opts.variant === 'ghost' ? 'btn--ghost' : ''
  } ${opts.className ?? ''}`.trim();
  el.innerHTML = `<span>${opts.label}</span>${opts.icon ?? ''}`;

  if (isLink && opts.href) {
    (el as HTMLAnchorElement).href = opts.href;
    if (opts.href.startsWith('http')) {
      (el as HTMLAnchorElement).target = '_blank';
      (el as HTMLAnchorElement).rel = 'noopener noreferrer';
    }
  }
  if (!isLink) (el as HTMLButtonElement).type = 'button';

  el.addEventListener('mousemove', (e: MouseEvent) => {
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });

  attachButtonHover(el);
  if (opts.onClick) el.addEventListener('click', opts.onClick);
  return el;
};
