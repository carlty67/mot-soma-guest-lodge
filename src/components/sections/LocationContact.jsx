import { MapPin, MessageCircle } from 'lucide-react';
import Section from '../ui/Section.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';
import MapEmbed from '../ui/MapEmbed.jsx';
import ContactDetails from './ContactDetails.jsx';
import { home } from '../../data/home.js';
import { mapLinkUrl } from '../../data/site.js';
import { whatsappLink } from '../../lib/whatsapp.js';

/** Homepage location + contact block with map and WhatsApp. Copy: src/data/home.js → location */
export default function LocationContact() {
  const { location: copy } = home;

  return (
    <Section tone="charcoal" id="location">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading eyebrow={copy.eyebrow} title={copy.title} text={copy.text} tone="charcoal" />
          <Reveal delay={80}>
            <ContactDetails onDark className="mt-10" />
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href={whatsappLink()} icon={MessageCircle}>
                WhatsApp Enquiry
              </Button>
              <Button href={mapLinkUrl} variant="secondary" icon={MapPin}>
                Get Directions
              </Button>
            </div>
          </Reveal>
        </div>
        <Reveal delay={120}>
          <MapEmbed className="h-full" />
        </Reveal>
      </div>
    </Section>
  );
}
