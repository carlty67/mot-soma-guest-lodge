import { MapPin } from 'lucide-react';
import PageHero from '../components/ui/PageHero.jsx';
import Section from '../components/ui/Section.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Img from '../components/ui/Img.jsx';
import Button from '../components/ui/Button.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import DraftBadge from '../components/ui/DraftBadge.jsx';
import ClosingCta from '../components/sections/ClosingCta.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { about, pages } from '../data/pages.js';
import { mapLinkUrl } from '../data/site.js';
import { publishable } from '../lib/content.js';
import { getIcon } from '../lib/icons.js';

/** About page. Copy: src/data/pages.js → about */
export default function About() {
  const { meta, hero } = pages.about;
  usePageMeta(meta);
  const { story, valuesTitle, values, location } = about;
  const items = publishable(values);

  return (
    <>
      <PageHero {...hero} />

      <Section tone="ivory">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <Img image={story.image} ratio="4 / 3" sizes="(min-width: 1024px) 45vw, 100vw" />
          </Reveal>
          <div>
            <SectionHeading eyebrow={story.eyebrow} title={story.title} />
            <Reveal delay={80} className="mt-6 space-y-5 text-lg text-charcoal/80">
              {story.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
          </div>
        </div>
      </Section>

      {items.length > 0 && (
        <Section tone="charcoal">
          <SectionHeading title={valuesTitle} align="center" tone="charcoal" />
          <ul className="mt-12 grid gap-px bg-white/10 md:grid-cols-3">
            {items.map((item, i) => {
              const Icon = getIcon(item.icon);
              return (
                <Reveal as="li" key={item.title} delay={i * 80} className="bg-charcoal p-8 sm:p-10">
                  <Icon size={30} strokeWidth={1.5} className="text-gold" aria-hidden="true" />
                  <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <h3 className="text-2xl">{item.title}</h3>
                    {item.placeholder && <DraftBadge onDark>Placeholder</DraftBadge>}
                  </div>
                  <p className="mt-3 text-white/70">{item.text}</p>
                </Reveal>
              );
            })}
          </ul>
        </Section>
      )}

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow={location.eyebrow} title={location.title} text={location.text} />
            <Reveal delay={80}>
              <Button href={mapLinkUrl} variant="outline" icon={MapPin} className="mt-8">
                View on Google Maps
              </Button>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-5 lg:col-start-8">
            <h3 className="text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-charcoal/60">{location.nearbyTitle}</h3>
            <ul className="mt-5 divide-y divide-charcoal/12 border-y border-charcoal/12">
              {location.nearby.map((place) => (
                <li key={place} className="flex items-center gap-3 py-4">
                  <MapPin size={18} className="shrink-0 text-gold-deep" aria-hidden="true" />
                  {place}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <ClosingCta />
    </>
  );
}
