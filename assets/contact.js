(function () {
  // Adres usługi formularza (np. Formspree): https://formspree.io/f/XXXXXXXX
  // Dopóki jest pusty, formularz otwiera program pocztowy z gotową wiadomością.
  var ENDPOINT = '';
  var form = document.getElementById('nc-form');
  if (!form) return;
  var lang = (document.documentElement.lang || 'pl').slice(0, 2);
  var TXT = {
    pl: { sending: 'Wysyłam…', ok: 'Dziękujemy! Wiadomość została wysłana. Odpowiemy najszybciej, jak to możliwe.', fail: 'Nie udało się wysłać. Napisz bezpośrednio na hello@northcut.io.', mail: 'Otwieramy Twój program pocztowy z gotową wiadomością.', subj: 'Zapytanie ze strony northcut.io' },
    en: { sending: 'Sending…', ok: 'Thank you! Your message has been sent. We will reply as soon as we can.', fail: 'Sending failed. Please write directly to hello@northcut.io.', mail: 'Opening your email app with a ready message.', subj: 'Enquiry from northcut.io' }
  }[lang] || null;
  if (!TXT) TXT = { sending: 'Sending…', ok: 'Sent.', fail: 'Failed.', mail: 'Opening mail.', subj: 'Enquiry' };
  var status = document.getElementById('nc-form-status');
  var btn = form.querySelector('button[type=submit]');
  function say(t) { status.textContent = t; }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.elements['_gotcha'].value) return;
    var d = { name: form.elements['name'].value.trim(), email: form.elements['email'].value.trim(),
              service: form.elements['service'].value, message: form.elements['message'].value.trim() };
    if (!ENDPOINT) {
      var body = d.message + '\n\n' + d.name + ' <' + d.email + '>\n' + d.service;
      say(TXT.mail);
      window.location.href = 'mailto:hello@northcut.io?subject=' + encodeURIComponent(TXT.subj) + '&body=' + encodeURIComponent(body);
      return;
    }
    btn.disabled = true; say(TXT.sending);
    d._subject = TXT.subj; d._replyto = d.email;
    fetch(ENDPOINT, { method: 'POST', headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(d) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); say(TXT.ok); })
      .catch(function () { say(TXT.fail); })
      .then(function () { btn.disabled = false; });
  });
})();
