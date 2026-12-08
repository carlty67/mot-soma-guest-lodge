import Section from '../ui/Section.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import Reveal from '../ui/Reveal.jsx';
import DraftBadge from '../ui/DraftBadge.jsx';
import { facilities } from '../../data/facilities.js';
import { home } from '../../data/home.js';
import { publishable } from '../../lib/content.js';
import { getIcon } from '../../lib/icons.js';

/** Facilities grid. Items: src/data/facilities.js · heading: src/data/home.js → facilities */
export default function Facilities() {
  const { facilities: copy } = home;
  const list = publishable(facilities);
  if (list.length === 0) return null;

  return (
    <Section tone="charcoal" id="facilities">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} text={copy.text} tone="charcoal" />

      <ul className="mt-14 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((item, i) => {
          const Icon = getIcon(item.icon);
          return (
            <Reveal as="li" key={item.title} delay={(i % 3) * 70} className="bg-charcoal p-8 sm:p-10">
              <span className="flex h-14 w-14 items-center justify-center border border-gold/60 text-gold">
                <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
                <h3 className="text-xl">{item.title}</h3>
                {item.placeholder && <DraftBadge onDark>To confirm</DraftBadge>}
              </div>
              <p className="mt-3 text-[0.97rem] text-white/70">{item.text}</p>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
