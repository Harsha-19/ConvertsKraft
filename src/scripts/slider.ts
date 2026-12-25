import type { ProjectBeforeAfter } from '../lib/projects';

export function buildBeforeAfterSlider(
  data: ProjectBeforeAfter,
  aspectRatio: '16/9' | '4/5' | '1/1'
): HTMLElement {
  const wrapper = document.createElement('div');

  const slider = document.createElement('div');
  const ratioClass =
    aspectRatio === '4/5' ? 'ratio-4-5' : aspectRatio === '1/1' ? 'ratio-1-1' : 'ratio-16-9';
  slider.className = `ba-slider ${ratioClass}`;
  slider.style.setProperty('--pos', '38%');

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
  range.value = '38';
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
    const clamped = Math.max(0, Math.min(100, Math.round(pct)));
    slider.style.setProperty('--pos', `${clamped}%`);
    range.value = String(clamped);
    range.setAttribute('aria-valuetext', `${clamped}% before, ${100 - clamped}% after`);
  };

  setPosition(38);

  range.addEventListener('input', () => {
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
