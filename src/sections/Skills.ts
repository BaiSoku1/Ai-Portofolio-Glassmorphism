import { createIcons, Code2, Server, Layers, Terminal, Database, Palette, Boxes, Workflow } from 'lucide';
import type { SkillCategory } from '../types';
import { staggerReveal } from '../animations/gsap';

const CATEGORIES: { title: string; iconKey: string; items: { name: string; level: number; iconKey: string }[] }[] = [
  {
    title: 'Craft',
    iconKey: 'code',
    items: [
      { name: 'TypeScript', level: 95, iconKey: 'code' },
      { name: 'CSS / Design Tokens', level: 92, iconKey: 'palette' },
      { name: 'Motion & Interaction', level: 88, iconKey: 'layers' },
    ],
  },
  {
    title: 'Architecture',
    iconKey: 'layers',
    items: [
      { name: 'React / Next.js', level: 90, iconKey: 'boxes' },
      { name: 'Component Systems', level: 91, iconKey: 'layers' },
      { name: 'Build Tooling (Vite)', level: 84, iconKey: 'terminal' },
    ],
  },
  {
    title: 'Backend & Ops',
    iconKey: 'server',
    items: [
      { name: 'Node / Edge Runtime', level: 82, iconKey: 'server' },
      { name: 'Postgres / Prisma', level: 78, iconKey: 'database' },
      { name: 'CI / Release Automation', level: 80, iconKey: 'workflow' },
    ],
  },
];

const iconMap: Record<string, string> = {
  code: '<i data-lucide="code-2"></i>',
  palette: '<i data-lucide="palette"></i>',
  layers: '<i data-lucide="layers"></i>',
  boxes: '<i data-lucide="boxes"></i>',
  terminal: '<i data-lucide="terminal"></i>',
  server: '<i data-lucide="server"></i>',
  database: '<i data-lucide="database"></i>',
  workflow: '<i data-lucide="workflow"></i>',
};

const renderCategory = (cat: (typeof CATEGORIES)[number]): string => `
  <div class="skill-card glass reveal">
    <div class="skill-card__title">${cat.title}</div>
    <div class="skill-list">
      ${cat.items
        .map(
          (item) => `
        <div class="skill-item">
          <div class="skill-item__icon">${iconMap[item.iconKey]}</div>
          <div class="skill-item__name">${item.name}</div>
          <div class="skill-bar"><div class="skill-bar__fill" data-level="${item.level}"></div></div>
        </div>
      `
        )
        .join('')}
    </div>
  </div>
`;

export const mountSkills = (root: HTMLElement): (() => void) => {
  const section = document.createElement('section');
  section.id = 'skills';
  section.className = 'section';

  section.innerHTML = `
    <div class="container">
      <span class="eyebrow reveal">Capabilities</span>
      <h2 class="h-display reveal" style="font-size: clamp(28px,4vw,44px); margin-top:10px; max-width:560px;">
        A toolbox tuned for <em style="font-style:italic; color:var(--accent);">precision</em>.
      </h2>
      <div class="skills__grid">
        ${CATEGORIES.map(renderCategory).join('')}
      </div>
    </div>
  `;

  root.appendChild(section);

  createIcons({ icons: { Code2, Server, Layers, Terminal, Database, Palette, Boxes, Workflow } });

  // Animate bars once visible
  const bars = Array.from(section.querySelectorAll<HTMLElement>('.skill-bar__fill'));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          bars.forEach((b) => {
            const level = b.dataset.level ?? '0';
            b.style.width = `${level}%`;
          });
          observer.disconnect();
        }
      });
    },
    { threshold: 0.2 }
  );
  observer.observe(section);

  const cards = Array.from(section.querySelectorAll('.skill-card'));
  staggerReveal(cards);

  return () => {
    observer.disconnect();
    section.remove();
  };
};
