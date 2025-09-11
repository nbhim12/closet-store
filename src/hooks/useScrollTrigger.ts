import { useEffect, useState } from 'react';

/**
 * Returns true when pageYOffset (vertical scroll) is >= threshold.
 * The listener is passive and debounced via requestAnimationFrame for smoothness.
 *
 * @param threshold - number of pixels scrolled down required to trigger (default 220)
 */
export default function useScrollTrigger(threshold = 220) {
  const [isTriggered, setIsTriggered] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.scrollY >= threshold;
  });

  useEffect(() => {
    let ticking = false;

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          setIsTriggered(window.scrollY >= threshold);
          ticking = false;
        });
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    // also listen for resize to recompute if necessary
    window.addEventListener('resize', onScroll, { passive: true });

    // initial check
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [threshold]);

  return isTriggered;
}
