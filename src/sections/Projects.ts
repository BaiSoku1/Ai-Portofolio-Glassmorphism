import type { Project } from '../types';
import { createProjectCard } from '../components/ProjectCard';
import { createProjectSkeleton } from '../components/Skeleton';
import { staggerReveal } from '../animations/gsap';

const PROJECTS: Project[] = [
  {
    id: 'lumen',
    name: 'Lumen Design System',
    description:
      'A cross-platform design system with 120+ tokens, motion primitives, and accessible primitives used across 6 product teams.',
    tags: ['TypeScript', 'Radix', 'Tokens', 'Motion'],
    status: 'live',
    link: 'https://github.com',
    accent: '#8ec8ff',
    year: '2024',
  },
  {
    id: 'harbor',
    name: 'Harbor Analytics',
    description:
      'Real-time analytics workspace for maritime logistics — 40ms dashboard interactions on low-end hardware.',
    tags: ['React', 'WebGL', 'Streaming'],
    status: 'beta',
    link: 'https://github.com',
    accent: '#7fe0c2',
    year: '2024',
  },
  {
    id: 'folio',
    name: 'Folio Studio',
    description:
      'A no-code portfolio builder for photographers, with editorial layouts, sub-second generation, and a custom editor.',
    tags: ['Next.js', 'Edge', 'CMS'],
    status: 'live',
    link: 'https://github.com',
    accent: '#e0b1ff',
    year: '2023',
  },
  {
    id: 'prism',
    name: 'Prism Prototype Kit',
    description:
      'A tooling layer that turns Figma variables into production-ready themes and dark-mode variants automatically.',
    tags: ['Figma API', 'CLI', 'Theme'],
    status: 'wip',
    link: 'https://github.com',
    accent: '#ffd28a',
    year: '2025',
  },
];

export const mountProjects = (root: HTMLElement): (() => void) => {
  const section = document.createElement('section');
  section.id = 'projects';
  section.className = 'section';

  section.innerHTML = `
    <div class="container">
      <div class="projects__head">
        <div>
          <span class="eyebrow reveal">Selected work</span>
          <h2 class="projects__title h-display reveal">Interfaces worth <em>using</em>.</h2>
        </div>
        <p class="reveal" style="max-width:320px; font-size:13.5px; color: var(--fg-2);">
          A short list of systems and products I've shaped from zero — or taken from good to shipped.
        </p>
      </div>
      <div class="projects__grid" data-projects-grid></div>
    </div>
  `;

  root.appendChild(section);

  const grid = section.querySelector<HTMLElement>('[data-projects-grid]')!;

  // Skeleton first (shimmer) for a natural loading feel
  const skeletons = Array.from({ length: 4 }, () => createProjectSkeleton());
  skeletons.forEach((s) => grid.appendChild(s));

  window.setTimeout(() => {
    grid.innerHTML = '';
    const cards = PROJECTS.map((p, i) => createProjectCard(p, i === 0));
    cards.forEach((c) => {
      c.classList.add('reveal');
      grid.appendChild(c);
    });
    staggerReveal(cards);
  }, 420);

  return () => section.remove();
};
