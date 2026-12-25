// English is in the page, the Dutch text stands beside it in data-nl (data-aria-nl, data-alt-nl,
// data-src-nl). The choice: ?lang=, then what was picked before, then the browser's language.
(function () {
  var asked = new URLSearchParams(location.search).get('lang');
  var stored = null;
  try { stored = localStorage.getItem('capclash-lang'); } catch (e) { /* private mode */ }
  var pick = asked || stored || ((navigator.language || 'en').toLowerCase().indexOf('nl') === 0 ? 'nl' : 'en');
  var root = document.documentElement;
  var lang = pick === 'nl' ? 'nl' : 'en';
  root.lang = lang;

  // [attribute that holds the Dutch, how to read what is shown, how to write it]
  var KINDS = [
    ['data-nl', function (e) { return e.textContent; }, function (e, v) { e.textContent = v; }],
    ['data-aria-nl', function (e) { return e.getAttribute('aria-label'); }, function (e, v) { e.setAttribute('aria-label', v); }],
    ['data-alt-nl', function (e) { return e.alt; }, function (e, v) { e.alt = v; }],
    ['data-src-nl', function (e) { return e.getAttribute('src'); }, function (e, v) { e.setAttribute('src', v); }],
  ];
  var english = KINDS.map(function () { return new Map(); });

  function apply() {
    KINDS.forEach(function (kind, k) {
      document.querySelectorAll('[' + kind[0] + ']').forEach(function (e) {
        if (!english[k].has(e)) english[k].set(e, kind[1](e));
        kind[2](e, lang === 'nl' ? e.getAttribute(kind[0]) : english[k].get(e));
      });
    });
    document.querySelectorAll('[data-lang-switch]').forEach(function (b) {
      b.firstElementChild.textContent = lang === 'nl' ? 'EN' : 'NL';
      b.setAttribute('aria-label', lang === 'nl' ? 'English' : 'Nederlands');
    });
  }

  document.addEventListener('click', function (event) {
    if (!event.target.closest('[data-lang-switch]')) return;
    lang = lang === 'nl' ? 'en' : 'nl';
    root.lang = lang;
    try { localStorage.setItem('capclash-lang', lang); } catch (e) { /* private mode */ }
    apply();
    document.dispatchEvent(new CustomEvent('capclash-lang'));
  });
  window.capLang = { apply: apply, get current() { return lang; } };
})();
