import { data } from './settings.js';

export function initMotion() {
  const topbar = document.getElementById('topbar');
  const toTop = document.querySelector('[data-action="to-top"]');
  const offset = (data.topbar && data.topbar.blendOffset) || 24;
  const root = document.documentElement;
  root.dataset.jsReady = '1';
  root.dataset.reveal = 'ready';

  const onScroll = () => {
    if (topbar) topbar.classList.toggle('is-scrolled', root.dataset.page === 'index' && window.scrollY > offset);
    if (toTop) toTop.hidden = window.scrollY < 520;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  let observer = null;
  function observeReveals() {
    if (observer) observer.disconnect();
    const nodes = Array.from(document.querySelectorAll('.reveal'));
    if (root.dataset.motion === 'reduced' || !('IntersectionObserver' in window)) {
      nodes.forEach(node => node.classList.add('is-visible'));
      return;
    }
    observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
    );
    nodes.forEach(node => observer.observe(node));
  }
  observeReveals();
  document.addEventListener('lawson:navigate', () => {
    onScroll();
    observeReveals();
  });
}
