/* Northcut v4 site script. Forms: a message counts as sent ONLY when the form server answers 2xx (see notes in v2). */
(function () {
  var ENDPOINT = '';
  var d = document, h = d.documentElement;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && matchMedia('(pointer: fine)').matches;

  /* menu */
  var mb = d.querySelector('.mb'), menu = d.querySelector('.menu');
  if (mb && menu) mb.addEventListener('click', function () { var o = menu.classList.toggle('op'); mb.setAttribute('aria-expanded', o); d.body.style.overflow = o ? 'hidden' : ''; });
  if (menu) menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') { menu.classList.remove('op'); d.body.style.overflow = ''; } });

  /* lazy video tiles: load + play muted when visible, pause when not */
  var vids = d.querySelectorAll('video[data-src]');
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
        if (e.isIntersecting) { load(v); if (!still) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } }
        else if (!v.paused) v.pause();
      });
    }, { threshold: 0.2 });
    vids.forEach(function (v) { io.observe(v); if (still) v.setAttribute('controls', ''); });
  }
  if (still) d.querySelectorAll('video[autoplay]').forEach(function (v) { v.pause(); v.removeAttribute('autoplay'); v.setAttribute('controls', ''); });

  /* work filter */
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

  /* horizontal work rail: vertical scroll moves the track sideways (desktop, motion allowed) */
  var rail = d.querySelector('.rail');
  if (rail && !still && matchMedia('(min-width: 901px)').matches) {
    var track = rail.querySelector('.track');
    var size = function () { var dist = track.scrollWidth - innerWidth; rail.style.setProperty('--rh', (dist + innerHeight) + 'px'); return dist; };
    rail.classList.add('on'); var dist = size();
    addEventListener('resize', function () { dist = size(); });
    var tick = function () { var r = rail.getBoundingClientRect(); var p = Math.min(1, Math.max(0, -r.top / (rail.offsetHeight - innerHeight))); track.style.transform = 'translate3d(' + (-p * dist) + 'px,0,0)'; };
    addEventListener('scroll', tick, { passive: true }); tick();
  }

  /* cursor + service previews (fine pointer only) */
  if (fine && !still) {
    var c = d.createElement('div'); c.className = 'cur'; c.setAttribute('aria-hidden', 'true'); d.body.appendChild(c);
    var pv = d.querySelector('.pv'), pimg = pv && pv.querySelector('img');
    var x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    addEventListener('mousemove', function (e) { x = e.clientX; y = e.clientY; c.classList.add('on'); }, { passive: true });
    (function loop() { cx += (x - cx) * .22; cy += (y - cy) * .22; c.style.transform = 'translate(' + cx + 'px,' + cy + 'px) translate(-50%,-50%)'; if (pv) pv.style.left = x + 'px', pv.style.top = y + 'px'; requestAnimationFrame(loop); })();
    d.querySelectorAll('a.ct, .bt, .svl a').forEach(function (el) { el.addEventListener('mouseenter', function () { c.classList.add('big'); }); el.addEventListener('mouseleave', function () { c.classList.remove('big'); }); });
    if (pv) d.querySelectorAll('.svl a[data-pv]').forEach(function (a) {
      a.addEventListener('mouseenter', function () { pimg.src = a.getAttribute('data-pv'); pv.classList.add('on'); });
      a.addEventListener('mouseleave', function () { pv.classList.remove('on'); });
    });
  }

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
