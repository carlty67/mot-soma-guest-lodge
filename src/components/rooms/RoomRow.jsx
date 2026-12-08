import { MessageCircle } from 'lucide-react';
import Img from '../ui/Img.jsx';
import Button from '../ui/Button.jsx';
import DraftBadge from '../ui/DraftBadge.jsx';
import Reveal from '../ui/Reveal.jsx';
import AmenityList from './AmenityList.jsx';
import { whatsappLink } from '../../lib/whatsapp.js';

const factLabels = { sleeps: 'Sleeps', bed: 'Bed', size: 'Size' };

/** Large, photo-led room listing for the Accommodation page. Data: src/data/rooms.js */
export default function RoomRow({ room, reverse = false }) {
  const facts = Object.entries(room.facts ?? {}).filter(([, value]) => value);
  const paragraphs = room.description.split(/\n\s*\n/);

  return (
    <article id={room.id} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
      <Reveal className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
        <Img image={room.image} ratio="4 / 3" sizes="(min-width: 1024px) 58vw, 100vw" />
      </Reveal>

      <Reveal className={`lg:col-span-5 ${reverse ? 'lg:order-1' : ''}`} delay={80}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h2 className="text-3xl sm:text-4xl">{room.name}</h2>
          {room.placeholder && <DraftBadge>Sample room</DraftBadge>}
        </div>
        {room.tagline && (
          <p className="mt-3 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-gold-deep">{room.tagline}</p>
        )}

        <div className="mt-5 space-y-4 text-charcoal/80">
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        {facts.length > 0 && (
          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-y border-charcoal/15 py-4">
            {facts.map(([key, value]) => (
              <div key={key}>
                <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-charcoal/55">
                  {factLabels[key] ?? key}
                </dt>
                <dd className="font-display text-lg">{value}</dd>
              </div>
            ))}
          </dl>
        )}

        <h3 className="mb-3 mt-7 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-charcoal/60">Amenities</h3>
        <AmenityList items={room.amenities} />

        <p className="mt-6 font-display text-xl">{room.priceNote || 'Rates on request'}</p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button to={`/accommodation?room=${room.id}#enquire`}>Enquire About This Room</Button>
          <Button
            href={whatsappLink(`Hello Motsamai Guest Lodge, I would like to ask about the ${room.name}.`)}
            variant="outline"
            icon={MessageCircle}
          >
            WhatsApp
          </Button>
        </div>
      </Reveal>
    </article>
  );
}
