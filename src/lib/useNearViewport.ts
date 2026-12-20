import { useEffect, useState, type RefObject } from 'react';

/**
 * True once the element has come within `rootMargin` of the viewport, then stays true.
 *
 * Used to hold back the hidden photos in stacked cross-fade frames (work showcase,
 * services floor plan). Native loading="lazy" is not enough there: every photo sits
 * at the same spot, so Chrome counts all of them as "near" and fetches the whole
 * stack while the page is still loading the hero image.
 */
export function useNearViewport<T extends Element>(
  ref: RefObject<T | null>,
  rootMargin = '400px 0px',
): boolean {
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    if (typeof IntersectionObserver === 'undefined') {
      setNear(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin, near]);

  return near;
}
