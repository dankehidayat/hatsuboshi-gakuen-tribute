const rooms = Array.from(document.querySelectorAll<HTMLElement>('.room'));
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const wide = window.matchMedia('(min-width: 901px)');
let frame = 0;

const clamp = (value: number) => Math.max(-1, Math.min(1, value));

function update() {
  frame = 0;
  if (reduce.matches || !wide.matches) {
    rooms.forEach((room) => room.style.setProperty('--parallax', '0'));
    return;
  }

  const vh = window.innerHeight;
  for (const room of rooms) {
    const rect = room.getBoundingClientRect();
    if (rect.bottom < -vh * 0.2 || rect.top > vh * 1.2) continue;
    const center = rect.top + rect.height / 2;
    const progress = clamp((vh / 2 - center) / (vh / 2 + rect.height / 2));
    room.style.setProperty('--parallax', progress.toFixed(4));
  }
}

function request() {
  if (!frame) frame = requestAnimationFrame(update);
}

window.addEventListener('scroll', request, { passive: true });
window.addEventListener('resize', request, { passive: true });
reduce.addEventListener('change', request);
wide.addEventListener('change', request);
update();
