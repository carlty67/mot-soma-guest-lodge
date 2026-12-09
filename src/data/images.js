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
  hero: { src: '/images/front.jpg', width: 1600, height: 1000, alt: 'The lodge garden at sunset' },
  intro: { src: '/images/intro.jpg', width: 1000, height: 1250, alt: 'Placeholder: welcoming lodge interior' },

  room1: { src: '/images/deluxe2.jpg', width: 1200, height: 900, alt: 'Placeholder: bedroom' },
  room2: { src: '/images/comfort.jpg', width: 1200, height: 900, alt: 'Placeholder: bedroom' },
  room3: { src: '/images/business.jpg', width: 1200, height: 900, alt: 'Placeholder: bedroom' },

  dining1: { src: '/images/dining2.jpeg', width: 1200, height: 900, alt: 'Placeholder: restaurant dining' },
  dining2: { src: '/images/dining.jpeg', width: 1000, height: 1000, alt: 'Placeholder: table setting' },
  dining3: { src: '/images/unnamed.jpg', width: 1200, height: 800, alt: 'Placeholder: prepared dishes' },

  conference1: { src: '/images/conference-1.jpg', width: 1200, height: 800, alt: 'Placeholder: conference room' },
  conference2: { src: '/images/conference-2.jpg', width: 1000, height: 1000, alt: 'Placeholder: event set-up' },

  about: { src: '/images/about.jpg', width: 1200, height: 900, alt: 'Placeholder: lodge grounds' },

  gallery01: { src: '/images/front3.jpg', width: 1200, height: 800, alt: 'Placeholder: grounds' },
  gallery02: { src: '/images/room4.jpg', width: 800, height: 1000, alt: 'Placeholder: guest room' },
  gallery03: { src: '/images/dining.jpeg', width: 1000, height: 1000, alt: 'Placeholder: dining' },
  gallery04: { src: '/images/images.jpeg', width: 1200, height: 800, alt: 'Placeholder: events' },
  gallery05: { src: '/images/exterior.jpeg', width: 800, height: 1100, alt: 'Placeholder: grounds' },
  gallery06: { src: '/images/room3.jpg', width: 1200, height: 800, alt: 'Placeholder: guest room' },
  gallery07: { src: '/images/dining2.jpeg', width: 800, height: 1000, alt: 'Placeholder: dining' },
  gallery08: { src: '/images/grounds.jpeg', width: 1200, height: 900, alt: 'Placeholder: grounds' },
  gallery09: { src: '/images/room2.jpg', width: 1000, height: 1000, alt: 'Placeholder: guest room' },
  gallery00: { src: '/images/gsllery.jpeg', width: 1000, height: 1000, alt: 'Placeholder: grounds' },
};
