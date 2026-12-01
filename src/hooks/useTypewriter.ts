import { useEffect, useState } from 'react';
import { assertCondition } from '../core/assert';

interface TypewriterResult {
  readonly visibleText: string;
  readonly isComplete: boolean;
  readonly isDone: boolean;
}

const BLINK_CYCLE_MS = 650;
const POST_TYPING_BLINKS = 3;
const POST_TYPING_WAIT_MS = BLINK_CYCLE_MS * POST_TYPING_BLINKS;

function isReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Types out a string progressively at a fixed interval, respecting prefers-reduced-motion.
 * When skipAnimation is true (e.g. page already visited in session), mounts in final static state immediately.
 */
export function useTypewriter(
  fullText: string,
  speedMs = 34,
  skipAnimation = false,
  startDelayMs = 0,
): TypewriterResult {
  assertCondition(typeof fullText === 'string', 'fullText must be a string');
  assertCondition(speedMs > 0, 'speedMs must be positive');
  assertCondition(startDelayMs >= 0, 'startDelayMs must be non-negative');

  const shouldSkip = skipAnimation || isReducedMotion();

  const [charCount, setCharCount] = useState<number>(() => (shouldSkip ? fullText.length : 0));
  const [isDone, setIsDone] = useState<boolean>(() => shouldSkip);

  const isComplete = charCount >= fullText.length;

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (shouldSkip) {
      setCharCount(fullText.length);
      setIsDone(true);
      return;
    }

    if (charCount < fullText.length) {
      const delay = charCount === 0 && startDelayMs > 0 ? startDelayMs : speedMs;
      const timer = window.setTimeout(() => {
        setCharCount((prev) => Math.min(prev + 1, fullText.length));
      }, delay);
      return () => window.clearTimeout(timer);
    }

    const doneTimer = window.setTimeout(() => {
      setIsDone(true);
    }, POST_TYPING_WAIT_MS);

    return () => window.clearTimeout(doneTimer);
  }, [charCount, fullText.length, speedMs, shouldSkip, startDelayMs]);

  return {
    visibleText: fullText.slice(0, charCount),
    isComplete,
    isDone,
  };
}
