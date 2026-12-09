import { images } from './images.js';

/**
 * DINING — content for the homepage dining section and the Dining page.
 * Items with `placeholder: true` must be replaced with real menu / service
 * information. No menus, prices or opening hours have been invented.
 */
export const dining = {
  /** Homepage section */
  home: {
    eyebrow: 'Dining',
    title: 'Good food, shared at an unhurried pace',
    text: 'Dining at Motsamai Guest Lodge is about good, honest food served without fuss. Our kitchen focuses on hearty, freshly prepared meals made to feel like a welcome home. After a long day of travel or a full day of meetings, you can sit down in a calm, comfortable setting and enjoy a meal at your own pace.',
    image: images.dining1,
    secondaryImage: images.dining2,
    cta: { label: 'Explore Dining', to: '/dining' },
  },

  /** Dining page */
  page: {
    intro: {
      eyebrow: 'The Restaurant',
      title: 'A table you’ll want to linger at',
      paragraphs: [
  'Dining at Motsamai Guest Lodge is about good, honest food served without fuss. Our kitchen focuses on hearty, freshly prepared meals made to feel like a welcome home. After a long day of travel or a full day of meetings, you can sit down in a calm, comfortable setting and enjoy a meal at your own pace.',
  'Breakfast is served from 06:30 to 09:00, and lunch and dinner from 12:00 to 21:00. Our restaurant is open to non-residents as well as lodge guests. To reserve a table or ask about group meals, message us on WhatsApp or call us. We recommend booking ahead for groups.',
],
      image: images.dining1,
    },
    highlightsTitle: 'What’s on offer',
    highlights: [
      {
        icon: 'coffee',
        title: 'Breakfast',
        text: 'Describe the breakfast offering and serving times.',
        placeholder: false,
      },
      {
        icon: 'dining',
        title: 'Lunch & Dinner',
        text: 'Describe the lunch and dinner offering, signature dishes and serving times.',
        placeholder: false,
      },
      {
        icon: 'users',
        title: 'Groups & Catering',
        text: 'Describe catering for groups, conferences and special occasions.',
        placeholder: false,
      },
    ],
    gallery: [images.dining3, images.dining2, images.dining1],
    cta: {
      title: 'Reserve a table or ask about catering',
      text: 'Message the lodge directly to ask about the menu, group meals or special requests.',
      whatsappMessage: 'Hello Motsamai Guest Lodge, I would like to ask about dining.',
    },
  },
};
