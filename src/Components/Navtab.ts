import { createIcons, Home, User, FolderKanban, Cpu, Mail } from 'lucide';
import type { NavItem } from '../types';
import { on } from '../utils/dom';

const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Home', href: '#hero', icon: Home },
  { id: 'about', label: 'About', href: '#about', icon: User },
  { id: 'projects', label: 'Work', href: '#projects', icon: FolderKanban },
  { id: 'skills', label: 'Skills', href: '#skills', icon: Cpu },
  { id: 'contact', label: 'Contact', href: '#contact', icon: Mail },
];

export const mountNavbar = (root: HTMLElement): (() => void) => {
  const nav = document.createElement('nav');
  nav.className = 'navbar';
  nav.setAttribute('aria-label', 'Primary');

  nav.innerHTML = `
    <a href="#hero" class="navbar__brand">
      <span class="navbar__brand-dot" aria-hidden="true"></span>
      <span>Aria Kaelen</span>
    </a>
    <div class="navbar__links" role="tablist">
      <div class="navbar__indicator" aria-hidden="true"></div>
      ${NAV_ITEMS.map(
        (item) =>
          `<a class="navbar__link" href="${item.href}" data-nav="${item.id}">${item.label}</a>`
      ).join('')}
    </div>
    <a href="#contact" class="btn btn--primary navbar__cta"><span>Let's talk</span></a>
  `;

  root.appendChild(nav);

  const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('.navbar__link'));
  const indicator = nav.querySelector<HTMLElement>('.navbar__indicator')!;

  const moveIndicator = (target: HTMLElement) => {
    const navRect = target.parentElement!.getBoundingClientRect();
    const rect = target.getBoundingClientRect();
    indicator.style.width = `${rect.width}px`;
    indicator.style.transform = `translateX(${rect.left - navRect.left}px)`;
  };

  const setActive = (id: string) => {
    links.forEach((l) => {
      const isActive = l.dataset.nav === id;
      l.classList.toggle('is-active', isActive);
      if (isActive) moveIndicator(l);
    });
  };

  const initial = links[0];
  setActive(initial.dataset.nav!);
  requestAnimationFrame(() => moveIndicator(initial));

  // scroll spy
  const sections = NAV_ITEMS.map((i) => document.getElementById(i.id)).filter(
    (x): x is HTMLElement => Boolean(x)
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
  );
  sections.forEach((s) => observer.observe(s));

  const offResize = on(window, 'resize', () => {
    const active = links.find((l) => l.classList.contains('is-active'));
    if (active) moveIndicator(active);
  });

  return () => {
    observer.disconnect();
    offResize();
    nav.remove();
  };
};

export { NAV_ITEMS };

createIcons({ icons: { Home, User, FolderKanban, Cpu, Mail } });
