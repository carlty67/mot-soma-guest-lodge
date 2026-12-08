import Container from './Container.jsx';
import Img from './Img.jsx';

/** Dark, photo-led banner at the top of every inner page. Content: src/data/pages.js */
export default function PageHero({ eyebrow, title, text, image }) {
  return (
    <section className="relative isolate flex min-h-[26rem] items-end bg-charcoal-deep text-white md:min-h-[32rem]">
      <Img image={image} fill eager className="absolute inset-0 -z-20" sizes="100vw" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-charcoal-deep/65" />
      <Container className="pb-14 pt-36 md:pb-20">
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="rise mb-4 flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.24em] text-gold">
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              {eyebrow}
            </p>
          )}
          <h1 className="rise rise-2 text-4xl sm:text-5xl lg:text-6xl">{title}</h1>
          {text && <p className="rise rise-3 mt-5 max-w-xl text-lg text-white/85 md:text-xl">{text}</p>}
        </div>
      </Container>
    </section>
  );
}
