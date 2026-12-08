import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

/**
 * Accessible image lightbox built on the native <dialog> element, which gives
 * us focus trapping, the Escape key and a backdrop for free (no library).
 * Arrow keys / buttons move between images.
 *
 * index === null means closed.
 */
export default function Lightbox({ items, index, onClose, onNavigate }) {
  const ref = useRef(null);
  const open = index !== null && index !== undefined;
  const item = open ? items[index] : null;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Preload the neighbouring images so next / previous feels instant
  useEffect(() => {
    if (!open) return;
    [index - 1, index + 1].forEach((i) => {
      const neighbour = items[(i + items.length) % items.length];
      if (neighbour) new Image().src = neighbour.image.full ?? neighbour.image.src;
    });
  }, [open, index, items]);

  const go = (step) => onNavigate((index + step + items.length) % items.length);

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') go(1);
    if (event.key === 'ArrowLeft') go(-1);
  };

  const closeOnBackdrop = (event) => {
    if (event.target === event.currentTarget) ref.current?.close();
  };

  const navButton =
    'flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-gold hover:text-gold';

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onKeyDown={onKeyDown}
      aria-label="Image viewer"
      className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 text-white"
    >
      {item && (
        <div className="flex h-full flex-col" onClick={closeOnBackdrop}>
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <p className="text-sm tracking-[0.12em] text-white/70" aria-live="polite">
              {index + 1} / {items.length}
            </p>
            <button type="button" onClick={() => ref.current?.close()} aria-label="Close image viewer" className={navButton}>
              <X size={22} aria-hidden="true" />
            </button>
          </div>

          <div className="flex min-h-0 flex-1 items-center justify-center gap-3 px-3 sm:gap-6 sm:px-8" onClick={closeOnBackdrop}>
            <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={`${navButton} max-sm:hidden`}>
              <ChevronLeft size={24} aria-hidden="true" />
            </button>
            <figure className="flex min-h-0 min-w-0 flex-1 flex-col items-center justify-center" onClick={closeOnBackdrop}>
              <picture className="contents">
                {item.image.webp && <source type="image/webp" srcSet={item.image.webp} />}
                <img
                  key={item.id}
                  src={item.image.full ?? item.image.src}
                  width={item.image.width}
                  height={item.image.height}
                  alt={item.image.alt ?? item.caption ?? ''}
                  className="max-h-[calc(100svh-12rem)] w-auto max-w-full object-contain"
                />
              </picture>
              {item.caption && <figcaption className="mt-4 text-center text-white/80">{item.caption}</figcaption>}
            </figure>
            <button type="button" onClick={() => go(1)} aria-label="Next image" className={`${navButton} max-sm:hidden`}>
              <ChevronRight size={24} aria-hidden="true" />
            </button>
          </div>

          {/* On phones the arrows sit below the image, within thumb reach */}
          <div className="flex items-center justify-center gap-6 pb-6 pt-2 sm:hidden">
            <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={navButton}>
              <ChevronLeft size={24} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next image" className={navButton}>
              <ChevronRight size={24} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
