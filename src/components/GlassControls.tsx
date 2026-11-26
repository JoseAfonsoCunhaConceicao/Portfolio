import { useId, useRef } from 'react';
import { Moon, Search, Settings, Sun, X } from 'lucide-react';
import type { GlassPresetKey } from '../core/glass';
import type { LensMapOptions } from '../core/lens';
import { useElementSize } from '../hooks/useElementSize';
import type { LiquidGlassController } from '../hooks/useLiquidGlass';
import { LiquidGlassFilter } from './LiquidGlassFilter';
import styles from './GlassControls.module.css';
import sliderStyles from './GlassSlider.module.css';

interface GlassSliderProps {
  readonly id: string;
  readonly label: string;
  readonly value: number;
  readonly min: number;
  readonly max: number;
  readonly unit?: string;
  readonly onChange: (val: number) => void;
}

function GlassSliderItem(props: GlassSliderProps) {
  const { id, label, value, min, max, unit = '%', onChange } = props;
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

const PRESET_LIST: readonly { readonly key: GlassPresetKey; readonly label: string }[] = [
  { key: 'balanced', label: 'Equilibrado' },
  { key: 'crystal', label: 'Cristalino' },
  { key: 'frosted', label: 'Fosco' },
  { key: 'subtle', label: 'Discreto' },
];

function GlassSlidersGroup(props: {
  readonly panelId: string;
  readonly glass: LiquidGlassController;
}) {
  const { panelId, glass } = props;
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

function ThemeToggleRow({ onToggleTheme }: { readonly onToggleTheme: () => void }) {
  return (
    <div className={styles.quickRow}>
      <button type="button" className={styles.quickBtn} onClick={onToggleTheme}>
        <span className="theme-label-dark" aria-hidden="true">
          <Moon size={12} />
        </span>
        <span className="theme-label-light" aria-hidden="true">
          <Sun size={12} />
        </span>
        <span className="theme-label-dark">Mudar para Tema Escuro</span>
        <span className="theme-label-light">Mudar para Tema Claro</span>
      </button>
    </div>
  );
}

function AppearancePopoverBody(props: {
  readonly panelId: string;
  readonly glass: LiquidGlassController;
  readonly onToggleTheme: () => void;
}) {
  const { panelId, glass, onToggleTheme } = props;
  const { settings } = glass;
  const previewClass = settings.forceScrolled
    ? `${styles.previewPillBtn} ${styles.previewPillBtnActive}`
    : styles.previewPillBtn;

  return (
    <>
      <div className={styles.panelHeader}>
        <span className={styles.panelTitle}>
          <Settings size={13} className={styles.triggerIcon} aria-hidden="true" />
          <span>Aparência</span>
        </span>
        <button
          type="button"
          className={styles.closeBtn}
          popoverTarget={panelId}
          popoverTargetAction="hide"
          aria-label="Fechar painel"
        >
          <X size={13} aria-hidden="true" />
        </button>
      </div>

      <ThemeToggleRow onToggleTheme={onToggleTheme} />

      <div className={styles.sectionHeading}>Refração · {settings.intensity}%</div>

      <div className={styles.presetsGrid}>
        {PRESET_LIST.map((preset) => (
          <button
            key={preset.key}
            type="button"
            className={styles.presetBtn}
            onClick={() => glass.applyPreset(preset.key)}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <GlassSlidersGroup panelId={panelId} glass={glass} />

      <div className={styles.actionsRow}>
        <button type="button" className={previewClass} onClick={glass.toggleForceScrolled}>
          {settings.forceScrolled ? '✓ Pílula Fixa' : 'Pré-visualizar Pílula'}
        </button>
        <button type="button" className={styles.resetBtn} onClick={glass.resetDefaults}>
          Repor
        </button>
      </div>
    </>
  );
}

const PILL_LENS_MAP: LensMapOptions = {
  width: 80,
  height: 40,
  cornerRadius: 20,
  bezel: 15,
};

const POPOVER_LENS_MAP: LensMapOptions = {
  width: 328,
  height: 420,
  cornerRadius: 20,
  bezel: 26,
};

export function GlassControls(props: {
  readonly glass: LiquidGlassController;
  readonly onToggleTheme: () => void;
  readonly onOpenSpotlight: () => void;
}) {
  const { glass, onToggleTheme, onOpenSpotlight } = props;
  const panelId = useId();
  const pillRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pillSize = useElementSize(pillRef, { width: 76, height: 38 });
  const panelSize = useElementSize(panelRef, { width: 328, height: 420 });

  return (
    <aside className={styles.floatingDock} aria-label="Pesquisa e aparência">
      <LiquidGlassFilter
        filterId="liquid-glass-pill"
        width={pillSize.width}
        height={pillSize.height}
        lensMap={PILL_LENS_MAP}
        refraction={glass.settings.refraction}
        blur={glass.settings.blur}
        maxScale={18}
      />
      <LiquidGlassFilter
        filterId="liquid-glass-popover"
        width={panelSize.width}
        height={panelSize.height}
        lensMap={POPOVER_LENS_MAP}
        refraction={glass.settings.refraction}
        blur={glass.settings.blur}
        maxScale={24}
      />

      <div ref={pillRef} className={styles.utilityPill}>
        <button
          type="button"
          className={styles.pillIconBtn}
          onClick={onOpenSpotlight}
          aria-label="Pesquisar e navegar (Command K)"
          title="Pesquisar (⌘K)"
        >
          <Search size={14} aria-hidden="true" />
        </button>

        <span className={styles.pillDivider} aria-hidden="true" />

        <button
          type="button"
          className={styles.pillIconBtn}
          popoverTarget={panelId}
          aria-label="Definições de aparência"
          title="Aparência"
        >
          <Settings size={14} aria-hidden="true" />
        </button>
      </div>

      <div
        ref={panelRef}
        id={panelId}
        popover="auto"
        className={styles.popoverPanel}
        role="region"
        aria-label="Painel de aparência"
      >
        <AppearancePopoverBody
          panelId={panelId}
          glass={glass}
          onToggleTheme={onToggleTheme}
        />
      </div>
    </aside>
  );
}
