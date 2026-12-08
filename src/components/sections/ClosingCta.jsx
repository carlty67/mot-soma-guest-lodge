import { MessageCircle } from 'lucide-react';
import Section from '../ui/Section.jsx';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';
import { pages } from '../../data/pages.js';
import { whatsappLink } from '../../lib/whatsapp.js';

/** Closing call-to-action band for inner pages. Copy: src/data/pages.js (closingCta). */
export default function ClosingCta({ whatsappMessage }) {
  const { title, text } = pages.closingCta;
  return (
    <Section tone="charcoal" className="py-16 md:py-20">
      <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <h2 className="text-3xl sm:text-4xl">{title}</h2>
        <p className="mt-4 text-lg text-white/80">{text}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button to="/contact#enquire">Enquire Now</Button>
          <Button href={whatsappLink(whatsappMessage)} variant="secondary" icon={MessageCircle}>
            WhatsApp Us
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
