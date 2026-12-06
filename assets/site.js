/* Nikolaï Carels - portfoliosite. Klein en zonder afhankelijkheden. */
(function () {
  var doc = document.documentElement;
  doc.classList.add('js');

  /* Inhoud verschijnt bij het in beeld komen (één keer). */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });

    /* Lijn onder de navigatie zodra de pagina is gescrold. */
    var nav = document.querySelector('.nav');
    var sentinel = document.getElementById('top-sentinel');
    if (nav && sentinel) {
      new IntersectionObserver(function (entries) {
        nav.classList.toggle('is-stuck', !entries[0].isIntersecting);
      }).observe(sentinel);
    }
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* Werkoverzicht: filteren op soort werk en op opdracht of eigen initiatief. */
  var grid = document.querySelector('[data-grid]');
  if (grid) {
    var state = { cat: 'alles', type: 'alles' };
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.card'));
    var empty = grid.querySelector('.grid__empty');
    var apply = function () {
      var shown = 0;
      cards.forEach(function (c) {
        var ok = (state.cat === 'alles' || c.dataset.cat === state.cat) &&
                 (state.type === 'alles' || c.dataset.type === state.type);
        c.hidden = !ok;
        if (ok) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
    };
    document.querySelectorAll('[data-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var group = btn.dataset.filter;
        state[group] = btn.dataset.value;
        document.querySelectorAll('[data-filter="' + group + '"]').forEach(function (b) {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        apply();
      });
    });
  }

  /* Projectvenster. */
  document.querySelectorAll('[data-open]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var d = document.getElementById(btn.dataset.open);
      if (d && d.showModal) d.showModal();
    });
  });
  document.querySelectorAll('dialog.sheet').forEach(function (d) {
    d.addEventListener('click', function (e) {
      if (e.target === d || e.target.closest('[data-close]')) d.close();
    });
  });

  /* Conceptmarkering aan of uit. */
  var bar = document.querySelector('.draft');
  if (bar) {
    var key = 'carels-concept';
    var on = true;
    try { on = localStorage.getItem(key) !== 'uit'; } catch (e) {}
    var btn = bar.querySelector('button');
    var set = function (v) {
      on = v;
      document.body.classList.toggle('is-concept', on);
      btn.textContent = on ? 'Verberg' : 'Toon';
      try { localStorage.setItem(key, on ? 'aan' : 'uit'); } catch (e) {}
    };
    btn.addEventListener('click', function () { set(!on); });
    set(on);
  }

  /* Tekst kopiëren (profielpagina). */
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var el = document.getElementById(btn.dataset.copy);
      if (!el || !navigator.clipboard) return;
      navigator.clipboard.writeText(el.innerText.trim()).then(function () {
        var old = btn.textContent;
        btn.textContent = 'Gekopieerd';
        setTimeout(function () { btn.textContent = old; }, 1600);
      });
    });
  });
})();
