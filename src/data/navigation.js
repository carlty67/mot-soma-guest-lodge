/**
 * NAVIGATION — add, remove or reorder pages here. The header, mobile menu
 * and footer all read from this list.
 *
 * (Adding a brand-new page also needs a <Route> in src/App.jsx.)
 */
export const mainNav = [
  { label: 'Home', to: '/' },
  { label: 'Accommodation', to: '/accommodation' },
  { label: 'Dining', to: '/dining' },
  { label: 'Conferences & Events', shortLabel: 'Conferences', to: '/conferences-events' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About Us', shortLabel: 'About', to: '/about' },
  { label: 'Contact Us', shortLabel: 'Contact', to: '/contact' },
];

/** The prominent button in the header */
export const headerCta = { label: 'Enquire Now', to: '/contact#enquire' };
