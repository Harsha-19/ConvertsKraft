export {};

const filterButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-filter]'));
const workGrid = document.querySelector<HTMLElement>('[data-work-grid]');
const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-project-card]'));
const statusEl = document.querySelector<HTMLElement>('[data-filter-status]');

const totalCount = cards.length;

function applyFilter(category: string) {
  let visibleCount = 0;

  if (workGrid) {
    workGrid.dataset.activeFilter = category;
  }

  filterButtons.forEach((btn) => {
    const isActive = btn.dataset.filter === category;
    btn.setAttribute('aria-pressed', String(isActive));
  });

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
