import { createIcons, Github, Linkedin, Twitter, Mail, MessageCircle, ArrowUpRight } from 'lucide';
import { createButton } from '../components/Button';
import { showToast } from '../components/Toast';

export const mountContact = (root: HTMLElement): (() => void) => {
  const section = document.createElement('section');
  section.id = 'contact';
  section.className = 'section';

  section.innerHTML = `
    <div class="container">
      <div class="contact__panel glass reveal">
        <span class="eyebrow">Contact</span>
        <h2 class="contact__headline" style="margin-top:16px;">
          Let's build something <em>quietly good</em>.
        </h2>
        <div class="contact__row">
          <div>
            <div data-contact-cta></div>
            <a class="contact__email" href="mailto:hello@ariakaelen.dev" style="margin-top:20px;">
              <i data-lucide="mail"></i> hello@ariakaelen.dev
            </a>
          </div>
          <div class="contact__socials">
            <a class="contact__social" href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i data-lucide="github"></i></a>
            <a class="contact__social" href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i data-lucide="linkedin"></i></a>
            <a class="contact__social" href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><i data-lucide="twitter"></i></a>
            <a class="contact__social" href="https://discord.com" target="_blank" rel="noopener noreferrer" aria-label="Discord"><i data-lucide="message-circle"></i></a>
          </div>
        </div>
      </div>
      <footer class="footer">
        <div class="footer__inner">
          <span>© ${new Date().getFullYear()} Aria Kaelen — Crafted with intent.</span>
          <span>Built with TypeScript, GSAP, Motion & Lenis.</span>
        </div>
      </footer>
    </div>
  `;

  root.appendChild(section);

  createIcons({ icons: { Github, Linkedin, Twitter, Mail, MessageCircle, ArrowUpRight } });

  const cta = createButton({
    label: 'Copy email',
    icon: '<i data-lucide="mail"></i>',
    variant: 'primary',
    onClick: async () => {
      try {
        await navigator.clipboard.writeText('hello@ariakaelen.dev');
        showToast({ message: 'Email copied to clipboard', type: 'success' });
      } catch {
        showToast({ message: 'Copy failed — select manually' });
      }
    },
  });
  section.querySelector('[data-contact-cta]')!.appendChild(cta);

  createIcons({ icons: { Mail } });

  return () => section.remove();
};
