import type { ToastPayload } from '../types';

let container: HTMLElement | null = null;

const ensureContainer = (): HTMLElement => {
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-stack';
    container.setAttribute('aria-live', 'polite');
    document.body.appendChild(container);
  }
  return container;
};

export const showToast = ({ message, type = 'info' }: ToastPayload): void => {
  const root = ensureContainer();
  const toast = document.createElement('div');
  toast.className = `toast ${type === 'success' ? 'toast--success' : ''}`;
  toast.innerHTML = `<span class="toast__dot"></span><span>${message}</span>`;
  root.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add('is-visible'));

  window.setTimeout(() => {
    toast.classList.remove('is-visible');
    window.setTimeout(() => toast.remove(), 400);
  }, 2600);
};
