import { createIcons, Github, Linkedin, Twitter, Dribbble, ArrowUpRight, Mail } from 'lucide';
import { createButton } from '../components/Button';

export const mountHero = (root: HTMLElement): (() => void) => {
  const section = document.createElement('section');
  section.id = 'hero';
  section.className = 'hero';

  section.innerHTML = `
    <div class="hero__ambient" aria-hidden="true">
      <div class="hero__orb hero__orb--a"></div>
      <div class="hero__orb hero__orb--b"></div>
    </div>
    <div class="container hero__grid">
      <div class="hero__copy">
        <span class="status-pill" data-hero>
          <span class="status-pill__dot"></span>
          Available for select projects
        </span>
        <h1 class="hero__name h-display" data-hero>
          Aria <em>Kaelen</em><br/>— building quiet interfaces.
        </h1>
        <p class="hero__title" data-hero>Senior Product Engineer · Design Systems & Motion</p>
        <p class="hero__bio" data-hero>
          I shape calm, deliberate digital products — where typography, glass, and motion
          meet without shouting. Currently crafting design infrastructure for teams that
          care about craft.
        </p>
        <div class="hero__cta" data-hero>
          <div data-cta="primary"></div>
          <div data-cta="secondary"></div>
        </div>
        <div class="hero__socials" data-hero>
          <a class="hero__social" href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i data-lucide="github"></i></a>
          <a class="hero__social" href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i data-lucide="linkedin"></i></a>
          <a class="hero__social" href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><i data-lucide="twitter"></i></a>
          <a class="hero__social" href="https://dribbble.com" target="_blank" rel="noopener noreferrer" aria-label="Dribbble"><i data-lucide="dribbble"></i></a>
        </div>
      </div>
      <div class="hero__card glass" data-hero>
        <div class="hero__card-avatar"></div>
        <div class="hero__card-meta">
          <strong>Aria Kaelen</strong>
          <span>Amsterdam · Remote</span>
        </div>
      </div>
    </div>
  `;

  root.appendChild(section);

  createIcons({ icons: { Github, Linkedin, Twitter, Dribbble, ArrowUpRight, Mail } });

  const primary = createButton({
    label: 'View selected work',
    icon: '<i data-lucide="arrow-up-right"></i>',
    variant: 'primary',
    href: '#projects',
  });
  const secondary = createButton({
    label: 'Get in touch',
    icon: '<i data-lucide="mail"></i>',
    href: '#contact',
  });
  section.querySelector('[data-cta="primary"]')!.appendChild(primary);
  section.querySelector('[data-cta="secondary"]')!.appendChild(secondary);

  createIcons({ icons: { ArrowUpRight, Mail } });

  return () => section.remove();
};
