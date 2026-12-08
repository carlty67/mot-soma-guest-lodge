import { Quote } from 'lucide-react';
import Section from '../ui/Section.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import Reveal from '../ui/Reveal.jsx';
import DraftBadge from '../ui/DraftBadge.jsx';
import { home } from '../../data/home.js';
import { testimonials } from '../../data/testimonials.js';
import { publishable } from '../../lib/content.js';

/**
 * Guest testimonials. Entries: src/data/testimonials.js.
 * Placeholder entries are ALWAYS labelled, and hidden at launch.
 */
export default function Testimonials() {
  const { testimonials: copy } = home;
  const list = publishable(testimonials);
  if (list.length === 0) return null;

  return (
    <Section tone="ivory" id="testimonials">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} align="center" />
      <ul className="mt-14 grid gap-6 md:grid-cols-3">
        {list.map((t, i) => (
          <Reveal as="li" key={`${t.name}-${i}`} delay={i * 80} className="flex flex-col border border-charcoal/12 bg-white p-8 sm:p-9">
            <Quote size={28} className="text-gold-deep" aria-hidden="true" />
            {t.placeholder && (
              <DraftBadge always className="mt-5 self-start">
                Placeholder testimonial
              </DraftBadge>
            )}
            <blockquote className="mt-5 flex-1 font-display text-xl leading-snug">{t.quote}</blockquote>
            <footer className="mt-7 border-t border-charcoal/12 pt-5">
              <p className="font-semibold">{t.name}</p>
              <p className="text-sm text-charcoal/60">{t.detail}</p>
            </footer>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
