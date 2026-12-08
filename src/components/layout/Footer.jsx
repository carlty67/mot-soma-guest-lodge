import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Container from '../ui/Container.jsx';
import Logo from '../ui/Logo.jsx';
import DraftBadge from '../ui/DraftBadge.jsx';
import { mainNav } from '../../data/navigation.js';
import { addressLine, emailHref, phoneHref, site } from '../../data/site.js';
import { getIcon } from '../../lib/icons.js';
import { whatsappLink } from '../../lib/whatsapp.js';

const heading = 'mb-5 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-gold';
const link = 'transition-colors hover:text-gold';

export default function Footer() {
  const socials = site.social.filter((s) => s.url || site.showDraftMarkers);

  return (
    <footer className="bg-charcoal-deep text-white/75">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.3fr_1fr] lg:py-20">
        <div>
          <Link to="/" aria-label={`${site.name} — home`} className="inline-block rounded-sm">
            <Logo />
          </Link>
          <p className="mt-6 max-w-xs text-[0.95rem]">
            {site.name} — comfortable accommodation in the tranquil Malindela neighbourhood of {site.address.city}.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className={heading}>Explore</h2>
          <ul className="space-y-2.5 text-[0.95rem]">
            {mainNav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>
            Contact {site.contact.isPlaceholder && <DraftBadge onDark className="ml-2">Placeholder details</DraftBadge>}
          </h2>
          <ul className="space-y-3.5 text-[0.95rem]">
            <li className="flex gap-3">
              <MapPin size={18} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
              <address className="not-italic">{addressLine}</address>
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
              <a href={phoneHref} className={link}>
                {site.contact.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail size={18} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
              <a href={emailHref} className={`${link} break-all`}>
                {site.contact.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MessageCircle size={18} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={link}>
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className={heading}>Follow us</h2>
          {socials.length > 0 ? (
            <ul className="flex gap-3">
              {socials.map((s) => {
                const Icon = getIcon(s.icon);
                return (
                  <li key={s.name}>
                    <a
                      href={s.url || '#'}
                      target={s.url ? '_blank' : undefined}
                      rel={s.url ? 'noopener noreferrer' : undefined}
                      aria-label={`${s.name}${s.url ? '' : ' (link to be added)'}`}
                      className="flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 transition-colors hover:border-gold hover:text-gold"
                    >
                      <Icon size={20} />
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-[0.95rem]">Social links coming soon.</p>
          )}
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>{site.tagline} · Bulawayo, Zimbabwe</p>
        </Container>
      </div>
    </footer>
  );
}
