import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import Img from '../ui/Img.jsx';
import Lightbox from './Lightbox.jsx';

/**
 * Responsive masonry gallery (CSS columns — no JavaScript layout) with a
 * lightbox. Width/height come from src/data/images.js so every tile reserves
 * its space before loading.
 *
 * items: [{ id, image, caption }]
 */
export default function Gallery({ items }) {
  const [current, setCurrent] = useState(null);

  return (
    <>
      <ul className="columns-2 gap-3 sm:gap-4 lg:columns-3">
        {items.map((item, i) => (
          <li key={item.id} className="mb-3 break-inside-avoid sm:mb-4">
            <button
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={`View larger: ${item.caption}`}
              className="group relative block w-full overflow-hidden"
            >
              <Img
                image={item.image}
                alt={item.caption}
                sizes="(min-width: 1024px) 33vw, 50vw"
                imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-start justify-end bg-charcoal/0 p-3 text-white opacity-0 transition-all duration-300 group-hover:bg-charcoal/25 group-hover:opacity-100 group-focus-visible:bg-charcoal/25 group-focus-visible:opacity-100"
              >
                <Maximize2 size={18} />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox items={items} index={current} onClose={() => setCurrent(null)} onNavigate={setCurrent} />
    </>
  );
}
