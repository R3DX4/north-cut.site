/* Northcut Studio site script (v2)
   Forms: a message counts as sent ONLY when the form server answers 2xx.
   Set the server address in data-endpoint on the <form> or in ENDPOINT below
   (for example a Formspree URL or a Cloudflare Pages Function /api/contact).
   While it is empty, the form opens the visitor's email app with a ready message
   and says plainly that the message still has to be sent there. */
(function () {
  var ENDPOINT = '';
  var d = document, h = d.documentElement;

  /* header */
  var hd = d.querySelector('.hd'), mb = d.querySelector('.mb'), nv = d.querySelector('.nv');
  if (hd) addEventListener('scroll', function () { hd.classList.toggle('sc', scrollY > 8); }, { passive: true });
  if (mb && nv) mb.addEventListener('click', function () { var o = nv.classList.toggle('op'); mb.setAttribute('aria-expanded', o); });

  /* currency (EN pages only: GBP / USD / EUR; the Polish site has its own PLN price list) */
  if (d.querySelector('.cur')) {
    var cur = null;
    try { cur = localStorage.getItem('nc-cur'); } catch (e) {}
    if (cur !== 'gbp' && cur !== 'usd' && cur !== 'eur') {
      var L = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']).join(',').toLowerCase();
      cur = /en-us|en-ca/.test(L) ? 'usd' : /(^|,)(de|fr|es|it|nl|pt|fi|el|sk|sl|et|lv|lt)|en-ie/.test(L) ? 'eur' : 'gbp';
    }
    var setCur = function (c) {
      h.setAttribute('data-cur', c);
      d.querySelectorAll('.cur button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-c') === c); });
      try { localStorage.setItem('nc-cur', c); } catch (e) {}
    };
    setCur(cur);
    d.querySelectorAll('.cur button').forEach(function (b) { b.addEventListener('click', function () { setCur(b.getAttribute('data-c')); }); });
  }


  /* v3: lazy video tiles: load and play muted when visible, pause when not (no autoplay with reduced motion) */
  var vids = d.querySelectorAll('.md video[data-src]');
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function load(v) {
    if (v.getAttribute('data-ok')) return; v.setAttribute('data-ok', '1');
    var wb = v.getAttribute('data-webm');
    if (wb) { var s1 = d.createElement('source'); s1.src = wb; s1.type = 'video/webm'; v.appendChild(s1); }
    var s2 = d.createElement('source'); s2.src = v.getAttribute('data-src'); s2.type = 'video/mp4'; v.appendChild(s2); v.load();
  }
  if (vids.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) { load(v); if (!still) { var p = v.play(); if (p && p.catch) p.catch(function () {}); v.parentNode.classList.add('on'); } }
        else if (!v.paused) { v.pause(); v.parentNode.classList.remove('on'); }
      });
    }, { threshold: 0.35 });
    vids.forEach(function (v) { io.observe(v); if (still) v.setAttribute('controls', ''); });
  }

  /* v3: work filter (tabs with data-f, tiles with data-cat); deep links like /work/#films */
  var tabs = d.querySelector('[data-filter]');
  if (tabs) {
    var tiles = d.querySelectorAll('.ct[data-cat]');
    var setF = function (f) {
      if (!tabs.querySelector('[data-f="' + f + '"]')) f = 'all';
      tabs.querySelectorAll('[data-f]').forEach(function (a) { a.setAttribute('aria-pressed', a.getAttribute('data-f') === f); });
      tiles.forEach(function (t) { t.hidden = !(f === 'all' || (' ' + t.getAttribute('data-cat') + ' ').indexOf(' ' + f + ' ') > -1); });
    };
    tabs.addEventListener('click', function (e) { var a = e.target.closest('[data-f]'); if (!a) return; e.preventDefault(); var f = a.getAttribute('data-f'); setF(f); history.replaceState(null, '', f === 'all' ? location.pathname : '#' + f); });
    setF((location.hash || '#all').slice(1));
  }

  /* before / after */
  d.querySelectorAll('.ba input').forEach(function (r) {
    var ba = r.closest('.ba');
    function u() { ba.style.setProperty('--x', r.value + '%'); }
    r.addEventListener('input', u); u();
  });

  /* forms */
  var PL = (h.lang || '').slice(0, 2) === 'pl';
  var T = PL ? {
    sending: 'Wysyłamy…',
    ok: 'Dziękujemy. Wiadomość dotarła do nas, odpowiemy na podany adres e-mail.',
    fail: 'Nie udało się wysłać wiadomości. Spróbuj ponownie albo napisz bezpośrednio na hello@northcut.io.',
    mail: 'Otworzyliśmy Twój program pocztowy z gotową wiadomością. Dotrze do nas dopiero po kliknięciu „Wyślij” w programie pocztowym. Jeśli nic się nie otworzyło, napisz na hello@northcut.io.',
    invalid: 'Uzupełnij wymagane pola: ', email: 'Podaj poprawny adres e-mail.', url: 'Podaj pełny adres strony, zaczynając od https://',
    fast: 'Coś poszło nie tak. Odczekaj chwilę i wyślij formularz ponownie.'
  } : {
    sending: 'Sending…',
    ok: 'Thank you. Your message has reached us and we will reply to the email address you provided.',
    fail: 'Your message could not be sent. Please try again or write directly to hello@northcut.io.',
    mail: 'We opened your email app with a ready message. It will only reach us once you press “Send” there. If nothing opened, write to hello@northcut.io.',
    invalid: 'Please fill in the required fields: ', email: 'Please enter a valid email address.', url: 'Please enter the full website address, starting with https://',
    fast: 'Something went wrong. Please wait a moment and send the form again.'
  };
  d.querySelectorAll('form[data-nc-form]').forEach(function (form) {
    var ep = form.getAttribute('data-endpoint') || ENDPOINT;
    var status = form.querySelector('.st'), btn = form.querySelector('button[type=submit]');
    var started = Date.now(), subj = form.getAttribute('data-subject') || 'Enquiry from northcut.io';
    function say(t, c) { status.textContent = t; status.className = 'st ' + (c || ''); }
    function label(el) { var l = el.closest('label'); var s = l && l.querySelector('span'); return s ? s.firstChild.textContent.trim() : el.name; }
    form.addEventListener('input', function (e) { e.target.removeAttribute('aria-invalid'); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.elements['_gotcha'] && form.elements['_gotcha'].value) { say(T.fail, 'nc-bad'); return; }
      if (Date.now() - started < 3000) { say(T.fast, 'nc-bad'); return; }
      var bad = [];
      form.querySelectorAll('input,select,textarea').forEach(function (el) {
        if (el.name === '_gotcha') return;
        if (!el.checkValidity()) { el.setAttribute('aria-invalid', 'true'); bad.push(el); } else el.removeAttribute('aria-invalid');
      });
      if (bad.length) {
        var em = bad.filter(function (x) { return x.type === 'email' && x.value; })[0];
        var ur = bad.filter(function (x) { return x.type === 'url' && x.value; })[0];
        say(em ? T.email : ur ? T.url : T.invalid + bad.map(label).join(', ') + '.', 'nc-bad'); bad[0].focus(); return;
      }
      var data = {}, lines = [];
      Array.prototype.forEach.call(form.elements, function (el) {
        if (!el.name || el.name === '_gotcha') return;
        var v = el.tagName === 'SELECT' && el.selectedIndex > 0 ? el.options[el.selectedIndex].text : el.value.trim();
        data[el.name] = v; if (v) lines.push(label(el) + ': ' + v);
      });
      data.page = location.pathname; data.form = form.getAttribute('data-nc-form');
      if (!ep) {
        say(T.mail, 'nc-ok');
        location.href = 'mailto:hello@northcut.io?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(lines.join('\n'));
        return;
      }
      btn.disabled = true; say(T.sending);
      data._subject = subj; data._replyto = data.email;
      fetch(ep, { method: 'POST', headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json().catch(function () { return {}; }); })
        .then(function (j) { if (j && (j.ok === false || j.error)) throw new Error('rejected'); form.reset(); say(T.ok, 'nc-ok'); })
        .catch(function () { say(T.fail, 'nc-bad'); })
        .then(function () { btn.disabled = false; });
    });
  });
})();
