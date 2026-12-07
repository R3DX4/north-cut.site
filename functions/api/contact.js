// Cloudflare Pages Function: POST /api/contact
// Opcjonalna obsługa formularza po przeniesieniu strony na Cloudflare Pages.
// Wysyła e-mail przez Resend (https://resend.com). Klucze trzymaj WYŁĄCZNIE w zmiennych
// środowiskowych projektu w panelu Cloudflare, nigdy w repozytorium:
//   RESEND_API_KEY  – klucz API Resend
//   CONTACT_TO      – adres odbiorcy, np. hello@northcut.io
//   CONTACT_FROM    – zweryfikowany nadawca, np. "Northcut <form@northcut.io>"
// Odpowiada {ok:true} tylko wtedy, gdy dostawca poczty przyjął wiadomość.
export async function onRequestPost({ request, env }) {
  const json = (o, s) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json' } });
  let d;
  try { d = await request.json(); } catch { return json({ ok: false, error: 'bad_request' }, 400); }
  if (d._gotcha) return json({ ok: false, error: 'spam' }, 400);
  const s = (v, n) => String(v || '').trim().slice(0, n);
  const name = s(d.name, 120), email = s(d.email, 160), message = s(d.message, 4000);
  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || message.length < 20) return json({ ok: false, error: 'invalid' }, 422);
  if (!env.RESEND_API_KEY || !env.CONTACT_TO || !env.CONTACT_FROM) return json({ ok: false, error: 'not_configured' }, 503);
  const lines = [
    ['Name', name], ['Company', s(d.company, 160)], ['Email', email], ['Country', s(d.country, 80)],
    ['Type', s(d.type, 80)], ['Budget', s(d.budget, 80)], ['Launch', s(d.launch, 20)], ['Lang', s(d.lang, 5)], ['Page', s(d.page, 200)]
  ].filter(([, v]) => v).map(([k, v]) => k + ': ' + v).join('\n');
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Authorization': 'Bearer ' + env.RESEND_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: env.CONTACT_FROM, to: [env.CONTACT_TO], reply_to: email,
      subject: 'Zapytanie: ' + (s(d.type, 80) || 'northcut.io') + ' – ' + name, text: lines + '\n\n' + message })
  });
  if (!r.ok) return json({ ok: false, error: 'delivery_failed' }, 502);
  return json({ ok: true }, 200);
}
