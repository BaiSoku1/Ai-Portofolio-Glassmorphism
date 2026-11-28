import { createIcons, Home, User, FolderKanban, Cpu, Mail } from 'lucide';
import { NAV_ITEMS } from './Navbar';
import { animateTabSwitch } from '../animations/motion';
import { on } from '../utils/dom';

export const mountBottomTabs = (root: HTMLElement): (() => void) => {
  const bar = document.createElement('nav');
  bar.className = 'bottom-tabs';
  bar.setAttribute('aria-label', 'Mobile navigation');

  const iconMap: Record<string, string> = {
    hero: '<i data-lucide="home"></i>',
    about: '<i data-lucide="user"></i>',
    projects: '<i data-lucide="folder-kanban"></i>',
    skills: '<i data-lucide="cpu"></i>',
    contact: '<i data-lucide="mail"></i>',
  };

  bar.innerHTML = `
    <div class="bottom-tabs__indicator" aria-hidden="true"></div>
    ${NAV_ITEMS.map(
      (item) =>
        `<a class="bottom-tabs__tab" href="${item.href}" data-tab="${item.id}" aria-label="${item.label}">${iconMap[item.id]}<span>${item.label}</span></a>`
    ).join('')}
  `;

  root.appendChild(bar);
  createIcons({ icons: { Home, User, FolderKanban, Cpu, Mail } });

  const tabs = Array.from(bar.querySelectorAll<HTMLAnchorElement>('.bottom-tabs__tab'));
  const indicator = bar.querySelector<HTMLElement>('.bottom-tabs__indicator')!;

  const moveIndicator = (target: HTMLElement) => {
    const parentRect = target.parentElement!.getBoundingClientRect();
    const rect = target.getBoundingClientRect();
    indicator.style.width = `${rect.width}px`;
    indicator.style.transform = `translateX(${rect.left - parentRect.left}px)`;
  };

  const setActive = (id: string) => {
    tabs.forEach((t) => {
      const isActive = t.dataset.tab === id;
      t.classList.toggle('is-active', isActive);
      if (isActive) moveIndicator(t);
    });
  };

  const first = tabs[0];
  setActive(first.dataset.tab!);
  requestAnimationFrame(() => moveIndicator(first));

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      animateTabSwitch(tab);
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
  );
  NAV_ITEMS.forEach((i) => {
    const s = document.getElementById(i.id);
    if (s) observer.observe(s);
  });

  const offResize = on(window, 'resize', () => {
    const active = tabs.find((t) => t.classList.contains('is-active'));
    if (active) moveIndicator(active);
  });

  return () => {
    observer.disconnect();
    offResize();
    bar.remove();
  };
};
