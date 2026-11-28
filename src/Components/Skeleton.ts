export const createProjectSkeleton = (): HTMLElement => {
  const el = document.createElement('div');
  el.className = 'skeleton-card';
  el.innerHTML = `
    <div class="skeleton skeleton-thumb"></div>
    <div class="skeleton skeleton-line skeleton-line--md"></div>
    <div class="skeleton skeleton-line skeleton-line--lg"></div>
    <div class="skeleton skeleton-line skeleton-line--sm"></div>
  `;
  return el;
};
