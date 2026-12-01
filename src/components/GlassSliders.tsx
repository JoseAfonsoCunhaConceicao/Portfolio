import { assertCondition } from '../core/assert';
import type { LiquidGlassController } from '../hooks/useLiquidGlass';
import sliderStyles from './GlassSlider.module.css';
import styles from './GlassControls.module.css';

export interface GlassSliderProps {
  readonly id: string;
  readonly label: string;
  readonly value: number;
  readonly min: number;
  readonly max: number;
  readonly unit?: string;
  readonly onChange: (val: number) => void;
}

export function GlassSliderItem(props: GlassSliderProps) {
  const { id, label, value, min, max, unit = '%', onChange } = props;
  assertCondition(id.length > 0, 'Slider id must not be empty');
  assertCondition(min < max, 'Slider min must be strictly less than max');

  const progress = Math.round(((value - min) / (max - min)) * 100);
  const styleVars = {
    '--control-value': String(value),
    '--slider-progress': `${progress}%`,
  } as React.CSSProperties;

  return (
    <div>
      <div className={sliderStyles.sliderLabelRow}>
        <label htmlFor={id} className={sliderStyles.sliderLabel}>
          {label}
        </label>
        <span className={sliderStyles.sliderValue}>
          {value}
          {unit}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        style={styleVars}
        aria-valuetext={`${value}${unit}`}
        onChange={(event) => onChange(Number(event.target.value))}
        className={sliderStyles.nativeSlider}
      />
    </div>
  );
}

export function GlassSlidersGroup(props: {
  readonly panelId: string;
  readonly glass: LiquidGlassController;
}) {
  const { panelId, glass } = props;
  assertCondition(panelId.length > 0, 'panelId must not be empty');
  assertCondition(Boolean(glass), 'glass controller must be defined');

  const { settings } = glass;

  return (
    <div className={styles.slidersStack}>
      <GlassSliderItem
        id={`${panelId}-intensity`}
        label="Intensidade Global"
        value={settings.intensity}
        min={0}
        max={100}
        onChange={glass.setIntensity}
      />
      <GlassSliderItem
        id={`${panelId}-transparency`}
        label="Transparência"
        value={settings.transparency}
        min={10}
        max={85}
        onChange={glass.setTransparency}
      />
      <GlassSliderItem
        id={`${panelId}-blur`}
        label="Desfoque (Blur)"
        value={settings.blur}
        min={0}
        max={40}
        unit="px"
        onChange={glass.setBlur}
      />
      <GlassSliderItem
        id={`${panelId}-refraction`}
        label="Curvatura"
        value={settings.refraction}
        min={0}
        max={100}
        onChange={glass.setRefraction}
      />
    </div>
  );
}
