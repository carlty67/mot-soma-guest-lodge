import { images } from './images.js';

/**
 * PAGE HEROES + SEO for every inner page.
 * `meta.title` and `meta.description` become the browser tab title and the
 * search-engine snippet — write them for people, keep descriptions < 160 chars.
 */
export const pages = {
  home: {
    meta: {
      title: 'Motsamai Guest Lodge | Home of the Traveller, Bulawayo',
      description:
        'Motsamai Guest Lodge — Home of the Traveller. Comfortable guest accommodation, dining and conference facilities in the tranquil Malindela neighbourhood of Bulawayo, Zimbabwe.',
    },
  },
  accommodation: {
    meta: {
      title: 'Accommodation',
      description:
        'Browse guest accommodation at Motsamai Guest Lodge in Malindela, Bulawayo. Send an enquiry for rates and availability.',
    },
    hero: {
      eyebrow: 'Accommodation',
      title: 'Rooms made for rest',
      text: 'Comfortable, welcoming accommodation in a quiet corner of Bulawayo.',
      image: images.room1,
    },
    listing: {
      eyebrow: 'Our rooms',
      title: 'Find the room that suits your stay',
      text: 'Rates and availability are confirmed by the lodge when you enquire — send us your dates and we’ll come back to you.',
    },
    enquiry: {
      eyebrow: 'Enquire',
      title: 'Enquire about your stay',
      text: 'Tell us when you’d like to stay and which room interests you. Your enquiry is sent to the lodge, which will confirm availability and rates directly with you.',
    },
  },
  dining: {
    meta: {
      title: 'Dining',
      description: 'Dining at Motsamai Guest Lodge in Malindela, Bulawayo. Ask about meals, group catering and special occasions.',
    },
    hero: {
      eyebrow: 'Dining',
      title: 'From breakfast to a quiet dinner',
      text: 'Good food, a warm table and an easy pace.',
      image: images.dining1,
    },
  },
  conferences: {
    meta: {
      title: 'Conferences & Events',
      description:
        'Conference and event facilities at Motsamai Guest Lodge, Bulawayo. Enquire about meetings, workshops and private functions.',
    },
    hero: {
      eyebrow: 'Conferences & Events',
      title: 'A calm setting for the work that matters',
      text: 'Meetings, workshops and gatherings hosted with care.',
      image: images.conference1,
    },
    enquiry: {
      eyebrow: 'Enquire',
      title: 'Plan your event with us',
      text: 'Share a few details about your event and the lodge will respond with availability and options.',
    },
  },
  gallery: {
    meta: {
      title: 'Gallery',
      description: 'Photographs of Motsamai Guest Lodge — rooms, dining, grounds and event spaces in Bulawayo.',
    },
    hero: {
      eyebrow: 'Gallery',
      title: 'See the lodge',
      text: 'Rooms, dining, grounds and event spaces.',
      image: images.gallery01,
    },
  },
  about: {
    meta: {
      title: 'About Us',
      description: 'About Motsamai Guest Lodge — the Home of the Traveller in Malindela, Bulawayo, Zimbabwe.',
    },
    hero: {
      eyebrow: 'About Us',
      title: 'The Home of the Traveller',
      text: 'A welcoming lodge in the tranquil Malindela neighbourhood of Bulawayo.',
      image: images.about,
    },
  },
  contact: {
    meta: {
      title: 'Contact Us',
      description:
        'Contact Motsamai Guest Lodge in Malindela, Bulawayo. Send a booking enquiry or message, or chat on WhatsApp.',
    },
    hero: {
      eyebrow: 'Contact Us',
      title: 'Let’s plan your stay',
      text: 'Send an enquiry, message us on WhatsApp or find us on the map.',
      image: images.hero,
    },
  },
  notFound: {
    meta: { title: 'Page not found', description: 'The page you are looking for could not be found.' },
  },

  /** Closing call-to-action band shown at the bottom of inner pages */
  closingCta: {
    title: 'Ready to plan your stay?',
    text: 'Send us your dates and we’ll get back to you — or message us directly on WhatsApp.',
  },
};

/** About page body copy */
export const about = {
  story: {
    eyebrow: 'Our story',
    title: 'A quiet home for travellers',
    paragraphs: [
      'Motsamai Guest Lodge is known as the Home of the Traveller. Replace this paragraph with the lodge’s real story: who started it, when it opened, and what it set out to be.',
      'Use a second paragraph to describe the welcome guests can expect and what has kept travellers coming back — in the lodge’s own words.',
    ],
    image: images.about,
  },
  valuesTitle: 'What guests can expect',
  values: [
    {
      icon: 'heart',
      title: 'Warm hospitality',
      text: 'Describe the welcome and level of service guests receive.',
      placeholder: true,
    },
    {
      icon: 'leaf',
      title: 'Peace & quiet',
      text: 'Describe the calm of the Malindela setting.',
      placeholder: true,
    },
    {
      icon: 'shield',
      title: 'Comfort & care',
      text: 'Describe the comfort, cleanliness and attention to detail.',
      placeholder: true,
    },
  ],
  location: {
    eyebrow: 'Location',
    title: 'In the heart of Malindela',
    text: 'Motsamai Guest Lodge sits in the tranquil Malindela neighbourhood of Bulawayo, a quiet residential area within reach of the city. Add directions, distance to the city centre and the airport, and any landmarks that help guests find you.',
    nearbyTitle: 'Nearby',
    /** Please verify these before launch */
    nearby: ['Hillside Dams Conservation', 'The Nesbitt Castle', 'Zimbabwe International Trade Fair grounds'],
  },
};
