import { ArrowRight } from 'lucide-react';
import Section from '../ui/Section.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import Button from '../ui/Button.jsx';
import RoomCard from '../rooms/RoomCard.jsx';
import { home } from '../../data/home.js';
import { rooms } from '../../data/rooms.js';
import { publishable } from '../../lib/content.js';

const columns = {
  1: 'max-w-xl',
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-2 lg:grid-cols-3',
};

/** Homepage rooms preview. Rooms: src/data/rooms.js · copy: src/data/home.js → rooms */
export default function AccommodationPreview() {
  const { rooms: copy } = home;
  const list = publishable(rooms).slice(0, copy.previewCount);
  if (list.length === 0) return null;

  return (
    <Section tone="white" id="accommodation">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} text={copy.text} />
        <Button to={copy.cta.to} variant="outline" icon={ArrowRight} className="self-start md:self-auto">
          {copy.cta.label}
        </Button>
      </div>

      <div className={`mt-12 grid gap-6 lg:gap-8 ${columns[Math.min(list.length, 3)]}`}>
        {list.map((room, i) => (
          <RoomCard key={room.id} room={room} delay={i * 80} />
        ))}
      </div>
    </Section>
  );
}
