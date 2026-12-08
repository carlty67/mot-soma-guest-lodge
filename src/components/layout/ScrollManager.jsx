import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Router doesn't reset scroll by itself. On a new page: jump to the top.
 * On /page#section: scroll to that element (waiting for lazy pages to render).
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    const samePage = previousPath.current === pathname;
    previousPath.current = pathname;
    const behavior = samePage ? 'smooth' : 'instant';

    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return undefined;
    }

    const id = decodeURIComponent(hash.slice(1));
    let tries = 0;
    let frame = 0;
    const find = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior, block: 'start' });
      else if (tries++ < 30) frame = requestAnimationFrame(find);
    };
    find();
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
}
