(() => {
  const counterId = Number(document.currentScript?.dataset.metrikaId);

  function record(event, branch) {
    const details = { page_path: window.location.pathname };
    if (branch) details.branch = branch;
    (window.dataLayer ||= []).push({ event, ...details });

    if (Number.isSafeInteger(counterId) && counterId > 0 && typeof window.ym === 'function') {
      window.ym(counterId, 'reachGoal', event, details);
    }
  }

  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element && event.target.closest('a[href^="tel:"], [data-booking-trigger]');
    if (!target) return;

    if (target.matches('a[href^="tel:"]')) {
      record('phone_click', target.dataset.branch);
    } else if (target.getAttribute('aria-expanded') !== 'true') {
      record('booking_click');
    }
  }, { capture: true });
})();
