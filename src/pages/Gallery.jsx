import { useState } from 'react';
import PageHero from '../components/ui/PageHero.jsx';
import Section from '../components/ui/Section.jsx';
import Gallery from '../components/gallery/Gallery.jsx';
import ClosingCta from '../components/sections/ClosingCta.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { galleryCategories, galleryItems } from '../data/gallery.js';
import { pages } from '../data/pages.js';

/** Gallery page: category filter + masonry + lightbox. Photos: src/data/gallery.js */
export default function GalleryPage() {
  const { meta, hero } = pages.gallery;
  usePageMeta(meta);
  const [category, setCategory] = useState('All');

  const categories = ['All', ...galleryCategories.filter((c) => galleryItems.some((i) => i.category === c))];
  const items = category === 'All' ? galleryItems : galleryItems.filter((i) => i.category === category);

  return (
    <>
      <PageHero {...hero} />

      <Section tone="white">
        <div role="group" aria-label="Filter photos" className="mb-10 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={`rounded-sm border px-4 py-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.14em] transition-colors ${
                category === c
                  ? 'border-charcoal bg-charcoal text-white'
                  : 'border-charcoal/25 text-charcoal hover:border-charcoal'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        {/* key resets the lightbox state whenever the filter changes */}
        <Gallery key={category} items={items} />
      </Section>

      <ClosingCta />
    </>
  );
}
