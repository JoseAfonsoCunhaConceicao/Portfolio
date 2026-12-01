import { useCallback, useEffect, useRef, useState } from 'react';
import { assertCondition } from '../core/assert';
import { setPreserveCompactNav, shouldPreserveCompactNav } from '../core/navigationState';
import type { RouteId } from '../core/types';

const SCROLL_THRESHOLD_PX = 40;
const UNLOCK_THRESHOLD_PX = 80;

export interface UseNavbarScrollReturn {
  readonly isScrolled: boolean;
  readonly resetToExpanded: () => void;
}

/**
 * Manages floating liquid-glass pill state across scroll and page transitions.
 * Preserves compact refraction mode across route transitions so the navbar
 * does not repetitively expand/collapse upon landing at scrollY = 0.
 */
export function useNavbarScroll(activeRoute: RouteId): UseNavbarScrollReturn {
  assertCondition(typeof activeRoute === 'string', 'activeRoute must be a string');
  assertCondition(activeRoute.length > 0, 'activeRoute must not be empty');

  const [isScrolled, setIsScrolled] = useState<boolean>(() => shouldPreserveCompactNav());
  const isNavLockedRef = useRef<boolean>(shouldPreserveCompactNav());
  const isResettingToTopRef = useRef<boolean>(false);
  const lastRouteRef = useRef<RouteId>(activeRoute);

  if (lastRouteRef.current !== activeRoute) {
    lastRouteRef.current = activeRoute;
    isResettingToTopRef.current = false;
    const shouldLock = shouldPreserveCompactNav();
    isNavLockedRef.current = shouldLock;

    const isPhysicallyScrolled = typeof window !== 'undefined'
      ? (window.scrollY || window.pageYOffset || 0) > SCROLL_THRESHOLD_PX
      : false;
    const nextCompact = shouldLock || isPhysicallyScrolled;

    if (nextCompact !== isScrolled) {
      setIsScrolled(nextCompact);
    }
  }

  const resetToExpanded = useCallback((): void => {
    assertCondition(typeof window !== 'undefined', 'Window must be defined on reset');
    assertCondition(typeof isNavLockedRef.current === 'boolean', 'isNavLockedRef must be boolean');

    setPreserveCompactNav(false);
    isNavLockedRef.current = false;
    isResettingToTopRef.current = true;
    setIsScrolled(false);
  }, []);

  useEffect(() => {
    assertCondition(typeof window !== 'undefined', 'Window must be defined');
    assertCondition(SCROLL_THRESHOLD_PX > 0, 'Scroll threshold must be positive');

    let ticking = false;

    const evaluate = (): void => {
      const scrollY = window.scrollY || window.pageYOffset || 0;

      if (isResettingToTopRef.current) {
        if (scrollY <= SCROLL_THRESHOLD_PX) {
          isResettingToTopRef.current = false;
        }
        setIsScrolled(false);
        ticking = false;
        return;
      }

      if (isNavLockedRef.current) {
        if (scrollY > UNLOCK_THRESHOLD_PX) {
          isNavLockedRef.current = false;
          setPreserveCompactNav(false);
          setIsScrolled(true);
        }
        ticking = false;
        return;
      }

      setIsScrolled(scrollY > SCROLL_THRESHOLD_PX);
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

  return { isScrolled, resetToExpanded };
}
