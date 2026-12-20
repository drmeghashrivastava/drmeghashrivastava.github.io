// Mobile navigation and header state. Everything works without this file.
(function () {
  var root = document.documentElement;
  var header = document.querySelector('[data-header]');
  var toggle = document.querySelector('[data-nav-toggle]');
  var nav = document.querySelector('[data-nav]');

  if (toggle && nav) {
    var label = toggle.querySelector('.nav-toggle__label');
    var setOpen = function (open) {
      root.classList.toggle('is-nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      label.textContent = open ? 'Close' : 'Menu';
    };
    toggle.addEventListener('click', function () { setOpen(!root.classList.contains('is-nav-open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && root.classList.contains('is-nav-open')) { setOpen(false); toggle.focus(); }
    });
  }

  if (header) {
    var name = document.querySelector('.hero__name');
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
      if (name) header.classList.toggle('is-past-hero', name.getBoundingClientRect().bottom < 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
})();
