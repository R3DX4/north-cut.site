/* Northcut: formularz zapytania.
   Wiadomość uznajemy za wysłaną WYŁĄCZNIE, gdy serwer formularza odpowie 2xx.
   Adres serwera ustawiasz w atrybucie data-endpoint formularza albo w ENDPOINT poniżej, np.:
   - Cloudflare Pages Function z tego repozytorium: /api/contact
   - zewnętrzna usługa formularzy (np. Formspree): https://formspree.io/f/XXXXXXXX
   Dopóki adres jest pusty, formularz otwiera program pocztowy z gotową wiadomością
   i mówi wprost, że wiadomość trzeba jeszcze wysłać. */
(function () {
  var ENDPOINT = '';
  var form = document.getElementById('nc-form');
  if (!form) return;
  var ep = form.getAttribute('data-endpoint') || ENDPOINT;
  var lang = (document.documentElement.lang || 'pl').slice(0, 2) === 'en' ? 'en' : 'pl';
  var TXT = {
    pl: { sending: 'Wysyłamy…', ok: 'Dziękujemy. Wiadomość dotarła do nas, odpowiemy na podany adres e-mail.',
          fail: 'Nie udało się wysłać wiadomości. Spróbuj ponownie albo napisz bezpośrednio na hello@northcut.io.',
          mail: 'Otworzyliśmy Twój program pocztowy z gotową wiadomością. Wiadomość dotrze do nas dopiero po kliknięciu „Wyślij” w programie pocztowym. Jeśli nic się nie otworzyło, napisz na hello@northcut.io.',
          invalid: 'Uzupełnij wymagane pola: ', email: 'Podaj poprawny adres e-mail.', short: 'Opis projektu powinien mieć co najmniej 20 znaków.',
          fast: 'Coś poszło nie tak. Odczekaj chwilę i wyślij formularz ponownie.', subj: 'Zapytanie ze strony northcut.io' },
    en: { sending: 'Sending…', ok: 'Thank you. Your message has reached us and we will reply to the email address you provided.',
          fail: 'Your message could not be sent. Please try again or write directly to hello@northcut.io.',
          mail: 'We opened your email app with a ready message. It will only reach us once you press “Send” there. If nothing opened, write to hello@northcut.io.',
          invalid: 'Please fill in the required fields: ', email: 'Please enter a valid email address.', short: 'The project description should be at least 20 characters.',
          fast: 'Something went wrong. Please wait a moment and send the form again.', subj: 'Enquiry from northcut.io' }
  }[lang];
  var status = document.getElementById('nc-form-status');
  var btn = form.querySelector('button[type=submit]');
  var started = Date.now();
  function say(t, cls) { status.textContent = t; status.className = cls || ''; }
  function label(el) { var l = el.closest('label'); var s = l && l.querySelector('span'); return s ? s.firstChild.textContent.trim() : el.name; }

  form.addEventListener('input', function (e) { if (e.target.getAttribute('aria-invalid')) e.target.removeAttribute('aria-invalid'); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.elements['_gotcha'].value) { say(TXT.fail, 'nc-bad'); return; }
    if (Date.now() - started < 3000) { say(TXT.fast, 'nc-bad'); return; }
    var bad = [];
    Array.prototype.forEach.call(form.querySelectorAll('input,select,textarea'), function (el) {
      if (el.name === '_gotcha') return;
      if (!el.checkValidity()) { el.setAttribute('aria-invalid', 'true'); bad.push(el); }
      else el.removeAttribute('aria-invalid');
    });
    if (bad.length) {
      var em = bad.filter(function (x) { return x.type === 'email' && x.value; })[0];
      var ta = bad.filter(function (x) { return x.tagName === 'TEXTAREA' && x.value; })[0];
      say(em ? TXT.email : ta ? TXT.short : TXT.invalid + bad.map(label).join(', ') + '.', 'nc-bad');
      bad[0].focus();
      return;
    }
    var d = {};
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name || el.name === '_gotcha') return;
      d[el.name] = el.tagName === 'SELECT' && el.selectedIndex > -1 ? el.options[el.selectedIndex].text.replace(/^Wybierz…$|^Choose…$/, '') : el.value.trim();
    });
    d.lang = lang; d.page = location.pathname;
    if (!ep) {
      var body = [d.message, '', d.name + ' <' + d.email + '>', d.company, d.country, d.type, d.budget, d.launch].filter(function (x) { return x !== undefined && x !== ''; }).join('\n');
      say(TXT.mail, 'nc-ok');
      window.location.href = 'mailto:hello@northcut.io?subject=' + encodeURIComponent(TXT.subj) + '&body=' + encodeURIComponent(body);
      return;
    }
    btn.disabled = true; say(TXT.sending);
    d._subject = TXT.subj; d._replyto = d.email;
    fetch(ep, { method: 'POST', headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(d) })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.json().catch(function () { return {}; });
      })
      .then(function (j) {
        if (j && (j.ok === false || j.error)) throw new Error('rejected');
        form.reset(); say(TXT.ok, 'nc-ok');
      })
      .catch(function () { say(TXT.fail, 'nc-bad'); })
      .then(function () { btn.disabled = false; });
  });
})();
