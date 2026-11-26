import { useEffect } from 'react';

/**
 * Registers Cmd+K / Ctrl+K global shortcut to toggle the Spotlight command palette.
 */
export function useSpotlightShortcut(onTrigger: () => void): void {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      const isModifier = event.metaKey || event.ctrlKey;
      if (isModifier && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onTrigger();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onTrigger]);
}
