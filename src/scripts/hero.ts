export {};

const heroSection = document.querySelector<HTMLElement>('.hero');
const heroTitle = document.querySelector<HTMLElement>('[data-hero-title]');
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

if (heroSection && heroTitle) {
  let ticking = false;
  const maxScroll = 420;

  const update = () => {
    ticking = false;
    if (reducedMotionQuery.matches) {
      heroTitle.style.setProperty('--hero-scale', '1');
      return;
    }
    const y = Math.max(0, window.scrollY || document.documentElement.scrollTop || 0);
    const progress = Math.min(1, y / maxScroll);
    // Smooth eased contraction from 1.00 → 0.86 (keeps hierarchy & legibility intact)
    const eased = 1 - Math.pow(1 - progress, 1.5);
    const scale = 1 - eased * 0.14;
    heroTitle.style.setProperty('--hero-scale', scale.toFixed(4));
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  reducedMotionQuery.addEventListener('change', update);
}
