import { ArrowRight } from 'lucide-react';
import Section from '../ui/Section.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import Img from '../ui/Img.jsx';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';
import { conferences } from '../../data/conferences.js';

/** Homepage conferences & events feature. Copy and images: src/data/conferences.js → home */
export default function ConferencesSection() {
  const c = conferences.home;
  const [large, small] = c.images;

  return (
    <Section tone="olive" id="conferences">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <Reveal className="grid grid-cols-5 items-end gap-3 sm:gap-5 lg:col-span-7">
          <Img image={large} ratio="4 / 5" sizes="(min-width: 1024px) 35vw, 60vw" className="col-span-3" />
          <Img image={small} ratio="3 / 4" sizes="(min-width: 1024px) 22vw, 40vw" className="col-span-2 mb-10" />
        </Reveal>

        <div className="lg:col-span-5">
          <SectionHeading eyebrow={c.eyebrow} title={c.title} tone="olive" />
          <Reveal delay={80}>
            <p className="mt-6 text-lg text-white/90">{c.text}</p>
            <Button to={c.cta.to} icon={ArrowRight} className="mt-8">
              {c.cta.label}
            </Button>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
