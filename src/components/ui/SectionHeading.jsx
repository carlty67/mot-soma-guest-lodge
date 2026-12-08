import Reveal from './Reveal.jsx';

// Eyebrow + title + text colours for each section tone (see Section.jsx)
const styles = {
  ivory: { eyebrow: 'text-gold-deep', line: 'bg-gold-deep', text: 'text-charcoal/75' },
  white: { eyebrow: 'text-gold-deep', line: 'bg-gold-deep', text: 'text-charcoal/75' },
  charcoal: { eyebrow: 'text-gold', line: 'bg-gold', text: 'text-white/80' },
  olive: { eyebrow: 'text-ivory', line: 'bg-ivory', text: 'text-white/90' },
};

/**
 * Eyebrow + heading + optional paragraph.
 * `tone` should match the Section it sits in so colours keep good contrast.
 */
export default function SectionHeading({
  eyebrow,
  title,
  text,
  align = 'left',
  tone = 'ivory',
  as: Tag = 'h2',
  className = '',
}) {
  const centered = align === 'center';
  const s = styles[tone];
  return (
    <Reveal className={`${centered ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      {eyebrow && (
        <p
          className={`mb-4 flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.24em] ${s.eyebrow} ${
            centered ? 'justify-center' : ''
          }`}
        >
          <span aria-hidden="true" className={`h-px w-8 ${s.line}`} />
          {eyebrow}
        </p>
      )}
      <Tag className="text-[2rem] sm:text-4xl lg:text-[2.75rem]">{title}</Tag>
      {text && <p className={`mt-5 text-lg ${s.text}`}>{text}</p>}
    </Reveal>
  );
}
