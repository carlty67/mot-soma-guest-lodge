import Hero from '../components/sections/Hero.jsx';
import Introduction from '../components/sections/Introduction.jsx';
import AccommodationPreview from '../components/sections/AccommodationPreview.jsx';
import Facilities from '../components/sections/Facilities.jsx';
import DiningSection from '../components/sections/DiningSection.jsx';
import ConferencesSection from '../components/sections/ConferencesSection.jsx';
import GalleryPreview from '../components/sections/GalleryPreview.jsx';
import Testimonials from '../components/sections/Testimonials.jsx';
import LocationContact from '../components/sections/LocationContact.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { pages } from '../data/pages.js';

/** Homepage — sections run top to bottom; reorder or remove any of them here. */
export default function Home() {
  usePageMeta(pages.home.meta);

  return (
    <>
      <Hero />
      <Introduction />
      <AccommodationPreview />
      <Facilities />
      <DiningSection />
      <ConferencesSection />
      <GalleryPreview />
      <Testimonials />
      <LocationContact />
    </>
  );
}
