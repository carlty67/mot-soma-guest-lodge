import { site } from '../data/site.js';

/** Build a wa.me link, optionally with a pre-written message. */
export function whatsappLink(message = site.whatsappGreeting) {
  const number = site.contact.whatsappNumber.replace(/\D/g, '');
  const text = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${number}${text}`;
}

/** "2026-12-20" -> "Sun, 20 Dec 2026" (parsed as a local date, so no timezone drift) */
export function formatDate(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

const line = (label, value) => (value ? `${label}: ${value}` : null);

/** Turns form values into a readable message for WhatsApp / email / endpoint. */
export function buildMessage(kind, v) {
  if (kind === 'booking') {
    return {
      subject: `Booking enquiry from ${v.name}`,
      body: [
        'Hello Motsamai Guest Lodge, I would like to enquire about a stay.',
        '',
        line('Name', v.name),
        line('Check-in', formatDate(v.checkIn)),
        line('Check-out', formatDate(v.checkOut)),
        line('Guests', v.guests),
        line('Room preference', v.room),
        line('Contact', v.contact),
        line('Message', v.message),
      ]
        .filter((l) => l !== null)
        .join('\n'),
    };
  }

  const isEvent = kind === 'event';
  return {
    subject: isEvent ? `Event enquiry from ${v.name}` : `Website message from ${v.name}`,
    body: [
      isEvent
        ? 'Hello Motsamai Guest Lodge, I would like to enquire about hosting an event.'
        : 'Hello Motsamai Guest Lodge,',
      '',
      line('Name', v.name),
      line('Email', v.email),
      line('Phone', v.phone),
      isEvent ? line('Event type', v.eventType) : null,
      isEvent ? line('Event date', formatDate(v.eventDate)) : null,
      isEvent ? line('Expected guests', v.attendees) : null,
      line('Message', v.message),
    ]
      .filter((l) => l !== null)
      .join('\n'),
  };
}
