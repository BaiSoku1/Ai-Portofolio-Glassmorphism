import './styles/global.css';
import './styles/glass.css';
import './styles/animations.css';

import { initSmoothScroll } from './animations/lenis';
import { heroIntro, revealOnScroll, staggerReveal, parallax } from './animations/gsap';
import { mountNavbar } from './components/Navbar';
import { mountBottomTabs } from './components/BottomTabs';
import { mountCursor } from './components/Cursor';
import { mountHero } from './sections/Hero';
import { mountAbout } from './sections/About';
import { mountProjects } from './sections/Projects';
import { mountSkills } from './sections/Skills';
import { mountContact } from './sections/Contact';
import { qs } from './utils/dom';

const app = qs<HTMLDivElement>('#app');

// Scroll progress bar
const progress = document.createElement('div');
progress.className = 'scroll-progress';
document.body.appendChild(progress);

// Mount sections
const cleanups: Array<() => void> = [];
cleanups.push(mountNavbar(document.body));
cleanups.push(mountBottomTabs(document.body));
cleanups.push(mountCursor());

cleanups.push(mountHero(app));
cleanups.push(mountAbout(app));
cleanups.push(mountProjects(app));
cleanups.push(mountSkills(app));
cleanups.push(mountContact(app));

// Smooth scroll with GSAP synced
const smooth = initSmoothScroll();
cleanups.push(smooth.destroy);

// Reveal all `.reveal` elements
requestAnimationFrame(() => {
  document.querySelectorAll('.reveal').forEach((el) => revealOnScroll(el));
  const projectCards = document.querySelectorAll<HTMLElement>('.project-card');
  if (projectCards.length) staggerReveal(Array.from(projectCards), { stagger: 0.06 });
});

// Hero intro
const hero = document.getElementById('hero');
if (hero) heroIntro(hero);

// Parallax on hero orbs
document.querySelectorAll('.hero__orb').forEach((el) => parallax(el, 60));

// Loader hide + ready
const loader = document.getElementById('loader');
window.addEventListener('load', () => {
  loader?.classList.add('is-hidden');
  app.classList.add('is-ready');
  app.removeAttribute('aria-busy');
});

// Fallback in case load already fired
if (document.readyState === 'complete') {
  loader?.classList.add('is-hidden');
  app.classList.add('is-ready');
  app.removeAttribute('aria-busy');
}

// Cleanup on unload (defensive)
window.addEventListener('beforeunload', () => {
  cleanups.forEach((fn) => fn());
});
