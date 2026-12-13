type Passage = {
  wrapper: HTMLElement;
  audio: HTMLAudioElement;
  button: HTMLButtonElement;
  label: HTMLElement | null;
  title: string;
  active: boolean;
};

const wrappers = Array.from(document.querySelectorAll<HTMLElement>('[data-passage]'));

const passages: Passage[] = wrappers.flatMap((wrapper) => {
  const audio = wrapper.querySelector<HTMLAudioElement>('[data-passage-audio]');
  const button = wrapper.querySelector<HTMLButtonElement>('[data-passage-toggle]');
  if (!audio || !button) return [];
  audio.muted = true;
  return [
    {
      wrapper,
      audio,
      button,
      label: wrapper.querySelector<HTMLElement>('[data-passage-label]'),
      title: button.dataset.passageTitle ?? '',
      active: false,
    },
  ];
});

const setSoundState = (passage: Passage, soundOn: boolean) => {
  passage.button.setAttribute('aria-pressed', String(soundOn));
  passage.button.setAttribute(
    'aria-label',
    soundOn
      ? `Mute the passage of ${passage.title}`
      : `Unmute the passage of ${passage.title}`,
  );
  if (passage.label) passage.label.textContent = soundOn ? 'Sound on' : 'Sound off';
};

const stop = (passage: Passage, reset = true) => {
  passage.audio.pause();
  passage.audio.muted = true;
  if (reset) passage.audio.currentTime = 0;
  passage.active = false;
  setSoundState(passage, false);
};

const startMuted = (passage: Passage) => {
  passage.audio.muted = true;
  passage.audio.currentTime = 0;
  passage.active = true;
  passage.audio.play().catch(() => {
    passage.active = false;
  });
  setSoundState(passage, false);
};

const stopOthers = (current: Passage) => {
  passages.forEach((passage) => {
    if (passage !== current) stop(passage);
  });
};

passages.forEach((passage) => {
  passage.button.addEventListener('click', () => {
    if (passage.audio.muted) {
      stopOthers(passage);
      passage.audio.muted = false;
      if (passage.audio.paused) passage.audio.currentTime = 0;
      passage.active = true;
      passage.audio.play().catch(() => {
        passage.audio.muted = true;
        setSoundState(passage, false);
      });
      setSoundState(passage, true);
    } else {
      passage.audio.muted = true;
      setSoundState(passage, false);
    }
  });

  passage.audio.addEventListener('ended', () => {
    passage.audio.currentTime = 0;
    passage.audio.muted = true;
    setSoundState(passage, false);
  });

  passage.audio.addEventListener('pause', () => {
    if (passage.audio.ended) return;
    if (passage.audio.muted) setSoundState(passage, false);
  });
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const passage = passages.find((item) => item.wrapper === entry.target);
        if (!passage) continue;
        if (entry.isIntersecting) {
          stopOthers(passage);
          startMuted(passage);
        } else if (passage.active) {
          stop(passage);
        }
      }
    },
    { rootMargin: '-28% 0px -28% 0px', threshold: 0 },
  );

  passages.forEach((passage) => observer.observe(passage.wrapper));
}

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) return;
  passages.forEach((passage) => stop(passage));
});
