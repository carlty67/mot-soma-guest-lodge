import { MessageCircle } from 'lucide-react';
import PageHero from '../components/ui/PageHero.jsx';
import Section from '../components/ui/Section.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Button from '../components/ui/Button.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import RoomRow from '../components/rooms/RoomRow.jsx';
import BookingEnquiryForm from '../components/forms/BookingEnquiryForm.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { pages } from '../data/pages.js';
import { rooms } from '../data/rooms.js';
import { publishable } from '../lib/content.js';
import { whatsappLink } from '../lib/whatsapp.js';

/** Accommodation page. Rooms: src/data/rooms.js · copy: src/data/pages.js → accommodation */
export default function Accommodation() {
  const { meta, hero, listing, enquiry } = pages.accommodation;
  usePageMeta(meta);
  const list = publishable(rooms);

  return (
    <>
      <PageHero {...hero} />

      <Section tone="white">
        <SectionHeading eyebrow={listing.eyebrow} title={listing.title} text={listing.text} />
        {list.length > 0 ? (
          <div className="mt-16 space-y-20 md:space-y-28">
            {list.map((room, i) => (
              <RoomRow key={room.id} room={room} reverse={i % 2 === 1} />
            ))}
          </div>
        ) : (
          <p className="mt-12 max-w-xl text-lg text-charcoal/75">
            Our room details are being updated. Please send an enquiry below and we’ll tell you what’s available.
          </p>
        )}
      </Section>

      <Section tone="ivory" id="enquire">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={enquiry.eyebrow} title={enquiry.title} text={enquiry.text} />
            <Reveal delay={80} className="mt-8">
              <p className="mb-4 text-charcoal/75">Prefer to chat? Message the lodge directly.</p>
              <Button href={whatsappLink()} variant="olive" icon={MessageCircle}>
                WhatsApp Us
              </Button>
            </Reveal>
          </div>
          <Reveal className="border border-charcoal/12 bg-white p-6 sm:p-10 lg:col-span-8">
            <BookingEnquiryForm />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
