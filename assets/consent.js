(function () {
  // Wpisz swój identyfikator pomiaru GA4 (np. G-ABC123XYZ). Dopóki jest placeholder, analityka się nie ładuje.
  var GA_ID = 'G-GFMFV75MN0';
  var KEY = 'northcut_consent';
  var lang = (document.documentElement.lang || 'pl').slice(0, 2);
  var TXT = {
    pl: { text: 'Używamy Google Analytics, żeby mierzyć ruch na stronie. Uruchomimy go tylko za Twoją zgodą.', more: 'Polityka prywatności', href: '/polityka-prywatnosci/', yes: 'Akceptuję', no: 'Odrzucam' },
    en: { text: 'We use Google Analytics to measure traffic on this site. We turn it on only with your consent.', more: 'Privacy policy', href: '/en/privacy-policy/', yes: 'Accept', no: 'Reject' }
  };
  var T = TXT[lang] || TXT.pl;

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadGA() {
    if (window.__ncGA || !GA_ID || GA_ID.indexOf('XXXX') !== -1) return;
    window.__ncGA = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', GA_ID);
  }

  function clearGA() {
    var host = location.hostname, parts = host.split('.'), roots = [host];
    if (parts.length > 2) roots.push(parts.slice(-2).join('.'));
    roots.push('.' + parts.slice(-2).join('.'));
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (n === '_ga' || n.indexOf('_ga_') === 0) {
        roots.forEach(function (d) { document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=' + d; });
        document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
      }
    });
  }

  function hide() { var b = document.getElementById('nc-banner'); if (b) b.remove(); }
  function show() {
    if (document.getElementById('nc-banner')) return;
    var b = document.createElement('div');
    b.id = 'nc-banner'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Cookies');
    var p = document.createElement('p');
    p.textContent = T.text + ' ';
    var a = document.createElement('a'); a.href = T.href; a.textContent = T.more; p.appendChild(a);
    var row = document.createElement('div'); row.className = 'nc-row';
    var yes = document.createElement('button'); yes.type = 'button'; yes.className = 'nc-yes'; yes.textContent = T.yes;
    var no = document.createElement('button'); no.type = 'button'; no.className = 'nc-no'; no.textContent = T.no;
    yes.onclick = function () { set('granted'); loadGA(); hide(); };
    no.onclick = function () { set('denied'); clearGA(); hide(); };
    row.appendChild(yes); row.appendChild(no);
    b.appendChild(p); b.appendChild(row);
    document.body.appendChild(b);
  }

  var v = get();
  if (v === 'granted') loadGA();
  else if (v !== 'denied') show();

  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-cookie-settings]');
    if (t) { e.preventDefault(); show(); }
  });
})();
