import { site } from '../data/site.js';
import { buildMessage, whatsappLink } from './whatsapp.js';

/**
 * FORM SUBMISSION HANDLER — the single place that decides what happens when a
 * visitor sends a booking enquiry, event enquiry or contact message.
 *
 * Choose the behaviour with `forms.mode` in src/data/site.js:
 *
 *  'whatsapp' (default)
 *      Opens WhatsApp with the enquiry pre-written to the lodge's number. The
 *      visitor presses send. No server needed.
 *
 *  'email'
 *      Opens the visitor's email app with the enquiry pre-written, addressed
 *      to site.contact.email.
 *
 *  'endpoint'
 *      POSTs JSON to `forms.endpoint`. Works with Formspree, Getform, Netlify
 *      Forms (with a fetch handler), Make/Zapier webhooks, or your own API.
 *      Payload: { form, subject, summary, ...fieldValues }
 *      If the request fails the visitor is offered a WhatsApp fallback link.
 *
 * NOTE: this is an ENQUIRY system only. There is no real-time availability or
 * payment — the lodge confirms every booking itself.
 *
 * Returns: { ok: boolean, mode, fallbackUrl? }
 */
export async function submitEnquiry(kind, values) {
  const { subject, body } = buildMessage(kind, values);
  const { mode, endpoint } = site.forms;
  const waUrl = whatsappLink(body);

  if (site.contact.isPlaceholder && mode === 'whatsapp') {
    console.warn('[Motsamai] WhatsApp number is still a placeholder — update src/data/site.js');
  }

  // NB: window.open must run synchronously inside the click/submit event,
  // which is why it comes before any `await`.
  if (mode === 'whatsapp') {
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    return { ok: true, mode, fallbackUrl: waUrl };
  }

  if (mode === 'email') {
    const url = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = url;
    return { ok: true, mode, fallbackUrl: url };
  }

  if (mode === 'endpoint' && endpoint) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ form: kind, subject, summary: body, ...values }),
      });
      if (!res.ok) throw new Error(`Endpoint responded ${res.status}`);
      return { ok: true, mode };
    } catch (error) {
      console.error('[Motsamai] Form submission failed', error);
      return { ok: false, mode, fallbackUrl: waUrl };
    }
  }

  console.error('[Motsamai] forms.mode is not configured correctly in src/data/site.js');
  return { ok: false, mode, fallbackUrl: waUrl };
}

/** Wording that matches the chosen mode, so the UI never over-promises */
export const submitCopy = {
  whatsapp: {
    button: 'Send Enquiry via WhatsApp',
    note: 'This opens WhatsApp with your enquiry ready to send. It is an enquiry, not a confirmed booking — the lodge will confirm availability and rates with you directly.',
    success: 'Your enquiry is ready in WhatsApp. Press send there to deliver it to the lodge.',
  },
  email: {
    button: 'Send Enquiry by Email',
    note: 'This opens your email app with your enquiry ready to send. It is an enquiry, not a confirmed booking — the lodge will confirm availability and rates with you directly.',
    success: 'Your email is ready. Press send in your email app to deliver your enquiry to the lodge.',
  },
  endpoint: {
    button: 'Send Enquiry',
    note: 'This is an enquiry, not a confirmed booking — the lodge will confirm availability and rates with you directly.',
    success: 'Thank you — your enquiry has been sent. The lodge will be in touch.',
  },
}[site.forms.mode] ?? {
  button: 'Send Enquiry',
  note: '',
  success: 'Thank you.',
};
