import { useCallback, useEffect, useState } from 'react';
import {
  COLOR_SCHEME_STORAGE_KEY,
  computeNextThemeToggle,
  resolveColorScheme,
} from '../core/theme';
import type { ResolvedScheme, ThemePreference } from '../core/types';

function readMetaPreference(): ThemePreference {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const content = meta?.getAttribute('content');
  if (content === 'light' || content === 'dark') {
    return content;
  }
  return 'light dark';
}

function writeMetaPreference(preference: ThemePreference): void {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta !== null) {
    meta.setAttribute('content', preference);
  }
}

function persistPreference(preference: ThemePreference, shouldPersist: boolean): void {
  try {
    if (shouldPersist) {
      localStorage.setItem(COLOR_SCHEME_STORAGE_KEY, preference);
    } else {
      localStorage.removeItem(COLOR_SCHEME_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors when site data is restricted
  }
}

/**
 * Synchronizes color-scheme state between <meta>, localStorage, OS changes, and tabs.
 */
export function useColorScheme(): {
  preference: ThemePreference;
  resolved: ResolvedScheme;
  toggleScheme: () => void;
} {
  const [preference, setPreference] = useState<ThemePreference>(() => readMetaPreference());
  const [osPrefersDark, setOsPrefersDark] = useState<boolean>(
    () => window.matchMedia('(prefers-color-scheme: dark)').matches,
  );

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = (event: MediaQueryListEvent): void => {
      setOsPrefersDark(event.matches);
    };
    const handleStorageChange = (event: StorageEvent): void => {
      if (event.key !== COLOR_SCHEME_STORAGE_KEY) {
        return;
      }
      const next: ThemePreference =
        event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : 'light dark';
      writeMetaPreference(next);
      setPreference(next);
    };

    media.addEventListener('change', handleMediaChange);
    window.addEventListener('storage', handleStorageChange);
    return () => {
      media.removeEventListener('change', handleMediaChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const toggleScheme = useCallback((): void => {
    const { nextPreference, shouldPersist } = computeNextThemeToggle(preference, osPrefersDark);
    writeMetaPreference(nextPreference);
    persistPreference(nextPreference, shouldPersist);
    setPreference(nextPreference);
  }, [preference, osPrefersDark]);

  return {
    preference,
    resolved: resolveColorScheme(preference, osPrefersDark),
    toggleScheme,
  };
}
