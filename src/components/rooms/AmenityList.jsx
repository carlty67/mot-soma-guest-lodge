import { Check } from 'lucide-react';

export default function AmenityList({ items = [], className = '' }) {
  if (!items.length) return null;
  return (
    <ul className={`grid gap-x-6 gap-y-2 text-[0.95rem] text-charcoal/80 sm:grid-cols-2 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <Check size={17} className="mt-[0.3rem] shrink-0 text-gold-deep" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
