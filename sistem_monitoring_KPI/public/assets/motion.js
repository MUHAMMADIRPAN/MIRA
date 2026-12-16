/* ==========================================================================
   SIMON KPI — Restrained Motion & Sliding Tab Controller (motion.js)
   ========================================================================== */
(() => {
  const CONFIG = {
    scrollThreshold: 10,
    revealThreshold: 0.06,
  };

  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let revealObserver = null;
  let rafScheduled = false;

  document.documentElement.classList.add('js-motion-ready');

  function onScrollFrame() {
    rafScheduled = false;
    const y = window.scrollY || window.pageYOffset || 0;
    const topbar = document.querySelector('.topbar');
    if (topbar) {
      topbar.classList.toggle('is-scrolled', y > CONFIG.scrollThreshold);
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
  }, { passive: true });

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
    }, { threshold: CONFIG.revealThreshold, rootMargin: '0px 0px -16px 0px' });

    targets.forEach((el) => {
      if (!el.classList.contains('is-revealed')) {
        revealObserver.observe(el);
      }
    });
  }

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
    window.requestAnimationFrame(updateAllSlidingIndicators);
  }

  window.SimonMotion = { CONFIG, refresh, updateAllSlidingIndicators };
})();
