import { images } from './images.js';

/**
 * CONFERENCES & EVENTS — content for the homepage section and the page.
 * Capacities, equipment and catering are NOT stated anywhere: add only what
 * the lodge can genuinely provide, then remove `placeholder: true`.
 */
export const conferences = {
  /** Homepage section */
  home: {
    eyebrow: 'Conferences & Events',
    title: 'A calm, central setting for meetings and gatherings',
    text: 'Replace this with a short paragraph about the lodge’s conference and event facilities: the kinds of events hosted, the setting, and why teams and hosts choose Motsamai.',
    images: [images.conference1, images.conference2],
    cta: { label: 'Enquire About Events', to: '/conferences-events#enquire' },
  },

  /** Conferences & Events page */
  page: {
    intro: {
      eyebrow: 'Meetings & Gatherings',
      title: 'Space to meet, think and celebrate',
      paragraphs: [
        'Replace this with an introduction to the conference and event spaces at Motsamai Guest Lodge — the setting, the atmosphere and how the team supports your event.',
        'Add a second paragraph about practical matters: how groups book, whether accommodation and catering can be combined, and how far ahead to enquire.',
      ],
      image: images.conference1,
    },

    eventTypesTitle: 'Events we can host',
    eventTypes: [
      {
        icon: 'briefcase',
        title: 'Business meetings',
        text: 'Describe meeting formats, group sizes and facilities.',
        placeholder: true,
      },
      {
        icon: 'presentation',
        title: 'Workshops & training',
        text: 'Describe training or workshop set-ups and equipment.',
        placeholder: true,
      },
      {
        icon: 'sparkles',
        title: 'Private functions',
        text: 'Describe the type of private gatherings and celebrations you welcome.',
        placeholder: true,
      },
    ],

    /** Practical details — fill in real figures, leave blank to hide a row */
    detailsTitle: 'Venue details',
    details: [
      { label: 'Capacity', value: '', placeholder: true },
      { label: 'Equipment', value: '', placeholder: true },
      { label: 'Catering', value: '', placeholder: true },
    ],

    gallery: [images.conference1, images.conference2],
  },
};
