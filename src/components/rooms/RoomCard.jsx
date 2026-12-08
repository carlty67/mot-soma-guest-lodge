import { ArrowRight } from 'lucide-react';
import Img from '../ui/Img.jsx';
import Button from '../ui/Button.jsx';
import DraftBadge from '../ui/DraftBadge.jsx';
import Reveal from '../ui/Reveal.jsx';
import AmenityList from './AmenityList.jsx';

/** Compact room card used in the homepage preview. Data: src/data/rooms.js */
export default function RoomCard({ room, delay = 0 }) {
  return (
    <Reveal as="article" delay={delay} className="group flex flex-col bg-white">
      <Img
        image={room.image}
        ratio="css"
        className="aspect-[4/3] lg:aspect-[4/5]"
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h3 className="text-2xl">{room.name}</h3>
          {room.placeholder && <DraftBadge>Sample room</DraftBadge>}
        </div>
        {room.tagline && (
          <p className="mt-2 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-gold-deep">{room.tagline}</p>
        )}
        <p className="mt-4 text-charcoal/75">{room.summary ?? room.description}</p>
        <AmenityList items={room.amenities.slice(0, 4)} className="mt-5" />
        <div className="mt-auto pt-8">
          <Button to={`/accommodation#${room.id}`} variant="outline" icon={ArrowRight}>
            Explore Room
          </Button>
        </div>
      </div>
    </Reveal>
  );
}
