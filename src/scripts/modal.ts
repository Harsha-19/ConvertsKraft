import type { Project } from '../lib/projects';
import { buildBeforeAfterSlider } from './slider';

const dataEl = document.getElementById('projects-data');
const modal = document.getElementById('project-modal');
const categoryEl = modal?.querySelector<HTMLElement>('[data-modal-category]');
const badgeEl = modal?.querySelector<HTMLElement>('[data-modal-badge]');
const titleEl = modal?.querySelector<HTMLElement>('[data-modal-title]');
const summaryEl = modal?.querySelector<HTMLElement>('[data-modal-summary]');
const deliverablesEl = modal?.querySelector<HTMLElement>('[data-modal-deliverables]');
const mediaEl = modal?.querySelector<HTMLElement>('[data-modal-media]');
const extraEl = modal?.querySelector<HTMLElement>('[data-modal-extra]');
const closeTriggers = Array.from(modal?.querySelectorAll<HTMLElement>('[data-modal-close]') || []);
const openTriggers = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-project-open]'));

const projects: Project[] = dataEl?.textContent ? JSON.parse(dataEl.textContent) : [];
const projectMap = new Map(projects.map((p) => [p.id, p]));

let lastFocused: HTMLElement | null = null;
let activeVideo: HTMLVideoElement | null = null;
let closeTimer: number | null = null;

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

function getFocusable(container: HTMLElement): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => !el.hasAttribute('hidden') && el.offsetParent !== null);
}

function teardownVideo() {
  if (!activeVideo) return;
  activeVideo.pause();
  const sources = Array.from(activeVideo.querySelectorAll('source'));
  sources.forEach((s) => s.remove());
  activeVideo.removeAttribute('src');
  activeVideo.load();
  activeVideo = null;
}

function renderVideoVariant(project: Project) {
  if (!mediaEl || !project.video) return;
  const wrap = document.createElement('div');
  wrap.className = 'modal-video-wrap';

  const video = document.createElement('video');
  video.controls = true;
  video.playsInline = true;
  video.preload = 'metadata';
  video.setAttribute('aria-label', `${project.title} video player`);
  if (project.video.poster) {
    video.poster = project.video.poster;
  }

  if (project.video.webm) {
    const sWebm = document.createElement('source');
    sWebm.src = project.video.webm;
    sWebm.type = 'video/webm';
    video.appendChild(sWebm);
  }
  if (project.video.mp4) {
    const sMp4 = document.createElement('source');
    sMp4.src = project.video.mp4;
    sMp4.type = 'video/mp4';
    video.appendChild(sMp4);
  }

  activeVideo = video;
  wrap.appendChild(video);
  mediaEl.appendChild(wrap);

  // Start playback on deliberate user open unless reduced motion is preferred
  if (!reducedMotionQuery.matches) {
    const playAttempt = video.play();
    if (playAttempt && typeof playAttempt.catch === 'function') {
      playAttempt.catch(() => {
        // Fallback to muted autoplay if browser rejects unmuted start
        video.muted = true;
        video.play().catch(() => {});
      });
    }
  }
}

function renderWebVariant(project: Project) {
  if (!mediaEl || !extraEl || !project.web) return;
  const web = project.web;

  const grid = document.createElement('div');
  grid.className = 'modal-web-grid';

  const deskFig = document.createElement('figure');
  deskFig.className = 'modal-web-figure';
  const deskFrame = document.createElement('div');
  deskFrame.className = 'modal-web-frame';
  const deskImg = document.createElement('img');
  deskImg.src = web.desktop;
  deskImg.alt = web.desktopAlt;
  deskImg.width = web.desktopWidth;
  deskImg.height = web.desktopHeight;
  deskFrame.appendChild(deskImg);
  const deskCap = document.createElement('figcaption');
  deskCap.className = 'modal-web-caption mono';
  deskCap.textContent = 'Desktop View';
  deskFig.append(deskFrame, deskCap);

  const mobFig = document.createElement('figure');
  mobFig.className = 'modal-web-figure modal-web-figure-mobile';
  const mobFrame = document.createElement('div');
  mobFrame.className = 'modal-web-frame';
  const mobImg = document.createElement('img');
  mobImg.src = web.mobile;
  mobImg.alt = web.mobileAlt;
  mobImg.width = web.mobileWidth;
  mobImg.height = web.mobileHeight;
  mobFrame.appendChild(mobImg);
  const mobCap = document.createElement('figcaption');
  mobCap.className = 'modal-web-caption mono';
  mobCap.textContent = 'Mobile View';
  mobFig.append(mobFrame, mobCap);

  grid.append(deskFig, mobFig);
  mediaEl.appendChild(grid);

  // Only render Lighthouse scores if real numeric data exists
  if (web.lighthouse) {
    const row = document.createElement('div');
    row.className = 'lighthouse-row';
    const entries: Array<[string, number | undefined]> = [
      ['Performance', web.lighthouse.performance],
      ['Accessibility', web.lighthouse.accessibility],
      ['SEO', web.lighthouse.seo],
    ];
    entries.forEach(([label, val]) => {
      if (typeof val === 'number') {
        const badge = document.createElement('span');
        badge.className = 'lighthouse-badge mono';
        badge.textContent = `Lighthouse ${label}: ${val}`;
        row.appendChild(badge);
      }
    });
    if (row.children.length > 0) {
      extraEl.appendChild(row);
    }
  }

  // Live site link: show only when a verified URL exists
  const liveUrl = web.liveUrl;
  const isInvalidOrPlaceholder =
    !liveUrl || liveUrl.trim() === '' || liveUrl.toUpperCase().includes('PLACEHOLDER');

  if (!isInvalidOrPlaceholder && liveUrl) {
    const link = document.createElement('a');
    link.href = liveUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'btn btn-primary';
    link.textContent = 'Visit Live Site';
    extraEl.appendChild(link);
  }
}

function openModal(projectId: string, trigger: HTMLElement) {
  if (!modal || !categoryEl || !badgeEl || !titleEl || !summaryEl || !deliverablesEl || !mediaEl || !extraEl) {
    return;
  }

  const project = projectMap.get(projectId);
  if (!project) return;

  teardownVideo();
  mediaEl.innerHTML = '';
  extraEl.innerHTML = '';
  deliverablesEl.innerHTML = '';

  categoryEl.textContent = `${project.categoryLabel}  /  ${project.year}`;

  const label = project.conceptLabel || project.type;
  badgeEl.hidden = false;
  badgeEl.textContent = `${project.type}${project.conceptLabel ? ` · ${label}` : ''}`;

  titleEl.textContent = project.title;
  summaryEl.textContent = project.summary;

  project.deliverables.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    deliverablesEl.appendChild(li);
  });

  if (project.category === 'video') {
    renderVideoVariant(project);
  } else if (project.category === 'thumbnails' && project.beforeAfter) {
    mediaEl.appendChild(buildBeforeAfterSlider(project.beforeAfter, project.aspectRatio));
  } else if (project.category === 'web') {
    renderWebVariant(project);
  }

  lastFocused = trigger;
  if (closeTimer !== null) {
    window.clearTimeout(closeTimer);
    closeTimer = null;
  }
  modal.hidden = false;
  requestAnimationFrame(() => {
    modal.classList.add('is-open');
  });
  document.body.classList.add('modal-open');

  const closeBtn = modal.querySelector<HTMLButtonElement>('button[data-modal-close]');
  closeBtn?.focus();
}

function closeModal() {
  if (!modal || modal.hidden) return;
  teardownVideo();
  modal.classList.remove('is-open');
  document.body.classList.remove('modal-open');

  const finishHide = () => {
    if (!modal.classList.contains('is-open')) {
      modal.hidden = true;
      if (mediaEl) mediaEl.innerHTML = '';
      if (extraEl) extraEl.innerHTML = '';
    }
    closeTimer = null;
  };

  if (closeTimer !== null) {
    window.clearTimeout(closeTimer);
  }
  if (reducedMotionQuery.matches) {
    finishHide();
  } else {
    closeTimer = window.setTimeout(finishHide, 260);
  }

  if (lastFocused) {
    lastFocused.focus();
    lastFocused = null;
  }
}

openTriggers.forEach((btn) => {
  btn.addEventListener('click', () => {
    const id = btn.dataset.projectOpen;
    if (id) openModal(id, btn);
  });
});

closeTriggers.forEach((el) => {
  el.addEventListener('click', closeModal);
});

// Capture phase ensures Escape closes the modal regardless of focused child (e.g., <video controls> or <input type="range">)
window.addEventListener(
  'keydown',
  (event) => {
    if (!modal || modal.hidden) return;

    if (event.key === 'Escape' || event.key === 'Esc') {
      // If a video is currently in native fullscreen, let Escape exit fullscreen first
      if (document.fullscreenElement) return;
      event.preventDefault();
      event.stopPropagation();
      closeModal();
      return;
    }

    if (event.key === 'Tab') {
      const focusable = getFocusable(modal);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  },
  true
);
