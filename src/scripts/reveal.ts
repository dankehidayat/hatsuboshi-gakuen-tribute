const root = document.documentElement;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

const setLit = () => root.classList.add('is-lit');
if (document.fonts?.ready) {
  document.fonts.ready.then(setLit);
  window.setTimeout(setLit, 1600);
} else {
  setLit();
}

const showAll = () => nodes.forEach((node) => node.classList.add('is-in'));

if (reduced.matches || !('IntersectionObserver' in window)) {
  showAll();
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  );
  nodes.forEach((node) => observer.observe(node));
}

reduced.addEventListener('change', (event) => {
  if (event.matches) showAll();
});
