import { Link } from 'react-router-dom';

const base =
  'inline-flex items-center justify-center gap-2.5 rounded-sm text-center font-semibold uppercase transition-colors duration-200';

const sizes = {
  md: 'px-6 py-3.5 text-[0.78rem] tracking-[0.14em]',
  sm: 'px-4 py-2.5 text-[0.72rem] tracking-[0.12em]',
};

const variants = {
  /** gold — main call to action (works on dark and light) */
  primary: 'bg-gold text-charcoal hover:bg-gold-light',
  /** outline for DARK backgrounds */
  secondary: 'border border-white/70 text-white hover:bg-white hover:text-charcoal',
  /** outline for LIGHT backgrounds */
  outline: 'border border-charcoal/70 text-charcoal hover:bg-charcoal hover:text-white',
  /** solid charcoal for light backgrounds */
  dark: 'bg-charcoal text-white hover:bg-charcoal-deep',
  /** WhatsApp / secondary action in brand olive */
  olive: 'bg-olive text-white hover:bg-olive-deep',
};

/**
 * Button / link in one component.
 *   <Button to="/contact">…</Button>        internal route (React Router)
 *   <Button href="https://…">…</Button>      external link (opens in a new tab)
 *   <Button onClick={…}>…</Button>           plain button
 *   icon: a Lucide icon component shown after the label.
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  className = '',
  children,
  ...rest
}) {
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {Icon && <Icon size={size === 'sm' ? 15 : 17} aria-hidden="true" strokeWidth={2} />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }
  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}
