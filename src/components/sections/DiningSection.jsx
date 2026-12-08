import { ArrowRight } from 'lucide-react';
import Section from '../ui/Section.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import Img from '../ui/Img.jsx';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';
import { dining } from '../../data/dining.js';

/** Homepage dining feature. Copy and images: src/data/dining.js → home */
export default function DiningSection() {
  const d = dining.home;

  return (
    <Section tone="ivory" id="dining" className="overflow-x-clip">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow={d.eyebrow} title={d.title} />
          <Reveal delay={80}>
            <p className="mt-6 text-lg text-charcoal/80">{d.text}</p>
            <Button to={d.cta.to} icon={ArrowRight} className="mt-8">
              {d.cta.label}
            </Button>
          </Reveal>
        </div>

        <Reveal className="relative pb-10 lg:col-span-7 lg:col-start-6 lg:pb-14">
          <Img image={d.image} ratio="4 / 3" sizes="(min-width: 1024px) 55vw, 100vw" />
          <Img
            image={d.secondaryImage}
            ratio="1 / 1"
            sizes="(min-width: 1024px) 22vw, 40vw"
            className="absolute bottom-0 left-3 w-2/5 border-[6px] border-ivory shadow-xl shadow-charcoal/10 sm:-left-6 lg:-left-12 lg:w-[34%]"
          />
        </Reveal>
      </div>
    </Section>
  );
}
