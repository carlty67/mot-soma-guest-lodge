import { images } from './images.js';

/**
 * GALLERY — add, remove or reorder photos here.
 * `category` must match one of the names in `galleryCategories`.
 * The first `homePreviewCount` items appear on the homepage.
 * Images come from src/data/images.js (so width/height are always known).
 */
export const galleryCategories = ['Rooms', 'Dining', 'Grounds', 'Events'];

export const homePreviewCount = 6;

export const galleryItems = [
  { id: 'g1', image: images.gallery01, category: 'Grounds', caption: 'Placeholder — the grounds' },
  { id: 'g2', image: images.gallery02, category: 'Rooms', caption: 'Placeholder — a guest room' },
  { id: 'g3', image: images.gallery03, category: 'Dining', caption: 'Placeholder — dining' },
  { id: 'g4', image: images.gallery04, category: 'Events', caption: 'Placeholder — event space' },
  { id: 'g5', image: images.gallery05, category: 'Grounds', caption: 'Placeholder — the grounds' },
  { id: 'g6', image: images.gallery06, category: 'Rooms', caption: 'Placeholder — a guest room' },
  { id: 'g7', image: images.gallery07, category: 'Dining', caption: 'Placeholder — dining' },
  { id: 'g8', image: images.gallery08, category: 'Grounds', caption: 'Placeholder — the grounds' },
  { id: 'g9', image: images.gallery09, category: 'Rooms', caption: 'Placeholder — a guest room' },
];
