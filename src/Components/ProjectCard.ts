import { createIcons, ArrowUpRight } from 'lucide';
import type { Project } from '../types';
import { isTouchDevice } from '../utils/prefers';

const statusLabel: Record<Project['status'], string> = {
  live: 'Live',
  beta: 'Beta',
  wip: 'In progress',
};

const thumbGradient = (accent: string): string =>
  `radial-gradient(120% 120% at 20% 0%, ${accent}66, transparent 55%), linear-gradient(160deg, #131828, #0a0d16)`;

export const createProjectCard = (project: Project, wide = false): HTMLElement => {
  const card = document.createElement('article');
  card.className = `project-card glass ${wide ? 'project-card--wide' : ''}`;
  card.setAttribute('aria-label', project.name);

  card.innerHTML = `
    <a href="${project.link}" target="_blank" rel="noopener noreferrer" class="project-card__thumb" aria-label="Open ${project.name}">
      <div class="project-card__thumb-inner" style="background:${thumbGradient(project.accent)}"></div>
      <span class="project-card__status project-card__status--${project.status}">
        <span class="project-card__status-dot"></span>${statusLabel[project.status]}
      </span>
      <div class="project-card__glow" aria-hidden="true"></div>
    </a>
    <div style="display:flex; flex-direction:column; gap:8px; flex:1;">
      <div class="project-card__name">
        <span>${project.name}</span>
        <i data-lucide="arrow-up-right" aria-hidden="true"></i>
      </div>
      <p class="project-card__desc">${project.description}</p>
    </div>
    <div class="project-card__tags">
      ${project.tags.map((t) => `<span class="tag">${t}</span>`).join('')}
    </div>
  `;

  createIcons({ icons: { ArrowUpRight } });

  if (!isTouchDevice()) {
    let raf = 0;
    let targetRx = 0;
    let targetRy = 0;
    let curRx = 0;
    let curRy = 0;

    const tick = () => {
      curRx += (targetRx - curRx) * 0.15;
      curRy += (targetRy - curRy) * 0.15;
      card.style.transform = `rotateX(${curRx}deg) rotateY(${curRy}deg)`;
      if (Math.abs(targetRx - curRx) > 0.01 || Math.abs(targetRy - curRy) > 0.01) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const onMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = x / rect.width;
      const py = y / rect.height;

      targetRy = (px - 0.5) * 8;
      targetRx = -(py - 0.5) * 8;

      card.style.setProperty('--gx', `${px * 100}%`);
      card.style.setProperty('--gy', `${py * 100}%`);
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      targetRx = 0;
      targetRy = 0;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    card.addEventListener('mousemove', onMove);
    card.addEventListener('mouseleave', onLeave);
  }

  return card;
};
