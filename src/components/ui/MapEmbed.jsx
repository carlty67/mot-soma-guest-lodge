import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { addressLine, mapEmbedUrl } from '../../data/site.js';

/**
 * Google Maps placeholder. The heavy Google iframe is NOT loaded until the
 * visitor asks for it, which keeps the page fast. Configure the location in
 * src/data/site.js (`map`).
 */
export default function MapEmbed({ className = '' }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative aspect-[4/3] w-full overflow-hidden bg-charcoal-deep md:aspect-auto md:min-h-[24rem] ${className}`}>
      {loaded ? (
        <iframe
          title={`Map showing ${addressLine}`}
          src={mapEmbedUrl}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="group absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center text-white transition-colors hover:bg-white/5"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/70 text-gold transition-colors group-hover:bg-gold group-hover:text-charcoal">
            <MapPin size={24} aria-hidden="true" />
          </span>
          <span className="font-display text-xl">Load interactive map</span>
          <span className="max-w-xs text-sm text-white/70">{addressLine}</span>
        </button>
      )}
    </div>
  );
}
