import { site } from '../../data/site.js';

/**
 * Small tag that marks unverified / sample content while the site is in draft.
 * Hidden automatically when site.showDraftMarkers is false.
 * Pass `always` for content that must stay labelled regardless (testimonials).
 */
export default function DraftBadge({ children = 'Placeholder', always = false, onDark = false, className = '' }) {
  if (!always && !site.showDraftMarkers) return null;
  return (
    <span
      className={`inline-block rounded-sm border px-2 py-0.5 align-middle text-[0.62rem] font-bold uppercase tracking-[0.14em] ${
        onDark ? 'border-gold/70 text-gold' : 'border-gold-deep/60 text-gold-deep'
      } ${className}`}
    >
      {children}
    </span>
  );
}
