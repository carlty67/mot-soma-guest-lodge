import Container from './Container.jsx';

/** Background + text colour per tone. Add your own here if you need one. */
export const tones = {
  ivory: 'bg-ivory text-charcoal',
  white: 'bg-white text-charcoal',
  charcoal: 'bg-charcoal text-white',
  olive: 'bg-olive text-white',
};

/** A full-width page section with consistent vertical rhythm. */
export default function Section({ id, tone = 'ivory', className = '', containerClassName = '', children, ...rest }) {
  return (
    <section id={id} className={`${tones[tone]} py-20 md:py-28 ${className}`} {...rest}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
