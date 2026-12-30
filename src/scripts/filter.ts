export {};

const filterBar = document.querySelector<HTMLElement>('[data-filter-bar]');
const glideEl = document.querySelector<HTMLElement>('[data-filter-glide]');
const filterButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-filter]'));
const workGrid = document.querySelector<HTMLElement>('[data-work-grid]');
const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-project-card]'));
const statusEl = document.querySelector<HTMLElement>('[data-filter-status]');

const totalCount = cards.length;
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
let activeBtn: HTMLButtonElement | undefined =
  filterButtons.find((btn) => btn.getAttribute('aria-pressed') === 'true') || filterButtons[0];
let lastGlideY: number | null = null;
let crossRowTimer: number | null = null;

function clearCrossRowGlide() {
  if (crossRowTimer !== null) {
    window.clearTimeout(crossRowTimer);
    crossRowTimer = null;
  }
  filterBar?.classList.remove('is-gliding-cross-row');
}

function positionGlide(target: HTMLButtonElement | undefined, instant = false) {
  if (!filterBar || !glideEl || !target) return;
  const barRect = filterBar.getBoundingClientRect();
  const btnRect = target.getBoundingClientRect();
  if (btnRect.width === 0 || btnRect.height === 0) return;

  const x = btnRect.left - barRect.left;
  const y = btnRect.top - barRect.top;
  const isCrossRow =
    !instant &&
    !reducedMotionQuery.matches &&
    lastGlideY !== null &&
    Math.abs(y - lastGlideY) > 1;

  if (instant) {
    clearCrossRowGlide();
    filterBar.classList.add('is-instant');
  } else if (isCrossRow) {
    clearCrossRowGlide();
    filterBar.classList.add('is-gliding-cross-row');
    crossRowTimer = window.setTimeout(clearCrossRowGlide, 240);
  } else {
    clearCrossRowGlide();
  }

  lastGlideY = y;
  glideEl.style.width = `${btnRect.width}px`;
  glideEl.style.height = `${btnRect.height}px`;
  glideEl.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  filterBar.classList.add('has-glide');

  if (instant) {
    void glideEl.offsetWidth;
    filterBar.classList.remove('is-instant');
  }
}

function applyFilter(category: string) {
  let visibleCount = 0;

  if (workGrid) {
    workGrid.dataset.activeFilter = category;
  }

  filterButtons.forEach((btn) => {
    const isActive = btn.dataset.filter === category;
    btn.setAttribute('aria-pressed', String(isActive));
    if (isActive) activeBtn = btn;
  });

  positionGlide(activeBtn, false);

  cards.forEach((card) => {
    const match = category === 'all' || card.dataset.category === category;
    card.hidden = !match;
    if (match) visibleCount += 1;
  });

  if (statusEl) {
    statusEl.textContent = `Showing ${visibleCount} of ${totalCount} projects.`;
  }
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const category = btn.dataset.filter || 'all';
    applyFilter(category);
  });
});

// Initialize glide immediately without jumping on first paint
if (filterBar && glideEl && activeBtn) {
  positionGlide(activeBtn, true);
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(() => positionGlide(activeBtn, true));
    ro.observe(filterBar);
    filterButtons.forEach((btn) => ro.observe(btn));
  }
  window.addEventListener('resize', () => positionGlide(activeBtn, true), { passive: true });
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => positionGlide(activeBtn, true)).catch(() => {});
  }
}
