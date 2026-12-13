const root = document.documentElement;
const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const videos = Array.from(
  document.querySelectorAll<HTMLVideoElement>('video[data-loop-window]'),
);

const canPlay = () => !reduceQuery.matches && root.dataset.motion !== 'off';

const pauseAll = () => videos.forEach((video) => video.pause());

let observer: IntersectionObserver | null = null;

if ('IntersectionObserver' in window) {
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.5 && canPlay()) {
          video.play().catch(() => {
            /* the poster remains if playback is refused */
          });
        } else {
          video.pause();
        }
      }
    },
    { threshold: [0, 0.5, 1] },
  );

  videos.forEach((video) => observer?.observe(video));
}

window.addEventListener('motionchange', () => {
  if (!canPlay()) pauseAll();
});

reduceQuery.addEventListener('change', () => {
  if (!canPlay()) pauseAll();
});
