import { images } from './images.js';

/**
 * HOMEPAGE COPY — headlines, intro text and section headings for the homepage.
 * (Rooms, facilities, gallery, testimonials etc. live in their own data files.)
 */
export const home = {
  hero: {
    eyebrow: 'Home of the Traveller · Bulawayo',
    titleLine1: 'A Place to Unwind.',
    titleLine2: 'A Place to Belong.',
    text: 'Motsamai Guest Lodge welcomes you to the tranquil Malindela neighbourhood of Bulawayo — a warm, comfortable base for travellers, business guests and families.',
    image: images.hero,
    primaryCta: { label: 'Explore Accommodation', to: '/accommodation' },
    secondaryCta: { label: 'Enquire About Your Stay', to: '/contact#enquire' },
    /** The slim strip along the bottom of the hero */
    highlights: [
      { icon: 'pin', label: 'Malindela, Bulawayo' },
      { icon: 'home', label: 'Home of the Traveller' },
      { icon: 'message', label: 'Enquire by WhatsApp' },
    ],
  },

  introduction: {
    eyebrow: 'Welcome',
    title: 'Welcome to Motsamai Guest Lodge',
    paragraphs: [
      'Tucked away in the tranquil Malindela neighbourhood of Bulawayo, Motsamai Guest Lodge has long been known as the Home of the Traveller — a quiet place to rest, recharge and feel looked after.',
      'Whether you are in the city for business, visiting family or exploring Zimbabwe’s second city, our rooms, our dining and our hospitality are here to make your stay easy and welcoming.',
    ],
    image: images.intro,
    cta: { label: 'Our Story', to: '/about' },
  },

  rooms: {
    eyebrow: 'Accommodation',
    title: 'Rest easy, stay comfortably',
    text: 'Choose the room that suits your visit. Contact us for current rates and availability.',
    previewCount: 3,
    cta: { label: 'View All Accommodation', to: '/accommodation' },
  },

  facilities: {
    eyebrow: 'Facilities & Amenities',
    title: 'Everything you need for a comfortable stay',
    text: 'The details that make a stay simpler, from the moment you arrive.',
  },

  gallery: {
    eyebrow: 'Gallery',
    title: 'A glimpse of the lodge',
    cta: { label: 'View Full Gallery', to: '/gallery' },
  },

  testimonials: {
    eyebrow: 'Guest Voices',
    title: 'What guests say',
  },

  location: {
    eyebrow: 'Find Us',
    title: 'Visit us in Malindela, Bulawayo',
    text: 'We are in a quiet residential neighbourhood of Bulawayo — peaceful, and within easy reach of the city.',
  },
};
