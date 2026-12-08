import Container from '../ui/Container.jsx';
import Img from '../ui/Img.jsx';
import Button from '../ui/Button.jsx';
import { home } from '../../data/home.js';
import { getIcon } from '../../lib/icons.js';

/** Homepage hero. Copy and image: src/data/home.js → hero */
export default function Hero() {
  const { hero } = home;

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-end bg-charcoal-deep text-white">
      {/* The only eager image on the page — it is the Largest Contentful Paint */}
      <Img image={hero.image} fill eager sizes="100vw" className="absolute inset-0 -z-20" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-charcoal-deep/55" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-charcoal-deep/70 to-transparent"
      />

      <Container className="pb-14 pt-40 md:pb-20">
        <div className="max-w-3xl">
          <p className="rise mb-6 flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.24em] text-gold">
            <span aria-hidden="true" className="h-px w-8 bg-gold" />
            {hero.eyebrow}
          </p>
          <h1 className="rise rise-2 text-[2.65rem] leading-[1.04] sm:text-6xl lg:text-7xl">
            {hero.titleLine1}
            <span className="block text-gold">{hero.titleLine2}</span>
          </h1>
          <p className="rise rise-3 mt-6 max-w-xl text-lg text-white/85 md:text-xl">{hero.text}</p>
          <div className="rise rise-4 mt-9 flex flex-col gap-3 sm:flex-row">
            <Button to={hero.primaryCta.to}>{hero.primaryCta.label}</Button>
            <Button to={hero.secondaryCta.to} variant="secondary">
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>
      </Container>

      <div className="hidden border-t border-white/15 bg-charcoal-deep/40 sm:block">
        <Container>
          <ul className="grid grid-cols-3 divide-x divide-white/15">
            {hero.highlights.map((item) => {
              const Icon = getIcon(item.icon);
              return (
                <li key={item.label} className="flex items-center justify-center gap-3 py-5 text-sm text-white/85">
                  <Icon size={18} className="text-gold" aria-hidden="true" />
                  {item.label}
                </li>
              );
            })}
          </ul>
        </Container>
      </div>
    </section>
  );
}
