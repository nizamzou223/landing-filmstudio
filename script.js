/* ====================================================
   KAMERA TUA — interaksi
   - scroll reveal (IntersectionObserver)
   - efek "develop" foto saat masuk viewport
   - frame counter naik sesuai progres scroll
   ==================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. Scroll reveal generik ---------- */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach((el) => revealObserver.observe(el));

  /* ---------- 2. Efek "develop" pada foto contact sheet ---------- */
  const frames = document.querySelectorAll('.frame');

  const developObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // delay bertahap supaya seperti foto "muncul satu per satu" di nampan developer
        const delay = Array.from(frames).indexOf(entry.target) % 3 * 180;
        setTimeout(() => {
          entry.target.classList.add('is-developed');
        }, delay);
        developObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  frames.forEach((frame) => developObserver.observe(frame));

  /* ---------- 3. Frame counter berdasarkan progres scroll ---------- */
  const frameNumberEl = document.getElementById('frameNumber');
  const totalFrames = 24;

  function updateFrameCounter() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? scrollTop / docHeight : 0;

    const currentFrame = Math.min(
      totalFrames,
      Math.max(1, Math.round(progress * totalFrames))
    );

    frameNumberEl.textContent = String(currentFrame).padStart(2, '0');
  }

  window.addEventListener('scroll', updateFrameCounter, { passive: true });
  updateFrameCounter();

  /* ---------- 4. Sedikit parallax pada hero saat scroll (halus) ---------- */
  const hero = document.querySelector('.hero__inner');
  let lastScroll = 0;
  let ticking = false;

  function applyParallax() {
    const scrollY = window.scrollY;
    if (hero && scrollY < window.innerHeight) {
      const offset = scrollY * 0.18;
      hero.style.transform = `translateY(${offset}px)`;
      hero.style.opacity = String(Math.max(0, 1 - scrollY / 700));
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    lastScroll = window.scrollY;
    if (!ticking) {
      window.requestAnimationFrame(applyParallax);
      ticking = true;
    }
  }, { passive: true });

  /* Hormati preferensi pengguna yang mematikan animasi */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    frames.forEach((f) => f.classList.add('is-developed'));
  }
});
