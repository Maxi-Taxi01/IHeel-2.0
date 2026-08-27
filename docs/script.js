const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.site-nav');

function closeMenu() {
  navigation.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.querySelector('.sr-only').textContent = 'Open menu';
}

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.querySelector('.sr-only').textContent = isOpen ? 'Close menu' : 'Open menu';
});

navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
window.addEventListener('scroll', () => header.classList.toggle('is-scrolled', window.scrollY > 12), { passive: true });

const observedSections = [...document.querySelectorAll('main section[id], main article[id]')];
const navLinks = [...navigation.querySelectorAll('a')];
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    navLinks.forEach((link) => link.toggleAttribute('aria-current', link.getAttribute('href') === `#${visible.target.id}`));
  }, { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.15, 0.5] });
  observedSections.forEach((section) => sectionObserver.observe(section));
}

const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');
const lightboxCaption = lightbox.querySelector('p');
const closeLightbox = lightbox.querySelector('.lightbox-close');
let lightboxTrigger = null;

function openLightbox(trigger) {
  lightboxTrigger = trigger;
  const source = trigger.dataset.lightboxSrc || trigger.querySelector('img')?.src;
  const image = trigger.querySelector('img');
  lightboxImage.src = source;
  lightboxImage.alt = image?.alt || '';
  lightboxCaption.textContent = trigger.dataset.caption || image?.alt || '';
  lightbox.showModal();
  closeLightbox.focus();
}

document.querySelectorAll('.image-action').forEach((trigger) => trigger.addEventListener('click', () => openLightbox(trigger)));
closeLightbox.addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (event) => {
  const bounds = lightbox.getBoundingClientRect();
  const outside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (outside) lightbox.close();
});
lightbox.addEventListener('close', () => {
  lightboxImage.src = '';
  lightboxTrigger?.focus();
});

document.querySelectorAll('[data-carousel]').forEach((carousel) => {
  const sources = [...carousel.querySelectorAll('.carousel-sources [data-src]')];
  const image = carousel.querySelector('.carousel-media img');
  const action = carousel.querySelector('.image-action');
  const count = carousel.querySelector('[data-count]');
  let current = 0;

  function show(index) {
    current = (index + sources.length) % sources.length;
    const item = sources[current];
    image.src = item.dataset.src;
    image.alt = item.dataset.alt;
    action.dataset.lightboxSrc = item.dataset.src;
    action.dataset.caption = item.dataset.alt;
    count.textContent = `${current + 1} / ${sources.length}`;
  }

  carousel.querySelector('[data-prev]').addEventListener('click', () => show(current - 1));
  carousel.querySelector('[data-next]').addEventListener('click', () => show(current + 1));
});

const trajectory = document.querySelector('.trajectory');
const trajectorySteps = trajectory ? [...trajectory.querySelectorAll('li')] : [];
const caseHero = document.querySelector('.case-hero');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let motionFrame = 0;

function updateEvidenceRoute() {
  motionFrame = 0;
  if (!trajectory || !caseHero || reducedMotion.matches) return;

  const rect = caseHero.getBoundingClientRect();
  const start = window.innerHeight * 0.82;
  const travel = rect.height + window.innerHeight * 0.62;
  const progress = Math.max(0, Math.min(1, (start - rect.top) / travel));
  const activeIndex = Math.min(trajectorySteps.length - 1, Math.floor(progress * trajectorySteps.length));

  trajectory.style.setProperty('--route-scale', progress.toFixed(4));
  trajectorySteps.forEach((step, index) => {
    step.classList.toggle('is-complete', index < activeIndex);
    step.classList.toggle('is-active', index === activeIndex);
  });

}

function requestEvidenceRouteUpdate() {
  if (motionFrame || reducedMotion.matches) return;
  motionFrame = window.requestAnimationFrame(updateEvidenceRoute);
}

if (trajectory && caseHero && !reducedMotion.matches) {
  document.body.classList.add('motion-ready');
  updateEvidenceRoute();
  window.addEventListener('scroll', requestEvidenceRouteUpdate, { passive: true });
  window.addEventListener('resize', requestEvidenceRouteUpdate);
}

window.addEventListener('resize', () => {
  if (window.innerWidth > 820) closeMenu();
});
