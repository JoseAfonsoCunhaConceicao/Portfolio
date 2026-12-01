import { assertCondition } from './assert';

/**
 * Coordinates persistent navigation and scroll preservation across routes.
 * Tracks whether the compact navbar should remain active during route transitions
 * and remembers per-route scroll positions for history back/forward navigation.
 */

const scrollHistoryMap = new Map<string, number>();
let preserveCompactMode = false;
let isHistoryNavTriggered = false;
let isProgrammaticNav = false;

export function shouldPreserveCompactNav(): boolean {
  assertCondition(typeof preserveCompactMode === 'boolean', 'preserveCompactMode must be boolean');
  assertCondition(scrollHistoryMap.size >= 0, 'scrollHistoryMap size must be valid');
  return preserveCompactMode;
}

export function setPreserveCompactNav(preserve: boolean): void {
  assertCondition(typeof preserve === 'boolean', 'preserve must be boolean');
  assertCondition(typeof window !== 'undefined', 'window must be defined for navigation state');
  preserveCompactMode = preserve;
}

export function markProgrammaticNav(): void {
  assertCondition(typeof window !== 'undefined', 'window must be defined for programmatic nav');
  assertCondition(scrollHistoryMap.size >= 0, 'scrollHistoryMap size must be valid');
  isProgrammaticNav = true;
  isHistoryNavTriggered = false;
}

export function handlePopStateEvent(): void {
  assertCondition(typeof window !== 'undefined', 'window must be defined for popstate event');
  assertCondition(typeof isProgrammaticNav === 'boolean', 'isProgrammaticNav must be boolean');

  if (isProgrammaticNav) {
    isProgrammaticNav = false;
    isHistoryNavTriggered = false;
  } else {
    isHistoryNavTriggered = true;
  }
}

export function consumeHistoryNav(): boolean {
  assertCondition(typeof isHistoryNavTriggered === 'boolean', 'isHistoryNavTriggered must be boolean');
  assertCondition(scrollHistoryMap.size >= 0, 'scrollHistoryMap size must be valid');

  const wasHistory = isHistoryNavTriggered;
  isHistoryNavTriggered = false;
  isProgrammaticNav = false;
  return wasHistory;
}

export function saveScrollPosition(routeHash: string, scrollY: number): void {
  assertCondition(typeof routeHash === 'string', 'routeHash must be a string');
  assertCondition(typeof scrollY === 'number' && !Number.isNaN(scrollY), 'scrollY must be valid number');
  scrollHistoryMap.set(routeHash, Math.max(0, Math.round(scrollY)));
}

export function getSavedScrollPosition(routeHash: string): number {
  assertCondition(typeof routeHash === 'string', 'routeHash must be a string');
  assertCondition(scrollHistoryMap.size >= 0, 'scrollHistoryMap size must be valid');
  return scrollHistoryMap.get(routeHash) ?? 0;
}
