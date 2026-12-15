const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const progress = document.querySelector('.scroll-progress');
const stage = document.querySelector('.hero-stage');
const stageInner = document.querySelector('.hero-stage-inner');
const visit = document.querySelector('.visit');
let scrollFrame = 0;
let spotlightFrame = 0;

function updateScroll() {
  scrollFrame = 0;
  const maxScroll = document.documentElement.scrollHeight - innerHeight;
  progress.style.setProperty('--reading', maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0);

  if (!motion.matches) return;
  const distance = stage.offsetHeight - stageInner.offsetHeight;
  const top = parseFloat(getComputedStyle(stageInner).top) || 0;
  const elapsed = Math.max(0, top - stage.getBoundingClientRect().top);
  const fraction = Math.min(1, elapsed / (distance || stage.offsetHeight));
  stage.style.setProperty('--photo-travel', (fraction * -12) + 'px');
}

function scheduleScroll() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
}

if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      reveal.unobserve(target);
      if (!motion.matches || target.contains(document.activeElement)) continue;
      const delay = Number(target.dataset.appear) || 0;
      target.animate(
        [{ opacity: 0.42, transform: 'translateY(17px)' }, { opacity: 1, transform: 'none' }],
        { duration: 540, delay, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'backwards' }
      );
    }
  }, { threshold: 0.2 });
  document.querySelectorAll('[data-appear]').forEach(element => reveal.observe(element));
}

window.addEventListener('scroll', scheduleScroll, { passive: true });
window.addEventListener('resize', scheduleScroll);
motion.addEventListener('change', () => {
  if (!motion.matches) document.getAnimations().forEach(animation => animation.cancel());
  scheduleScroll();
});
scheduleScroll();

visit.addEventListener('pointermove', event => {
  if (!motion.matches || event.pointerType !== 'mouse') return;
  cancelAnimationFrame(spotlightFrame);
  spotlightFrame = requestAnimationFrame(() => {
    const bounds = visit.getBoundingClientRect();
    visit.style.setProperty('--light-x', (event.clientX - bounds.left) + 'px');
    visit.style.setProperty('--light-y', (event.clientY - bounds.top) + 'px');
  });
});
