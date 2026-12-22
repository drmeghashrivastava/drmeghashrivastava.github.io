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
      label.textContent = open ? 'Close menu' : 'Menu';
      // While the menu is open, the page behind it cannot be focused or tapped.
      document.querySelectorAll('main, .site-footer').forEach(function (el) { el.inert = open; });
    };
    // Close the menu if the screen becomes wide enough for the desktop navigation.
    var wide = window.matchMedia('(min-width: 52.01rem)');
    var onWide = function (e) { if (e.matches) setOpen(false); };
    if (wide.addEventListener) wide.addEventListener('change', onWide); else wide.addListener(onWide);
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

// Filters on the Publications and Engagement pages.
(function () {
  document.querySelectorAll('[data-filter-root]').forEach(function (root) {
    var buttons = root.querySelectorAll('[data-filter]');
    var groups = root.querySelectorAll('[data-group]');
    var items = root.querySelectorAll('[data-type].timeline__item');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-filter');
        buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
        groups.forEach(function (g) { if (g.getAttribute('data-group') !== 'year') g.hidden = f !== 'all' && g.getAttribute('data-group') !== f; });
        items.forEach(function (i) { i.hidden = f !== 'all' && i.getAttribute('data-type') !== f; });
        root.querySelectorAll('.etl__year').forEach(function (y) { y.hidden = !y.querySelector('.timeline__item:not([hidden])'); });
      });
    });
  });
})();

// Spine tabs on the About page. Without this script every panel is shown.
(function () {
  document.querySelectorAll('[data-tabs]').forEach(function (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });
    root.classList.add('is-tabbed');
    var select = function (i, focus) {
      tabs.forEach(function (t, j) {
        var on = i === j;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        panels[j].hidden = !on;
      });
      if (focus) tabs[i].focus();
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function (e) { e.preventDefault(); select(i, false); });
      t.addEventListener('keydown', function (e) {
        var k = e.key, n = tabs.length;
        if (k === 'ArrowDown' || k === 'ArrowRight') { e.preventDefault(); select((i + 1) % n, true); }
        if (k === 'ArrowUp' || k === 'ArrowLeft') { e.preventDefault(); select((i - 1 + n) % n, true); }
        if (k === 'Home') { e.preventDefault(); select(0, true); }
        if (k === 'End') { e.preventDefault(); select(n - 1, true); }
      });
    });
    var start = tabs.findIndex(function (t) { return location.hash === t.getAttribute('href'); });
    select(start < 0 ? 0 : start, false);
  });
})();

// Publications: type filter and search. Without this script everything is shown.
(function () {
  var root = document.querySelector('[data-pub-root]');
  if (!root) return;
  var buttons = root.querySelectorAll('[data-type-filter]');
  var input = root.querySelector('[data-pub-search]');
  var groups = root.querySelectorAll('[data-group]');
  var status = root.querySelector('[data-pub-status]');
  var empty = root.querySelector('[data-pub-empty]');
  var type = 'all';
  var apply = function () {
    var q = (input.value || '').trim().toLowerCase();
    var shown = 0;
    groups.forEach(function (g) {
      var visible = 0;
      g.querySelectorAll('[data-type]').forEach(function (c) {
        var ok = (type === 'all' || c.getAttribute('data-type') === type) && (!q || c.getAttribute('data-search').indexOf(q) > -1);
        c.hidden = !ok;
        if (ok) visible++;
      });
      g.hidden = visible === 0;
      shown += visible;
    });
    empty.hidden = shown > 0;
    status.textContent = (q || type !== 'all') ? 'Showing ' + shown + (shown === 1 ? ' publication' : ' publications') : '';
  };
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      type = b.getAttribute('data-type-filter');
      buttons.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      apply();
    });
  });
  input.addEventListener('input', apply);
  if (location.hash) {
    var t = location.hash.slice(1);
    root.querySelectorAll('[data-type-filter="' + t + '"]').forEach(function (b) { b.click(); });
  }
})();
