/**
 * SITE CONFIG — business details used across the whole website.
 * Change a value here and it updates in the header, footer, forms, SEO and
 * WhatsApp links everywhere.
 */

export const site = {
  name: 'Motsamai Guest Lodge',
  shortName: 'Motsamai',
  tagline: 'Home of the Traveller',

  /** Your live domain, no trailing slash. Used for canonical URLs. */
  url: 'https://www.motsamai.com',

  /**
   * Draft markers: while `true`, any item flagged `placeholder: true` in the
   * data files (rooms, facilities, testimonials …) is shown with a small
   * "Placeholder" tag so nothing unverified looks final.
   *
   * ⚠ Set to `false` before launch. Items still flagged `placeholder: true`
   * are then HIDDEN from visitors, so unconfirmed claims never go live.
   */
  showDraftMarkers: true,

  /**
   * Logo. By default a vector recreation of the gold spiral mark is drawn.
   * To use the official logo file, drop it in /public/images/ and set:
   *   src: '/images/motsamai-logo.svg'   (a horizontal logo incl. wordmark)
   */
  logo: { src: null, alt: 'Motsamai Guest Lodge' },

  /**
   * Address. Taken from public travel listings — please confirm.
   */
  address: {
    line1: '17 Tennyson Avenue',
    area: 'Malindela',
    city: 'Bulawayo',
    country: 'Zimbabwe',
  },

  /**
   * Contact details. ⚠ PLACEHOLDERS — replace with the lodge's real numbers.
   * `whatsappNumber` must be digits only, with country code, no "+" or spaces
   * (Zimbabwe = 263, so 0771 234 567 becomes 263771234567).
   * Set `isPlaceholder` to false once you've entered real details.
   */
  contact: {
    isPlaceholder: true,
    phone: '+263 00 000 0000',
    email: 'reservations@your-domain.example',
    whatsappNumber: '263000000000',
    whatsappDisplay: '+263 00 000 0000',
  },

  /** Opening line used when someone taps any WhatsApp button */
  whatsappGreeting: 'Hello Motsamai Guest Lodge, I would like to make an enquiry.',

  /**
   * Social links. Leave `url` empty until you have the page.
   * icon: 'facebook' | 'instagram'
   * Empty links are hidden at launch (visible as "to add" while drafting).
   */
  social: [
    { name: 'Facebook', icon: 'facebook', url: '' },
    { name: 'Instagram', icon: 'instagram', url: '' },
  ],

  /**
   * Google Maps. The embed works without an API key. To use an exact pin,
   * open Google Maps → Share → Embed a map, and paste the iframe `src` into
   * `embedUrl`. `linkUrl` is the "Open in Google Maps" button.
   */
  map: {
    query: '17 Tennyson Avenue, Malindela, Bulawayo, Zimbabwe',
    embedUrl: '',
    linkUrl: '',
  },

  /**
   * What happens when a booking-enquiry or contact form is submitted.
   *   'whatsapp' : opens WhatsApp with the enquiry pre-written   (default)
   *   'email'    : opens the visitor's email app with the enquiry pre-written
   *   'endpoint' : POSTs JSON to `endpoint` (Formspree, Netlify, your own API…)
   * See src/lib/submit.js for the details of each mode.
   */
  forms: {
    mode: 'whatsapp',
    endpoint: '',
  },
};

/* ---------- derived helpers (no need to edit below) ---------- */

export const addressLine = [site.address.line1, site.address.area, site.address.city, site.address.country]
  .filter(Boolean)
  .join(', ');

export const phoneHref = `tel:${site.contact.phone.replace(/[^\d+]/g, '')}`;
export const emailHref = `mailto:${site.contact.email}`;

export const mapEmbedUrl =
  site.map.embedUrl || `https://www.google.com/maps?q=${encodeURIComponent(site.map.query)}&output=embed`;
export const mapLinkUrl =
  site.map.linkUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.map.query)}`;
