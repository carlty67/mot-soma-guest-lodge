/**
 * IMAGE REGISTRY — every picture on the site is defined here, once.
 *
 * Right now each entry points at a clearly-labelled PLACEHOLDER in
 * /public/images/placeholders. They are NOT photographs of the lodge.
 *
 * To swap in real photography:
 *   1. Export your photo as WebP (and ideally a JPG fallback), ~1600px wide max.
 *      Put the files in /public/images/ (e.g. /public/images/hero.webp).
 *   2. Change `src` (and `webp`) below. Set `width` / `height` to the real pixel
 *      size so the browser can reserve space and avoid layout shift.
 *   3. Write a real description in `alt` (used by screen readers and SEO).
 *
 * Optional per-image fields:
 *   webp    : '/images/hero.webp'            -> served as <source type="image/webp">
 *   srcSet  : '/images/hero-800.webp 800w, /images/hero-1600.webp 1600w'
 *   full    : '/images/hero-large.jpg'       -> larger file used only in the lightbox
 *   position: 'center 30%'                   -> CSS object-position to control cropping
 */

const ph = (file) => `/images/placeholders/${file}.svg`;

export const images = {
  hero: { src: ph('hero'), width: 1600, height: 1000, alt: 'Placeholder: lodge exterior and gardens' },
  intro: { src: ph('intro'), width: 1000, height: 1250, alt: 'Placeholder: welcoming lodge interior' },

  room1: { src: ph('room-1'), width: 1200, height: 900, alt: 'Placeholder: bedroom' },
  room2: { src: ph('room-2'), width: 1200, height: 900, alt: 'Placeholder: bedroom' },
  room3: { src: ph('room-3'), width: 1200, height: 900, alt: 'Placeholder: bedroom' },

  dining1: { src: ph('dining-1'), width: 1200, height: 900, alt: 'Placeholder: restaurant dining' },
  dining2: { src: ph('dining-2'), width: 1000, height: 1000, alt: 'Placeholder: table setting' },
  dining3: { src: ph('dining-3'), width: 1200, height: 800, alt: 'Placeholder: prepared dishes' },

  conference1: { src: ph('conference-1'), width: 1200, height: 800, alt: 'Placeholder: conference room' },
  conference2: { src: ph('conference-2'), width: 1000, height: 1000, alt: 'Placeholder: event set-up' },

  about: { src: ph('about'), width: 1200, height: 900, alt: 'Placeholder: lodge grounds' },

  gallery01: { src: ph('gallery-01'), width: 1200, height: 800, alt: 'Placeholder: grounds' },
  gallery02: { src: ph('gallery-02'), width: 800, height: 1000, alt: 'Placeholder: guest room' },
  gallery03: { src: ph('gallery-03'), width: 1000, height: 1000, alt: 'Placeholder: dining' },
  gallery04: { src: ph('gallery-04'), width: 1200, height: 800, alt: 'Placeholder: events' },
  gallery05: { src: ph('gallery-05'), width: 800, height: 1100, alt: 'Placeholder: grounds' },
  gallery06: { src: ph('gallery-06'), width: 1200, height: 800, alt: 'Placeholder: guest room' },
  gallery07: { src: ph('gallery-07'), width: 800, height: 1000, alt: 'Placeholder: dining' },
  gallery08: { src: ph('gallery-08'), width: 1200, height: 900, alt: 'Placeholder: grounds' },
  gallery09: { src: ph('gallery-09'), width: 1000, height: 1000, alt: 'Placeholder: guest room' },
};
