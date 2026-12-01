import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { assertCondition } from '../core/assert';

interface UseStrikeOnRevisitParams {
  readonly targetRef: RefObject<HTMLElement | null>;
  readonly isReady: boolean;
  readonly hasVisited: boolean;
}

interface StrikeState {
  readonly isStruck: boolean;
  readonly isInstant: boolean;
}

const SETTLING_SCROLL_DELAY_MS = 220;
const SETTLING_NAV_DELAY_MS = 560;
const MIN_MARGIN_PX = 48;

let hasAnimatedStrikeInSession = false;

function isElementInView(element: HTMLElement): boolean {
  assertCondition(Boolean(element), 'element must be defined');
  assertCondition(typeof window !== 'undefined', 'window must be defined');

  const rect = element.getBoundingClientRect();
  const vh = window.innerHeight || document.documentElement.clientHeight;
  return rect.top >= MIN_MARGIN_PX && rect.bottom <= vh - MIN_MARGIN_PX;
}

export function useStrikeOnRevisit({
  targetRef,
  isReady,
  hasVisited,
}: UseStrikeOnRevisitParams): StrikeState {
  assertCondition(typeof isReady === 'boolean', 'isReady must be a boolean');
  assertCondition(typeof hasVisited === 'boolean', 'hasVisited must be a boolean');

  const [state, setState] = useState<StrikeState>(() => {
    if (hasAnimatedStrikeInSession) {
      return { isStruck: true, isInstant: true };
    }
    return { isStruck: false, isInstant: false };
  });
  const hasScrolledAwayRef = useRef<boolean>(hasVisited);

  useEffect(() => {
    if (state.isStruck || !isReady) {
      return undefined;
    }

    let timerId: number | null = null;

    const triggerStrike = (delayMs: number) => {
      if (timerId !== null) {
        window.clearTimeout(timerId);
      }
      timerId = window.setTimeout(() => {
        hasAnimatedStrikeInSession = true;
        setState({ isStruck: true, isInstant: false });
      }, delayMs);
    };

    const evaluateVisibility = (delayMs: number) => {
      const element = targetRef.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;

      if (rect.bottom < 0 || rect.top > vh) {
        hasScrolledAwayRef.current = true;
        if (timerId !== null) {
          window.clearTimeout(timerId);
          timerId = null;
        }
        return;
      }

      if (hasScrolledAwayRef.current && isElementInView(element)) {
        triggerStrike(delayMs);
      }
    };

    evaluateVisibility(hasVisited ? SETTLING_NAV_DELAY_MS : SETTLING_SCROLL_DELAY_MS);

    const handleScroll = () => {
      evaluateVisibility(SETTLING_SCROLL_DELAY_MS);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (timerId !== null) {
        window.clearTimeout(timerId);
      }
    };
  }, [hasVisited, isReady, state.isStruck, targetRef]);

  return state;
}
