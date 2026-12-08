import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import Logo from '../ui/Logo.jsx';
import Button from '../ui/Button.jsx';
import Container from '../ui/Container.jsx';
import useScrolled from '../../hooks/useScrolled.js';
import { headerCta, mainNav } from '../../data/navigation.js';
import { phoneHref, site } from '../../data/site.js';

const linkBase =
  'relative py-2 text-[0.8rem] font-semibold uppercase tracking-[0.14em] transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:text-gold hover:after:scale-x-100';

/** Sticky navigation: transparent over the hero, solid charcoal once scrolled. */
export default function Header() {
  const scrolled = useScrolled(24);
  const [open, setOpen] = useState(false);
  const solid = scrolled || open;

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition-[background-color,box-shadow] duration-300 ${
        solid ? 'bg-charcoal shadow-[0_1px_0_rgb(255_255_255/0.08)]' : 'bg-transparent'
      }`}
    >
      <Container
        className={`flex items-center justify-between gap-4 transition-[height] duration-300 ${
          scrolled ? 'h-16' : 'h-[4.75rem] md:h-24'
        }`}
      >
        <Link to="/" onClick={close} aria-label={`${site.name} — home`} className="rounded-sm">
          <Logo compact />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 xl:flex">
          {mainNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `${linkBase} ${isActive ? 'text-gold after:scale-x-100' : ''}`}
            >
              {item.shortLabel ?? item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Button to={headerCta.to} size="sm" onClick={close} className="whitespace-nowrap">
            <span className="sm:hidden">{headerCta.label.split(' ')[0]}</span>
            <span className="hidden sm:inline">{headerCta.label}</span>
          </Button>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-sm border border-white/25 transition-colors hover:border-gold hover:text-gold xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="max-h-[calc(100svh-4.75rem)] overflow-y-auto border-t border-white/10 bg-charcoal xl:hidden"
        >
          <Container className="py-4">
            <ul>
              {mainNav.map((item) => (
                <li key={item.to} className="border-b border-white/10">
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={close}
                    className={({ isActive }) =>
                      `block py-4 font-display text-2xl transition-colors hover:text-gold ${isActive ? 'text-gold' : 'text-white'}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <a
              href={phoneHref}
              className="mt-5 flex items-center gap-3 py-3 text-white/80 transition-colors hover:text-gold"
            >
              <Phone size={18} aria-hidden="true" />
              {site.contact.phone}
            </a>
          </Container>
        </nav>
      )}
    </header>
  );
}
