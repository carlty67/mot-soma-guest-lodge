import Section from '../ui/Section.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import Img from '../ui/Img.jsx';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';
import { ArrowRight } from 'lucide-react';
import { home } from '../../data/home.js';

/** Two-column welcome: photograph + text. Copy: src/data/home.js → introduction */
export default function Introduction() {
  const { introduction: intro } = home;

  return (
    <Section tone="ivory" className="overflow-x-clip">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <div aria-hidden="true" className="absolute -bottom-4 -left-4 hidden h-full w-full border border-gold sm:block" />
          <Img image={intro.image} ratio="4 / 5" sizes="(min-width: 1024px) 40vw, 90vw" className="relative" />
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHeading eyebrow={intro.eyebrow} title={intro.title} />
          <Reveal delay={80} className="mt-6 space-y-5 text-lg text-charcoal/80">
            {intro.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="pt-4">
              <Button to={intro.cta.to} variant="outline" icon={ArrowRight}>
                {intro.cta.label}
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
