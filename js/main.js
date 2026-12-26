/* Center for Aerospace Research — navigation behaviour
   - Mobile menu toggle
   - Click/keyboard-friendly dropdowns (hover still works on desktop via CSS)
   - Highlights the current page in the nav
*/
(function () {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const toggle = header.querySelector('.nav-toggle');
  const nav = header.querySelector('.site-nav');
  const items = header.querySelectorAll('.nav-item.has-dropdown');

  // Mobile menu
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Dropdown toggles (click / Enter / Space)
  items.forEach(function (item) {
    const btn = item.querySelector(':scope > .nav-link');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      const isOpen = item.classList.contains('is-open');
      items.forEach(function (i) {
        i.classList.remove('is-open');
        const b = i.querySelector(':scope > .nav-link');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Close dropdowns when clicking elsewhere or pressing Escape
  document.addEventListener('click', function (e) {
    if (!header.contains(e.target)) {
      items.forEach(function (i) { i.classList.remove('is-open'); });
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      items.forEach(function (i) { i.classList.remove('is-open'); });
      if (nav) nav.classList.remove('is-open');
    }
  });

  // Mark current page
  const here = location.pathname.split('/').pop() || 'index.html';
  header.querySelectorAll('a[href]').forEach(function (a) {
    const target = a.getAttribute('href').split('#')[0];
    if (target === here) {
      a.setAttribute('aria-current', 'page');
      const parent = a.closest('.nav-item');
      if (parent) parent.classList.add('is-active');
    }
  });

  // Footer year
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
