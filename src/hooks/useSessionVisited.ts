import { useEffect, useRef } from 'react';
import { assertCondition } from '../core/assert';

const visitedPagesInSession = new Set<string>();

/**
 * Returns whether a page was already visited during this in-memory SPA session.
 * Automatically marks the page as visited so subsequent revisits skip intro animations.
 */
export function useSessionVisited(pageKey: string): boolean {
  assertCondition(typeof pageKey === 'string', 'pageKey must be a string');
  assertCondition(pageKey.length > 0, 'pageKey must not be empty');

  const wasVisitedOnMount = useRef<boolean>(visitedPagesInSession.has(pageKey));

  useEffect(() => {
    visitedPagesInSession.add(pageKey);
  }, [pageKey]);

  return wasVisitedOnMount.current;
}
