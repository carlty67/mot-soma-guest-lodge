import { Mail, MapPin, Phone } from 'lucide-react';
import DraftBadge from '../ui/DraftBadge.jsx';
import { addressLine, emailHref, phoneHref, site } from '../../data/site.js';

/**
 * Address / phone / email list. `onDark` for charcoal sections.
 * All values come from src/data/site.js.
 */
export default function ContactDetails({ onDark = false, className = '' }) {
  const iconClass = onDark ? 'text-gold' : 'text-gold-deep';
  const linkClass = `transition-colors ${onDark ? 'hover:text-gold' : 'hover:text-gold-deep'} break-words`;
  const labelClass = `text-[0.68rem] font-semibold uppercase tracking-[0.2em] ${onDark ? 'text-white/55' : 'text-charcoal/55'}`;

  return (
    <div className={className}>
      {site.contact.isPlaceholder && (
        <p className="mb-5">
          <DraftBadge onDark={onDark}>Placeholder contact details</DraftBadge>
        </p>
      )}
      <ul className="space-y-6">
        <li className="flex gap-4">
          <MapPin size={22} className={`mt-1 shrink-0 ${iconClass}`} aria-hidden="true" />
          <div>
            <p className={labelClass}>Address</p>
            <address className="mt-1 not-italic">{addressLine}</address>
          </div>
        </li>
        <li className="flex gap-4">
          <Phone size={22} className={`mt-1 shrink-0 ${iconClass}`} aria-hidden="true" />
          <div>
            <p className={labelClass}>Phone</p>
            <a href={phoneHref} className={`mt-1 inline-block ${linkClass}`}>
              {site.contact.phone}
            </a>
          </div>
        </li>
        <li className="flex gap-4">
          <Mail size={22} className={`mt-1 shrink-0 ${iconClass}`} aria-hidden="true" />
          <div>
            <p className={labelClass}>Email</p>
            <a href={emailHref} className={`mt-1 inline-block ${linkClass}`}>
              {site.contact.email}
            </a>
          </div>
        </li>
      </ul>
    </div>
  );
}
