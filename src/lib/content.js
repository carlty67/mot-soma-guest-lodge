import { site } from '../data/site.js';

/**
 * Items flagged `placeholder: true` in the data files are only shown while
 * site.showDraftMarkers is true. At launch they disappear, so unverified
 * rooms, facilities or reviews can never go live by accident.
 */
export const publishable = (items = []) => items.filter((item) => !item.placeholder || site.showDraftMarkers);
