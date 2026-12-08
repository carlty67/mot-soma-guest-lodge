import { images } from './images.js';

/**
 * ACCOMMODATION — add, remove or edit rooms here. The homepage preview and the
 * Accommodation page both read from this list.
 *
 * ⚠ These three entries are PLACEHOLDERS. No room names, prices or availability
 * have been invented. Replace them with the lodge's real room types, then set
 * `placeholder` to false (or delete the line) on each confirmed room.
 *
 * Fields:
 *   id          unique, URL-safe (used for links such as /accommodation#room-type-1)
 *   name        room name shown to visitors
 *   tagline     one short line under the name
 *   description paragraph(s) shown on the Accommodation page (use \n\n for a new paragraph)
 *   summary     shorter text for the homepage preview (falls back to description)
 *   image       an entry from src/data/images.js
 *   amenities   list of short strings
 *   facts       optional: { sleeps: '2 guests', bed: 'King bed', size: '25 m²' } — only shown if filled in
 *   priceNote   optional: e.g. 'From USD 00 per night'. If left empty, "Rates on request" is shown.
 *   placeholder true = hidden from visitors once site.showDraftMarkers is false
 */
export const rooms = [
  {
    id: 'room-type-1',
    name: 'Room Type One',
    tagline: 'Add a short, inviting line here',
    summary:
      'Replace this with a short description of the room: what makes it comfortable, who it suits, and what guests can expect.',
    description:
      'Replace this with a full description of the room. Mention the bed configuration, the space, the view, and the little details that make a stay comfortable.\n\nA second paragraph can cover who the room suits — business travellers, couples, families — and anything guests should know before they arrive.',
    image: images.room1,
    amenities: ['En-suite bathroom', 'Wi-Fi', 'DSTV', 'Secure parking'],
    facts: { sleeps: '', bed: '', size: '' },
    priceNote: '',
    placeholder: true,
  },
  {
    id: 'room-type-2',
    name: 'Room Type Two',
    tagline: 'Add a short, inviting line here',
    summary:
      'Replace this with a short description of the room: what makes it comfortable, who it suits, and what guests can expect.',
    description:
      'Replace this with a full description of the room. Mention the bed configuration, the space, the view, and the little details that make a stay comfortable.\n\nA second paragraph can cover who the room suits — business travellers, couples, families — and anything guests should know before they arrive.',
    image: images.room2,
    amenities: ['En-suite bathroom', 'Wi-Fi', 'DSTV', 'Secure parking'],
    facts: { sleeps: '', bed: '', size: '' },
    priceNote: '',
    placeholder: true,
  },
  {
    id: 'room-type-3',
    name: 'Room Type Three',
    tagline: 'Add a short, inviting line here',
    summary:
      'Replace this with a short description of the room: what makes it comfortable, who it suits, and what guests can expect.',
    description:
      'Replace this with a full description of the room. Mention the bed configuration, the space, the view, and the little details that make a stay comfortable.\n\nA second paragraph can cover who the room suits — business travellers, couples, families — and anything guests should know before they arrive.',
    image: images.room3,
    amenities: ['En-suite bathroom', 'Wi-Fi', 'DSTV', 'Secure parking'],
    facts: { sleeps: '', bed: '', size: '' },
    priceNote: '',
    placeholder: true,
  },
];
