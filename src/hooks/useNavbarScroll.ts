import { useEffect, useState } from 'react';
import { assertCondition } from '../core/assert';

const SCROLL_THRESHOLD_PX = 40;

/**
 * Activates floating liquid-glass pill mode once the user scrolls past the top threshold.
 */
export function useNavbarScroll(): boolean {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    assertCondition(typeof window !== 'undefined', 'Window must be defined');

    let ticking = false;
    const evaluate = (): void => {
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD_PX);
      ticking = false;
    };

    const handleScroll = (): void => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(evaluate);
      }
    };

    evaluate();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return isScrolled;
}
