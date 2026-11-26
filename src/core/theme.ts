import { assertCondition } from './assert';
import type { ResolvedScheme, ThemePreference } from './types';

export const COLOR_SCHEME_STORAGE_KEY = 'color-scheme';

/**
 * Resolves the effective visual scheme from an explicit preference and OS state.
 */
export function resolveColorScheme(
  preference: ThemePreference,
  osPrefersDark: boolean,
): ResolvedScheme {
  assertCondition(
    preference === 'light dark' || preference === 'light' || preference === 'dark',
    'Invalid color-scheme preference',
  );
  assertCondition(typeof osPrefersDark === 'boolean', 'osPrefersDark must be boolean');

  if (preference === 'light') {
    return 'light';
  }
  if (preference === 'dark') {
    return 'dark';
  }
  return osPrefersDark ? 'dark' : 'light';
}

/**
 * Computes the next stored override and meta preference for a two-state header toggle.
 * Divergence is checked only at toggle time; matching OS clears the stored override.
 */
export function computeNextThemeToggle(
  currentPreference: ThemePreference,
  osPrefersDark: boolean,
): { nextPreference: ThemePreference; shouldPersist: boolean } {
  const currentRendered = resolveColorScheme(currentPreference, osPrefersDark);
  const targetScheme: ResolvedScheme = currentRendered === 'dark' ? 'light' : 'dark';
  const osScheme: ResolvedScheme = osPrefersDark ? 'dark' : 'light';

  assertCondition(targetScheme !== currentRendered, 'Toggle must invert rendered scheme');

  if (targetScheme === osScheme) {
    return { nextPreference: 'light dark', shouldPersist: false };
  }
  return { nextPreference: targetScheme, shouldPersist: true };
}
