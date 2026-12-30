import type { ProjectBeforeAfter } from '../lib/projects';

export function buildBeforeAfterSlider(
  data: ProjectBeforeAfter,
  aspectRatio: '16/9' | '4/5' | '1/1'
): HTMLElement {
  const wrapper = document.createElement('div');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const targetPos = 38;

  const slider = document.createElement('div');
  const ratioClass =
    aspectRatio === '4/5' ? 'ratio-4-5' : aspectRatio === '1/1' ? 'ratio-1-1' : 'ratio-16-9';
  slider.className = `ba-slider ${ratioClass}`;
  slider.style.setProperty('--pos', `${targetPos}%`);

  const afterImg = document.createElement('img');
  afterImg.className = 'ba-img';
  afterImg.src = data.after;
  afterImg.alt = data.afterAlt;
  afterImg.width = data.width;
  afterImg.height = data.height;
  afterImg.draggable = false;

  const beforeWrap = document.createElement('div');
  beforeWrap.className = 'ba-before-wrap';

  const beforeImg = document.createElement('img');
  beforeImg.className = 'ba-img';
  beforeImg.src = data.before;
  beforeImg.alt = data.beforeAlt;
  beforeImg.width = data.width;
  beforeImg.height = data.height;
  beforeImg.draggable = false;
  beforeWrap.appendChild(beforeImg);

  const labelBefore = document.createElement('span');
  labelBefore.className = 'ba-label ba-label-before';
  labelBefore.textContent = 'Before';

  const labelAfter = document.createElement('span');
  labelAfter.className = 'ba-label ba-label-after';
  labelAfter.textContent = 'After';

  const divider = document.createElement('div');
  divider.className = 'ba-divider';
  divider.setAttribute('aria-hidden', 'true');

  const range = document.createElement('input');
  range.type = 'range';
  range.min = '0';
  range.max = '100';
  range.value = String(targetPos);
  range.step = '1';
  range.className = 'ba-range';
  range.setAttribute('aria-label', 'Before and after comparison position');

  const handle = document.createElement('div');
  handle.className = 'ba-handle';
  handle.setAttribute('aria-hidden', 'true');
  handle.innerHTML =
    '<svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">' +
    '<path d="M7.5 6L3.5 10L7.5 14" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" />' +
    '<path d="M12.5 6L16.5 10L12.5 14" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" />' +
    '</svg>';

  const setPosition = (pct: number) => {
    const clamped = Math.max(0, Math.min(100, pct));
    const rounded = Math.round(clamped);
    slider.style.setProperty('--pos', `${clamped.toFixed(2)}%`);
    range.value = String(rounded);
    range.setAttribute('aria-valuetext', `${rounded}% before, ${100 - rounded}% after`);
  };

  let revealRaf: number | null = null;
  const cancelReveal = () => {
    if (revealRaf !== null) {
      window.cancelAnimationFrame(revealRaf);
      revealRaf = null;
    }
  };

  // Curtain reveal: sweeps from 100% (Before curtain) → 38% when first opened.
  // Cancels immediately on any pointer or keyboard interaction.
  if (reducedMotionQuery.matches) {
    setPosition(targetPos);
  } else {
    setPosition(100);
    const duration = 560;
    const startTime = performance.now();
    const startPos = 100;

    const tick = (now: number) => {
      if (!slider.isConnected) {
        revealRaf = null;
        return;
      }
      const t = Math.min(1, (now - startTime) / duration);
      // Cubic ease-out matching editorial restraint
      const eased = 1 - Math.pow(1 - t, 3);
      setPosition(startPos + (targetPos - startPos) * eased);
      if (t < 1) {
        revealRaf = window.requestAnimationFrame(tick);
      } else {
        revealRaf = null;
        slider.classList.add('is-curtain-settled');
      }
    };

    window.requestAnimationFrame(() => {
      if (!slider.isConnected) return;
      revealRaf = window.requestAnimationFrame(tick);
    });
  }

  range.addEventListener('input', () => {
    cancelReveal();
    setPosition(Number(range.value));
  });

  // Pointer drag support across the entire frame for smooth mouse & touch interaction
  let dragging = false;
  const updateFromClientX = (clientX: number) => {
    const rect = slider.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(pct);
  };

  range.addEventListener('pointerdown', (e) => {
    cancelReveal();
    dragging = true;
    updateFromClientX(e.clientX);
    if (range.setPointerCapture) {
      try {
        range.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if unsupported
      }
    }
  });

  range.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  });

  const endDrag = () => {
    dragging = false;
  };
  range.addEventListener('pointerup', endDrag);
  range.addEventListener('pointercancel', endDrag);
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  slider.append(afterImg, beforeWrap, labelBefore, labelAfter, divider, range, handle);

  const hint = document.createElement('p');
  hint.className = 'ba-hint mono';
  hint.textContent = 'Drag, swipe, or use Left / Right arrow keys to compare';

  wrapper.append(slider, hint);
  return wrapper;
}
