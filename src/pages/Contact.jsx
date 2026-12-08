import { MessageCircle } from 'lucide-react';
import PageHero from '../components/ui/PageHero.jsx';
import Section from '../components/ui/Section.jsx';
import Button from '../components/ui/Button.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import MapEmbed from '../components/ui/MapEmbed.jsx';
import ContactDetails from '../components/sections/ContactDetails.jsx';
import EnquiryPanel from '../components/forms/EnquiryPanel.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { pages } from '../data/pages.js';
import { whatsappLink } from '../lib/whatsapp.js';

/** Contact page: details, map, WhatsApp and the two enquiry forms. */
export default function Contact() {
  const { meta, hero } = pages.contact;
  usePageMeta(meta);

  return (
    <>
      <PageHero {...hero} />

      <Section tone="ivory">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal id="enquire" className="border border-charcoal/12 bg-white p-6 sm:p-10 lg:order-2 lg:col-span-7">
            <h2 className="mb-6 text-3xl">How can we help?</h2>
            <EnquiryPanel />
          </Reveal>

          <div className="lg:order-1 lg:col-span-5">
            <Reveal>
              <h2 className="mb-8 text-3xl">Get in touch</h2>
              <ContactDetails />
              <Button href={whatsappLink()} variant="olive" icon={MessageCircle} className="mt-9">
                Chat on WhatsApp
              </Button>
            </Reveal>
            <Reveal delay={100} className="mt-12">
              <MapEmbed />
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
