import { ArrowRight } from 'lucide-react';
import Section from '../ui/Section.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import Button from '../ui/Button.jsx';
import Gallery from '../gallery/Gallery.jsx';
import { galleryItems, homePreviewCount } from '../../data/gallery.js';
import { home } from '../../data/home.js';

/** Homepage gallery teaser with lightbox. Photos: src/data/gallery.js */
export default function GalleryPreview() {
  const { gallery: copy } = home;

  return (
    <Section tone="white" id="gallery">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
        <Button to={copy.cta.to} variant="outline" icon={ArrowRight} className="self-start md:self-auto">
          {copy.cta.label}
        </Button>
      </div>
      <div className="mt-12">
        <Gallery items={galleryItems.slice(0, homePreviewCount)} />
      </div>
    </Section>
  );
}
