import { assertCondition } from './assert';

export interface GlassSettings {
  readonly intensity: number;
  readonly transparency: number;
  readonly blur: number;
  readonly refraction: number;
  readonly forceScrolled: boolean;
}

export type GlassPresetKey = 'balanced' | 'crystal' | 'frosted' | 'subtle';

export interface GlassPresetItem {
  readonly key: GlassPresetKey;
  readonly label: string;
}

export const GLASS_PRESET_ITEMS: readonly GlassPresetItem[] = [
  { key: 'balanced', label: 'Equilibrado' },
  { key: 'crystal', label: 'Cristalino' },
  { key: 'frosted', label: 'Fosco' },
  { key: 'subtle', label: 'Discreto' },
];

export const GLASS_PRESETS: Record<GlassPresetKey, Omit<GlassSettings, 'forceScrolled'>> = {
  balanced: { intensity: 65, transparency: 60, blur: 14, refraction: 80 },
  crystal: { intensity: 85, transparency: 78, blur: 8, refraction: 100 },
  frosted: { intensity: 45, transparency: 36, blur: 28, refraction: 45 },
  subtle: { intensity: 30, transparency: 54, blur: 12, refraction: 35 },
};

export const DEFAULT_GLASS_SETTINGS: GlassSettings = {
  ...GLASS_PRESETS.crystal,
  forceScrolled: false,
};

/**
 * Clamps a numeric control value into [min, max].
 */
export function clampGlassValue(value: number, min: number, max: number): number {
  assertCondition(Number.isFinite(value), 'value must be finite');
  assertCondition(min <= max, 'min must be <= max');
  return Math.min(Math.max(value, min), max);
}

/**
 * Derives coordinated transparency, blur, and refraction from global intensity.
 */
export function deriveFromMasterIntensity(
  rawIntensity: number,
  forceScrolled: boolean,
): GlassSettings {
  const intensity = clampGlassValue(rawIntensity, 0, 100);
  return {
    intensity,
    transparency: clampGlassValue(Math.round(35 + intensity * 0.45), 10, 85),
    blur: clampGlassValue(Math.round(intensity * 0.24), 0, 40),
    refraction: intensity,
    forceScrolled,
  };
}
