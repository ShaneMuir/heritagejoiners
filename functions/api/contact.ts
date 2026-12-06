/**
 * Contact form handler — Cloudflare Pages Function.
 *
 * Flow: POST from /contact → honeypot check → Turnstile verify (server-side)
 * → send email via Resend → redirect back with ?sent=1 / ?error=1.
 *
 * Required environment variables (set in Cloudflare Pages → Settings →
 * Environment variables, Production):
 *   TURNSTILE_SECRET_KEY  — from the Turnstile widget (secret key)
 *   RESEND_API_KEY        — from resend.com
 *   CONTACT_TO_EMAIL      — where enquiries are delivered
 *   CONTACT_FROM_EMAIL    — verified sender, e.g. website@heritagejoiners.co.uk
 *
 * The business email never appears in client-side code — it lives only in
 * the environment variables above.
 */

interface Env {
  TURNSTILE_SECRET_KEY: string;
  RESEND_API_KEY: string;
  CONTACT_TO_EMAIL: string;
  CONTACT_FROM_EMAIL: string;
}

const back = (query: string) =>
  new Response(null, {
    status: 303,
    headers: { Location: `/contact${query}#contact-form` },
  });

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { request, env } = context;

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return back('?error=1');
  }

  // Single-line fields: strip CR/LF so nothing can break onto a new header line.
  const oneLine = (v: string) => v.replace(/[\r\n]+/g, ' ');
  const name = oneLine(String(form.get('name') || '')).trim().slice(0, 200);
  const email = oneLine(String(form.get('email') || '')).trim().slice(0, 200);
  const message = String(form.get('message') || '').trim().slice(0, 5000);
  // Optional extras from the reworked form. Plain text only, single line.
  const phone = oneLine(String(form.get('phone') || '')).trim().slice(0, 40);
  const postcode = oneLine(String(form.get('postcode') || '')).trim().toUpperCase().slice(0, 12);
  const job = oneLine(String(form.get('job') || '')).trim().slice(0, 80);
  const honeypot = String(form.get('company') || '').slice(0, 200);
  const token = String(form.get('cf-turnstile-response') || '').slice(0, 2048);

  // Honeypot filled = bot. Pretend success so it learns nothing.
  if (honeypot) return back('?sent=1');

  if (!name || !message || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return back('?error=1');
  }

  if (!token) return back('?error=1');

  try {
    // Verify Turnstile token with Cloudflare (server-side)
    const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        secret: env.TURNSTILE_SECRET_KEY,
        response: token,
        remoteip: request.headers.get('CF-Connecting-IP') || undefined,
      }),
    });
    if (!verify.ok) {
      console.error('Turnstile siteverify failed', verify.status);
      return back('?error=1');
    }
    const outcome = (await verify.json()) as { success?: boolean };
    if (!outcome || outcome.success !== true) return back('?error=1');

    // Send the enquiry via Resend
    const send = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: `Heritage Joiners Website <${env.CONTACT_FROM_EMAIL}>`,
        to: [env.CONTACT_TO_EMAIL],
        reply_to: email,
        subject: `Website enquiry from ${name}${job ? ` (${job})` : ''}${postcode ? ` · ${postcode}` : ''}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          phone ? `Phone: ${phone}` : null,
          postcode ? `Postcode: ${postcode}` : null,
          job ? `Job: ${job}` : null,
          '',
          message,
        ].filter((line) => line !== null).join('\n'),
      }),
    });

    if (!send.ok) {
      // Log the provider's reason (never the visitor's message) so a lapsed
      // API key or sender domain shows up in the Pages Functions logs.
      let detail = '';
      try { detail = (await send.text()).slice(0, 500); } catch {}
      console.error('Resend send failed', send.status, detail);
      return back('?error=1');
    }
  } catch (e) {
    console.error('Contact handler error', e instanceof Error ? e.message : 'unknown');
    return back('?error=1');
  }

  return back('?sent=1');
};
