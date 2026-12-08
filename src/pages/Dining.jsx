import PageHero from '../components/ui/PageHero.jsx';
import Section from '../components/ui/Section.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Img from '../components/ui/Img.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import DraftBadge from '../components/ui/DraftBadge.jsx';
import ClosingCta from '../components/sections/ClosingCta.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { dining } from '../data/dining.js';
import { pages } from '../data/pages.js';
import { publishable } from '../lib/content.js';
import { getIcon } from '../lib/icons.js';

/** Dining page. Content: src/data/dining.js → page · hero: src/data/pages.js → dining */
export default function Dining() {
  const { meta, hero } = pages.dining;
  usePageMeta(meta);
  const { intro, highlightsTitle, highlights, gallery, cta } = dining.page;
  const items = publishable(highlights);

  return (
    <>
      <PageHero {...hero} />

      <Section tone="ivory">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow={intro.eyebrow} title={intro.title} />
            <Reveal delay={80} className="mt-6 space-y-5 text-lg text-charcoal/80">
              {intro.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
          </div>
          <Reveal delay={120}>
            <Img image={intro.image} ratio="4 / 3" sizes="(min-width: 1024px) 45vw, 100vw" />
          </Reveal>
        </div>
      </Section>

      {items.length > 0 && (
        <Section tone="white">
          <SectionHeading title={highlightsTitle} align="center" />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {items.map((item, i) => {
              const Icon = getIcon(item.icon);
              return (
                <Reveal as="li" key={item.title} delay={i * 80} className="border border-charcoal/12 p-8">
                  <Icon size={30} strokeWidth={1.5} className="text-gold-deep" aria-hidden="true" />
                  <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <h3 className="text-2xl">{item.title}</h3>
                    {item.placeholder && <DraftBadge>Placeholder</DraftBadge>}
                  </div>
                  <p className="mt-3 text-charcoal/75">{item.text}</p>
                </Reveal>
              );
            })}
          </ul>
        </Section>
      )}

      <Section tone="ivory" className="py-16 md:py-20">
        <ul className="grid gap-4 sm:grid-cols-3 sm:gap-6">
          {gallery.map((image, i) => (
            <Reveal as="li" key={`${image.src}-${i}`} delay={i * 80}>
              <Img image={image} ratio="4 / 5" sizes="(min-width: 640px) 33vw, 100vw" />
            </Reveal>
          ))}
        </ul>
      </Section>

      <ClosingCta whatsappMessage={cta.whatsappMessage} />
    </>
  );
}
