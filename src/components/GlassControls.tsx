import { useEffect, useId, useRef, useState } from 'react';
import { Moon, RotateCcw, Search, Settings, Sun, X } from 'lucide-react';
import { assertCondition } from '../core/assert';
import { GLASS_PRESET_ITEMS, GLASS_PRESETS, type GlassPresetKey } from '../core/glass';
import type { LensMapOptions } from '../core/lens';
import type { LiquidGlassController } from '../hooks/useLiquidGlass';
import { LiquidGlassFilter } from './LiquidGlassFilter';
import { GlassSlidersGroup } from './GlassSliders';
import styles from './GlassControls.module.css';

function ThemeToggleRow({ onToggleTheme }: { readonly onToggleTheme: () => void }) {
  assertCondition(typeof onToggleTheme === 'function', 'onToggleTheme must be a function');
  assertCondition(typeof document !== 'undefined', 'document must be present');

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

function PresetsGrid(props: {
  readonly settings: LiquidGlassController['settings'];
  readonly onSelectPreset: (key: GlassPresetKey) => void;
}) {
  const { settings, onSelectPreset } = props;
  assertCondition(Boolean(settings), 'settings must be defined');
  assertCondition(typeof onSelectPreset === 'function', 'onSelectPreset must be a function');

  return (
    <div className={styles.presetsGrid}>
      {GLASS_PRESET_ITEMS.map((preset) => {
        const p = GLASS_PRESETS[preset.key];
        const isActive =
          p.intensity === settings.intensity &&
          p.transparency === settings.transparency &&
          p.blur === settings.blur &&
          p.refraction === settings.refraction;
        const btnClass = isActive
          ? `${styles.presetBtn} ${styles.presetBtnActive}`
          : styles.presetBtn;

        return (
          <button
            key={preset.key}
            type="button"
            className={btnClass}
            onClick={() => onSelectPreset(preset.key)}
          >
            {preset.label}
          </button>
        );
      })}
    </div>
  );
}

function CompactDockBar(props: {
  readonly onOpenSpotlight: () => void;
  readonly onOpenPanel: () => void;
}) {
  const { onOpenSpotlight, onOpenPanel } = props;
  assertCondition(typeof onOpenSpotlight === 'function', 'onOpenSpotlight must be function');
  assertCondition(typeof onOpenPanel === 'function', 'onOpenPanel must be function');

  return (
    <>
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
        onClick={onOpenPanel}
        aria-label="Definições de aparência"
        title="Aparência"
      >
        <Settings size={14} aria-hidden="true" />
      </button>
    </>
  );
}

interface AppearancePanelProps {
  readonly panelId: string;
  readonly glass: LiquidGlassController;
  readonly onToggleTheme: () => void;
  readonly onOpenSpotlight: () => void;
  readonly onClose: () => void;
}

function AppearancePanelBody(props: AppearancePanelProps) {
  const { panelId, glass, onToggleTheme, onOpenSpotlight, onClose } = props;
  assertCondition(panelId.length > 0, 'panelId must not be empty');
  assertCondition(typeof onClose === 'function', 'onClose must be a function');

  const { settings } = glass;
  const previewClass = settings.forceScrolled
    ? `${styles.previewPillBtn} ${styles.previewPillBtnActive}`
    : styles.previewPillBtn;

  return (
    <>
      <div className={styles.panelHeader}>
        <span className={styles.panelTitle}>
          <Settings size={13} aria-hidden="true" />
          <span>Aparência</span>
        </span>
        <div className={styles.headerActions}>
          <button
            type="button"
            className={styles.miniIconBtn}
            onClick={onOpenSpotlight}
            aria-label="Pesquisar"
            title="Pesquisar (⌘K)"
          >
            <Search size={12} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Fechar painel"
          >
            <X size={13} aria-hidden="true" />
          </button>
        </div>
      </div>

      <ThemeToggleRow onToggleTheme={onToggleTheme} />

      <div className={styles.sectionHeading}>Refração · {settings.intensity}%</div>

      <PresetsGrid settings={settings} onSelectPreset={glass.applyPreset} />

      <GlassSlidersGroup panelId={panelId} glass={glass} />

      <div className={styles.actionsRow}>
        <button type="button" className={previewClass} onClick={glass.toggleForceScrolled}>
          Fixar a pílula
        </button>
        <button
          type="button"
          className={styles.resetBtn}
          onClick={glass.resetDefaults}
          aria-label="Repor aparência padrão"
          title="Repor aparência padrão"
        >
          <RotateCcw size={13} aria-hidden="true" />
        </button>
      </div>
    </>
  );
}

const PILL_LENS_MAP: LensMapOptions = {
  width: 78,
  height: 38,
  cornerRadius: 19,
  bezel: 14,
};

const EXPANDED_LENS_MAP: LensMapOptions = {
  width: 328,
  height: 535,
  cornerRadius: 22,
  bezel: 26,
};

function useDockPanelHeight(): number {
  const [maxHeight, setMaxHeight] = useState(535);
  useEffect(() => {
    const onResize = () => {
      if (typeof window !== 'undefined') {
        setMaxHeight(Math.min(535, Math.max(300, window.innerHeight - 44)));
      }
    };
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return maxHeight;
}

function useMorphingDismiss(isOpen: boolean, onClose: () => void): void {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);
}

export function GlassControls(props: {
  readonly glass: LiquidGlassController;
  readonly onToggleTheme: () => void;
  readonly onOpenSpotlight: () => void;
}) {
  const { glass, onToggleTheme, onOpenSpotlight } = props;
  assertCondition(Boolean(glass), 'glass controller must be defined');
  assertCondition(typeof onToggleTheme === 'function', 'onToggleTheme must be a function');

  const panelId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [isMorphing, setIsMorphing] = useState(false);
  const islandRef = useRef<HTMLDivElement>(null);
  const panelHeight = useDockPanelHeight();

  const handleOpen = () => {
    setIsMorphing(true);
    setIsOpen(true);
  };
  const handleClose = () => {
    setIsMorphing(true);
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isMorphing) return;
    const timer = window.setTimeout(() => setIsMorphing(false), 460);
    return () => window.clearTimeout(timer);
  }, [isMorphing]);

  const [dockBottom, setDockBottom] = useState(22);

  useEffect(() => {
    const updateDockBottom = () => {
      const footer = document.querySelector('footer');
      if (footer === null) return;
      const footerRightEl = footer.lastElementChild ?? footer;
      const horizontalOverlap = footerRightEl.getBoundingClientRect().right > window.innerWidth - 150;
      const overlap = horizontalOverlap
        ? Math.max(0, window.innerHeight - footer.getBoundingClientRect().top)
        : 0;
      setDockBottom(overlap > 0 ? Math.max(22, Math.round(overlap + 16)) : 22);
    };
    updateDockBottom();
    window.addEventListener('scroll', updateDockBottom, { passive: true });
    window.addEventListener('resize', updateDockBottom, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateDockBottom);
      window.removeEventListener('resize', updateDockBottom);
    };
  }, []);

  useMorphingDismiss(isOpen, handleClose);

  const activeLens = isOpen ? EXPANDED_LENS_MAP : PILL_LENS_MAP;
  const activeWidth = isOpen ? 328 : 78;
  const activeHeight = isOpen ? panelHeight : 38;
  const baseScale = isOpen ? 24 : 18;
  const dynamicScale = isMorphing ? baseScale + 8 : baseScale;
  const islandClass = `${styles.glassIsland} ${isOpen ? styles.isExpanded : ''} ${isMorphing ? styles.isMorphing : ''}`;

  return (
    <aside
      className={styles.floatingDock}
      style={{ bottom: `${dockBottom}px` }}
      data-glass-controls="true"
      aria-label="Pesquisa e aparência"
    >
      <LiquidGlassFilter
        filterId="liquid-glass-dock"
        width={activeWidth}
        height={activeHeight}
        lensMap={activeLens}
        refraction={glass.settings.refraction}
        blur={glass.settings.blur}
        maxScale={dynamicScale}
      />

      {isOpen && (
        <div
          className={styles.backdrop}
          onClick={handleClose}
          aria-hidden="true"
        />
      )}

      <div
        ref={islandRef}
        className={islandClass}
        role={isOpen ? 'region' : undefined}
        aria-label={isOpen ? 'Painel de aparência' : undefined}
      >
        <div
          className={`${styles.compactBar} ${isOpen ? styles.compactBarHidden : ''}`}
          aria-hidden={isOpen}
        >
          <CompactDockBar
            onOpenSpotlight={onOpenSpotlight}
            onOpenPanel={handleOpen}
          />
        </div>

        <div
          className={`${styles.panelBody} ${!isOpen ? styles.panelBodyHidden : ''}`}
          aria-hidden={!isOpen}
        >
          <AppearancePanelBody
            panelId={panelId}
            glass={glass}
            onToggleTheme={onToggleTheme}
            onOpenSpotlight={onOpenSpotlight}
            onClose={handleClose}
          />
        </div>
      </div>
    </aside>
  );
}
