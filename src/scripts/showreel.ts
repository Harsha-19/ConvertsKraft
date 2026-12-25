export {};

const video = document.querySelector<HTMLVideoElement>('[data-showreel-video]');
const soundBtn = document.querySelector<HTMLButtonElement>('[data-sound-toggle]');
const soundLabel = document.querySelector<HTMLElement>('[data-sound-label]');
const iconMuted = soundBtn?.querySelector<SVGElement>('.icon-muted');
const iconOn = soundBtn?.querySelector<SVGElement>('.icon-on');
const playBtn = document.querySelector<HTMLButtonElement>('[data-showreel-play]');
const playLabel = document.querySelector<HTMLElement>('[data-showreel-play-label]');

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

function syncSoundUI() {
  if (!video || !soundBtn || !soundLabel) return;
  const isOn = !video.muted;
  soundBtn.setAttribute('aria-pressed', String(isOn));
  soundBtn.title = isOn ? 'Mute showreel' : 'Unmute showreel';
  soundLabel.textContent = isOn ? 'Sound On' : 'Sound Off';
  if (iconMuted) iconMuted.classList.toggle('is-hidden', isOn);
  if (iconOn) iconOn.classList.toggle('is-hidden', !isOn);
}

function syncPlayUI() {
  if (!video || !playBtn || !playLabel) return;
  const isPlaying = !video.paused;
  if (reducedMotionQuery.matches) {
    playBtn.hidden = isPlaying;
    playLabel.textContent = isPlaying ? 'Pause Showreel' : 'Play Showreel';
  } else {
    playBtn.hidden = true;
  }
}

function attemptAutoplay() {
  if (!video) return;
  if (reducedMotionQuery.matches) {
    video.pause();
    syncPlayUI();
    return;
  }
  video.muted = true;
  const promise = video.play();
  if (promise && typeof promise.catch === 'function') {
    promise.catch(() => {
      // Browser blocked autoplay; reveal manual play button.
      if (playBtn) playBtn.hidden = false;
    });
  }
  syncSoundUI();
  syncPlayUI();
}

if (video) {
  attemptAutoplay();

  video.addEventListener('play', syncPlayUI);
  video.addEventListener('pause', syncPlayUI);

  soundBtn?.addEventListener('click', () => {
    video.muted = !video.muted;
    if (!video.muted && video.paused) {
      video.play().catch(() => {});
    }
    syncSoundUI();
  });

  playBtn?.addEventListener('click', () => {
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
    syncPlayUI();
  });

  reducedMotionQuery.addEventListener('change', () => {
    if (reducedMotionQuery.matches) {
      video.pause();
      syncPlayUI();
    } else {
      attemptAutoplay();
    }
  });
}
