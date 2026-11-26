import { useCallback, useEffect, useState } from 'react';
import {
  clampGlassValue,
  DEFAULT_GLASS_SETTINGS,
  deriveFromMasterIntensity,
  GLASS_PRESETS,
  type GlassPresetKey,
  type GlassSettings,
} from '../core/glass';

export interface LiquidGlassController {
  readonly settings: GlassSettings;
  readonly setIntensity: (value: number) => void;
  readonly setTransparency: (value: number) => void;
  readonly setBlur: (value: number) => void;
  readonly setRefraction: (value: number) => void;
  readonly toggleForceScrolled: () => void;
  readonly applyPreset: (preset: GlassPresetKey) => void;
  readonly resetDefaults: () => void;
}

function isChromiumEngine(): boolean {
  if (typeof navigator === 'undefined') {
    return false;
  }
  return /Chrome|Chromium|Edg|OPR/.test(navigator.userAgent);
}

function syncGlassCssVariables(settings: GlassSettings, supportsOptical: boolean): void {
  const root = document.documentElement;
  const opacity = (100 - settings.transparency) / 100;
  const saturation = 140 + Math.round(settings.intensity * 0.9);

  root.style.setProperty('--glass-opacity', opacity.toFixed(2));
  root.style.setProperty('--glass-blur', `${settings.blur}px`);
  root.style.setProperty('--glass-refraction', (settings.refraction / 100).toFixed(2));
  root.style.setProperty('--glass-saturation', `${saturation}%`);

  if (supportsOptical && settings.refraction > 0) {
    root.dataset.opticalGlass = 'on';
  } else {
    delete root.dataset.opticalGlass;
  }
}

/**
 * Manages interactive optical glass parameters and syncs them to CSS custom properties.
 */
export function useLiquidGlass(): LiquidGlassController {
  const [settings, setSettings] = useState<GlassSettings>(DEFAULT_GLASS_SETTINGS);

  useEffect(() => {
    syncGlassCssVariables(settings, isChromiumEngine());
    return () => {
      delete document.documentElement.dataset.opticalGlass;
    };
  }, [settings]);

  const setIntensity = useCallback((raw: number): void => {
    setSettings((prev) => deriveFromMasterIntensity(raw, prev.forceScrolled));
  }, []);

  const setTransparency = useCallback((raw: number): void => {
    setSettings((prev) => ({ ...prev, transparency: clampGlassValue(raw, 10, 85) }));
  }, []);

  const setBlur = useCallback((raw: number): void => {
    setSettings((prev) => ({ ...prev, blur: clampGlassValue(raw, 0, 40) }));
  }, []);

  const setRefraction = useCallback((raw: number): void => {
    setSettings((prev) => ({ ...prev, refraction: clampGlassValue(raw, 0, 100) }));
  }, []);

  const toggleForceScrolled = useCallback((): void => {
    setSettings((prev) => ({ ...prev, forceScrolled: !prev.forceScrolled }));
  }, []);

  const applyPreset = useCallback((preset: GlassPresetKey): void => {
    setSettings((prev) => ({ ...prev, ...GLASS_PRESETS[preset] }));
  }, []);

  const resetDefaults = useCallback((): void => {
    setSettings(DEFAULT_GLASS_SETTINGS);
  }, []);

  return {
    settings,
    setIntensity,
    setTransparency,
    setBlur,
    setRefraction,
    toggleForceScrolled,
    applyPreset,
    resetDefaults,
  };
}
