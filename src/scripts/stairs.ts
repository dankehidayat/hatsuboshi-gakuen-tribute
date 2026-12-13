const stairs = Array.from(document.querySelectorAll<HTMLElement>('[data-stair]'));
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
let frame = 0;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

const update = () => {
  frame = 0;
  if (reduced.matches) {
    stairs.forEach((stair) => {
      stair.style.setProperty('--p', '0.45');
      stair.classList.add('is-static');
    });
    return;
  }

  const vh = window.innerHeight;
  stairs.forEach((stair) => {
    stair.classList.remove('is-static');
    const rect = stair.getBoundingClientRect();
    const progress = clamp((vh - rect.top) / (rect.height + vh));
    stair.style.setProperty('--p', progress.toFixed(4));
  });
};

const schedule = () => {
  if (frame) return;
  frame = window.requestAnimationFrame(update);
};

if (stairs.length) {
  update();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  reduced.addEventListener('change', update);
}
