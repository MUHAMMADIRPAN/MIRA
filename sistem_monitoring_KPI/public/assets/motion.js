/* ==========================================================================
   SIMON KPI — Lightweight Motion & Sliding Interaction Controller (motion.js)
   Konfigurasi kecepatan & sensitivitas gerak terpusat:
   ========================================================================== */
(() => {
  const CONFIG = {
    scrollGlassThreshold: 12, // px scroll sebelum glass topbar menguat
    parallaxMaxShift: 26,     // px pergeseran maksimum parallax hero
    revealThreshold: 0.08,    // proporsi elemen masuk viewport sebelum muncul
    dragMultiplier: 1.15,     // sensitivitas drag kursor pada lintasan geser
  };

  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let revealObserver = null;
  let rafScheduled = false;

  // Tandai bahwa JS motion aktif (fallback: tanpa class ini semua elemen tetap tampil penuh)
  document.documentElement.classList.add('js-motion-ready');

  function onScrollFrame() {
    rafScheduled = false;
    const y = window.scrollY || window.pageYOffset || 0;

    // 1. Sticky translucent glass topbar
    const topbar = document.querySelector('.topbar');
    if (topbar) {
      topbar.classList.toggle('is-scrolled', y > CONFIG.scrollGlassThreshold);
    }

    // 2. Subtle hero parallax (GPU translate3d only)
    if (!reducedMotion()) {
      document.querySelectorAll('[data-parallax]').forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || '0.18');
        const shift = Math.max(-CONFIG.parallaxMaxShift, Math.min(CONFIG.parallaxMaxShift, y * speed));
        el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      });
    }
  }

  function scheduleScrollFrame() {
    if (!rafScheduled) {
      rafScheduled = true;
      window.requestAnimationFrame(onScrollFrame);
    }
  }

  window.addEventListener('scroll', scheduleScrollFrame, { passive: true });
  window.addEventListener('resize', () => {
    updateAllSlidingIndicators();
    document.querySelectorAll('[data-slider]').forEach(syncSliderUi);
  }, { passive: true });

  // 3. Scroll-Triggered Reveal (IntersectionObserver + unobserve sekali tampil)
  function initReveals() {
    if (revealObserver) {
      revealObserver.disconnect();
    }
    const targets = document.querySelectorAll('[data-reveal]');
    if (!targets.length) return;

    if (reducedMotion() || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: CONFIG.revealThreshold, rootMargin: '0px 0px -24px 0px' });

    targets.forEach((el) => {
      if (!el.classList.contains('is-revealed')) {
        revealObserver.observe(el);
      }
    });
  }

  // 4. Horizontal Sliding Track (Scroll-Snap + Pointer Drag + Prev/Next + Progress)
  function syncSliderUi(shell) {
    const track = shell.querySelector('.slider-track');
    if (!track) return;
    const prev = shell.querySelector('[data-slide-prev]');
    const next = shell.querySelector('[data-slide-next]');
    const bar = shell.querySelector('.slider-progress-bar');

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, track.scrollLeft / maxScroll)) : 1;

    if (prev) prev.disabled = track.scrollLeft <= 2;
    if (next) next.disabled = maxScroll <= 2 || track.scrollLeft >= maxScroll - 2;
    if (bar) {
      const minFill = maxScroll <= 2 ? 1 : 0.18;
      const scale = minFill + (1 - minFill) * ratio;
      bar.style.transform = `scaleX(${scale.toFixed(3)})`;
    }
  }

  function initSliders() {
    document.querySelectorAll('[data-slider]').forEach((shell) => {
      if (shell.dataset.sliderBound === '1') {
        syncSliderUi(shell);
        return;
      }
      shell.dataset.sliderBound = '1';

      const track = shell.querySelector('.slider-track');
      if (!track) return;
      const prev = shell.querySelector('[data-slide-prev]');
      const next = shell.querySelector('[data-slide-next]');

      const stepSize = () => Math.max(260, Math.round(track.clientWidth * 0.78));
      if (prev) prev.addEventListener('click', () => track.scrollBy({ left: -stepSize(), behavior: reducedMotion() ? 'auto' : 'smooth' }));
      if (next) next.addEventListener('click', () => track.scrollBy({ left: stepSize(), behavior: reducedMotion() ? 'auto' : 'smooth' }));

      track.addEventListener('scroll', () => syncSliderUi(shell), { passive: true });

      // Pointer drag-to-scroll (desktop mouse) tanpa memblokir klik tombol di dalam kartu
      let isDown = false;
      let startX = 0;
      let startLeft = 0;

      track.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'touch' || e.target.closest('button, a, input, select, textarea')) return;
        isDown = true;
        startX = e.clientX;
        startLeft = track.scrollLeft;
        track.classList.add('is-dragging');
      });

      window.addEventListener('pointermove', (e) => {
        if (!isDown) return;
        const dx = (e.clientX - startX) * CONFIG.dragMultiplier;
        track.scrollLeft = startLeft - dx;
      }, { passive: true });

      const endDrag = () => {
        if (!isDown) return;
        isDown = false;
        track.classList.remove('is-dragging');
      };
      window.addEventListener('pointerup', endDrag, { passive: true });
      window.addEventListener('pointercancel', endDrag, { passive: true });

      syncSliderUi(shell);
    });
  }

  // 5. Sliding Active Indicator (GPU translate3d + scaleX — tanpa animasi width/left)
  function positionIndicator(container) {
    const indicator = container.querySelector('.sliding-indicator');
    const activeBtn = container.querySelector('button.active, button.is-active');
    if (!indicator || !activeBtn) {
      if (indicator) indicator.style.opacity = '0';
      return;
    }
    const left = activeBtn.offsetLeft;
    const width = activeBtn.offsetWidth;
    if (width <= 0) return;

    indicator.style.opacity = '1';
    indicator.style.transform = `translate3d(${left}px, 0, 0) scaleX(${(width / 100).toFixed(4)})`;
  }

  function updateAllSlidingIndicators() {
    document.querySelectorAll('[data-sliding-tabs]').forEach(positionIndicator);
  }

  function refresh() {
    scheduleScrollFrame();
    initReveals();
    initSliders();
    window.requestAnimationFrame(updateAllSlidingIndicators);
  }

  window.SimonMotion = { CONFIG, refresh, updateAllSlidingIndicators };
})();
