import { MessageCircle } from 'lucide-react';
import PageHero from '../components/ui/PageHero.jsx';
import Section from '../components/ui/Section.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Img from '../components/ui/Img.jsx';
import Button from '../components/ui/Button.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import DraftBadge from '../components/ui/DraftBadge.jsx';
import ContactForm from '../components/forms/ContactForm.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { conferences } from '../data/conferences.js';
import { pages } from '../data/pages.js';
import { site } from '../data/site.js';
import { publishable } from '../lib/content.js';
import { getIcon } from '../lib/icons.js';
import { whatsappLink } from '../lib/whatsapp.js';

/** Conferences & Events page. Content: src/data/conferences.js → page */
export default function Conferences() {
  const { meta, hero, enquiry } = pages.conferences;
  usePageMeta(meta);
  const { intro, eventTypesTitle, eventTypes, detailsTitle, details, gallery } = conferences.page;
  const types = publishable(eventTypes);
  // Venue detail rows show while drafting, or once at least one has a real value
  const showDetails = details.some((d) => d.value) || site.showDraftMarkers;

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

      {types.length > 0 && (
        <Section tone="olive">
          <SectionHeading title={eventTypesTitle} align="center" tone="olive" />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {types.map((item, i) => {
              const Icon = getIcon(item.icon);
              return (
                <Reveal as="li" key={item.title} delay={i * 80} className="border border-white/25 p-8">
                  <Icon size={30} strokeWidth={1.5} className="text-ivory" aria-hidden="true" />
                  <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <h3 className="text-2xl">{item.title}</h3>
                    {item.placeholder && <DraftBadge onDark>Placeholder</DraftBadge>}
                  </div>
                  <p className="mt-3 text-white/85">{item.text}</p>
                </Reveal>
              );
            })}
          </ul>
        </Section>
      )}

      {(showDetails || gallery.length > 0) && (
        <Section tone="white">
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className="grid grid-cols-2 gap-4">
              {gallery.map((image, i) => (
                <Img key={`${image.src}-${i}`} image={image} ratio="4 / 5" sizes="(min-width: 1024px) 22vw, 45vw" />
              ))}
            </Reveal>
            {showDetails && (
              <div>
                <SectionHeading title={detailsTitle} />
                <Reveal as="dl" delay={80} className="mt-8 divide-y divide-charcoal/12 border-y border-charcoal/12">
                  {details.map((d) => (
                    <div key={d.label} className="grid gap-1 py-5 sm:grid-cols-3 sm:gap-6">
                      <dt className="text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-charcoal/60">{d.label}</dt>
                      <dd className="sm:col-span-2">
                        {d.value || <span className="text-charcoal/55">Add details in src/data/conferences.js</span>}{' '}
                        {d.placeholder && <DraftBadge>To confirm</DraftBadge>}
                      </dd>
                    </div>
                  ))}
                </Reveal>
              </div>
            )}
          </div>
        </Section>
      )}

      <Section tone="ivory" id="enquire">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={enquiry.eyebrow} title={enquiry.title} text={enquiry.text} />
            <Reveal delay={80} className="mt-8">
              <p className="mb-4 text-charcoal/75">Prefer to chat? Message the lodge directly.</p>
              <Button
                href={whatsappLink('Hello Motsamai Guest Lodge, I would like to enquire about hosting an event.')}
                variant="olive"
                icon={MessageCircle}
              >
                WhatsApp Us
              </Button>
            </Reveal>
          </div>
          <Reveal className="border border-charcoal/12 bg-white p-6 sm:p-10 lg:col-span-8">
            <ContactForm variant="event" />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
