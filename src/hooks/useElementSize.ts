import { useEffect, useState } from 'react';

export interface ElementSize {
  readonly width: number;
  readonly height: number;
}

/**
 * Tracks live border-box dimensions of an HTML element via ResizeObserver.
 */
export function useElementSize(
  ref: React.RefObject<HTMLElement | null>,
  fallback: ElementSize,
): ElementSize {
  const [size, setSize] = useState<ElementSize>(fallback);

  useEffect(() => {
    const node = ref.current;
    if (node === null || typeof ResizeObserver === 'undefined') {
      return;
    }

    const update = (): void => {
      const w = node.offsetWidth;
      const h = node.offsetHeight;
      if (w > 0 && h > 0) {
        setSize({ width: w, height: h });
      }
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref]);

  return size;
}
