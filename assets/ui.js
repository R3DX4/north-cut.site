/* Northcut: filtr realizacji i przełącznik waluty (bez zależności) */
(function () {
  var lang = (document.documentElement.lang || 'pl').slice(0, 2);

  // Filtrowanie portfolio
  var bar = document.querySelector('.pf-filters');
  if (bar) {
    var cards = document.querySelectorAll('.pf-grid .pf-card');
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-filter]');
      if (!b) return;
      var f = b.getAttribute('data-filter');
      bar.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      cards.forEach(function (c) {
        var cats = (c.getAttribute('data-cat') || '').split(' ');
        c.hidden = !(f === 'all' || cats.indexOf(f) > -1);
      });
    });
  }

  // Waluta (tylko wersja EN): USD domyślnie, EUR po przełączeniu
  if (lang !== 'en') return;
  var KEY = 'nc-cur';
  function setCur(c) {
    document.documentElement.setAttribute('data-cur', c);
    document.querySelectorAll('.cur button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-cur') === c ? 'true' : 'false'); });
    document.querySelectorAll('select[data-budget] option[data-' + c + ']').forEach(function (o) { o.textContent = o.getAttribute('data-' + c); });
    try { localStorage.setItem(KEY, c); } catch (e) {}
  }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  setCur(saved === 'eur' ? 'eur' : 'usd');
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.cur button[data-cur]');
    if (b) setCur(b.getAttribute('data-cur'));
  });
})();
