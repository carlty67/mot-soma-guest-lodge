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
    text: 'Replace this with a short paragraph about the restaurant: the style of cooking, local ingredients, who it welcomes (guests, walk-ins, groups) and the atmosphere in the dining room or on the terrace.',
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
        'Replace this with a welcoming introduction to dining at Motsamai Guest Lodge — the kitchen’s approach, the setting, and what guests can look forward to after a day of travel or meetings.',
        'Use a second paragraph for practical information that guests ask about: meal times, whether non-residents are welcome, and how to reserve a table.',
      ],
      image: images.dining1,
    },
    highlightsTitle: 'What’s on offer',
    highlights: [
      {
        icon: 'coffee',
        title: 'Breakfast',
        text: 'Describe the breakfast offering and serving times.',
        placeholder: true,
      },
      {
        icon: 'dining',
        title: 'Lunch & Dinner',
        text: 'Describe the lunch and dinner offering, signature dishes and serving times.',
        placeholder: true,
      },
      {
        icon: 'users',
        title: 'Groups & Catering',
        text: 'Describe catering for groups, conferences and special occasions.',
        placeholder: true,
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
