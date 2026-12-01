import { useCallback, useEffect, useRef, useState } from 'react';
import { Menu } from 'lucide-react';
import { assertCondition } from '../core/assert';
import { AUTHOR_PROFILE } from '../core/data';
import type { GlassSettings } from '../core/glass';
import type { LensMapOptions } from '../core/lens';
import type { RouteId } from '../core/types';
import { useNavbarScroll } from '../hooks/useNavbarScroll';
import { LiquidGlassFilter } from './LiquidGlassFilter';
import { MobileMenuDialog } from './MobileMenuDialog';
import styles from './TopNav.module.css';

interface TopNavProps {
  readonly activeRoute: RouteId;
  readonly glassSettings: GlassSettings;
  readonly onNavigate: (route: RouteId) => void;
}

const LEFT_ITEMS: readonly { readonly id: RouteId; readonly label: string }[] = [
  { id: 'home', label: 'O Início' },
  { id: 'workshop', label: 'A Oficina' },
];

const RIGHT_ITEMS: readonly { readonly id: RouteId; readonly label: string }[] = [
  { id: 'voice', label: 'A Voz' },
  { id: 'author', label: 'O Autor' },
];

function NavLinksGroup(props: {
  readonly items: readonly { readonly id: RouteId; readonly label: string }[];
  readonly activeRoute: RouteId;
  readonly onNavigate: (route: RouteId) => void;
  readonly onResetExpanded?: () => void;
  readonly label: string;
  readonly groupTransitionName: string;
}) {
  const { items, activeRoute, onNavigate, onResetExpanded, label, groupTransitionName } = props;
  assertCondition(items.length > 0, 'items must not be empty');
  assertCondition(label.length > 0, 'label must not be empty');

  return (
    <nav className={styles.navLinks} aria-label={label}>
      {items.map((item) => {
        const active = item.id === activeRoute;
        const cls = active ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink;
        return (
          <button
            key={item.id}
            type="button"
            className={cls}
            aria-current={active ? 'page' : undefined}
            onClick={() => {
              if (item.id === 'home' && activeRoute === 'home') {
                onResetExpanded?.();
              }
              onNavigate(item.id);
            }}
          >
            <span>{item.label}</span>
            {active && (
              <span
                className={styles.activeIndicator}
                style={{ viewTransitionName: groupTransitionName }}
                aria-hidden="true"
              />
            )}
          </button>
        );
      })}
    </nav>
  );
}

function TopNavBrand({ onHome }: { readonly onHome: () => void }) {
  assertCondition(typeof onHome === 'function', 'onHome must be a function');
  assertCondition(AUTHOR_PROFILE.name.length > 0, 'AUTHOR_PROFILE.name must not be empty');

  return (
    <button
      type="button"
      className={styles.brandBtn}
      onClick={onHome}
      aria-label="Ir para O Início"
    >
      <span className={styles.brandName}>{AUTHOR_PROFILE.name}</span>
      <span className={styles.brandTagWrap}>
        <span className={styles.brandTag}>• Software &amp; Crónicas •</span>
      </span>
    </button>
  );
}

const NAVBAR_LENS_MAP: LensMapOptions = {
  width: 840,
  height: 58,
  cornerRadius: 29,
  bezel: 22,
};

function useNavMorphState(compact: boolean): boolean {
  const [isMorphing, setIsMorphing] = useState(false);
  const prevCompactRef = useRef(compact);

  useEffect(() => {
    if (prevCompactRef.current !== compact) {
      prevCompactRef.current = compact;
      setIsMorphing(true);
      const timer = window.setTimeout(() => setIsMorphing(false), 540);
      return () => window.clearTimeout(timer);
    }
  }, [compact]);

  return isMorphing;
}

function useNavTargetWidth(): number {
  const [navWidth, setNavWidth] = useState(840);
  useEffect(() => {
    const onResize = () => {
      if (typeof window !== 'undefined') {
        setNavWidth(Math.min(840, Math.max(320, window.innerWidth - 40)));
      }
    };
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return navWidth;
}

export function TopNav({ activeRoute, glassSettings, onNavigate }: TopNavProps) {
  assertCondition(typeof activeRoute === 'string', 'activeRoute must be a string');
  assertCondition(typeof onNavigate === 'function', 'onNavigate must be a function');

  const { isScrolled, resetToExpanded } = useNavbarScroll(activeRoute);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const innerRef = useRef<HTMLDivElement>(null);

  const compact = isScrolled || glassSettings.forceScrolled;
  const isMorphing = useNavMorphState(compact);
  const navWidth = useNavTargetWidth();

  const baseScale = compact ? 24 : 16;
  const dynamicScale = isMorphing ? baseScale + 6 : baseScale;
  const headerClass = compact ? `${styles.siteHeader} ${styles.isScrolled}` : styles.siteHeader;

  const handleBrandHome = useCallback((): void => {
    if (activeRoute === 'home') {
      resetToExpanded();
    }
    onNavigate('home');
  }, [activeRoute, onNavigate, resetToExpanded]);

  return (
    <>
      <LiquidGlassFilter
        filterId="liquid-glass-refraction"
        width={compact ? navWidth : 1240}
        height={compact ? 58 : 76}
        lensMap={NAVBAR_LENS_MAP}
        refraction={glassSettings.refraction}
        blur={glassSettings.blur}
        maxScale={dynamicScale}
      />

      <header className={headerClass}>
        <div ref={innerRef} className={styles.headerInner}>
          <div className={styles.groupLeft}>
            <button
              type="button"
              className={styles.mobileMenuBtn}
              onClick={() => setDrawerOpen(true)}
              aria-label="Abrir menu"
            >
              <Menu size={14} aria-hidden="true" />
            </button>
            <NavLinksGroup
              items={LEFT_ITEMS}
              activeRoute={activeRoute}
              onNavigate={onNavigate}
              onResetExpanded={resetToExpanded}
              label="Navegação esquerda"
              groupTransitionName="nav-indicator-left"
            />
          </div>

          <TopNavBrand onHome={handleBrandHome} />

          <div className={styles.groupRight}>
            <NavLinksGroup
              items={RIGHT_ITEMS}
              activeRoute={activeRoute}
              onNavigate={onNavigate}
              label="Navegação direita"
              groupTransitionName="nav-indicator-right"
            />
            <span className={styles.mobileSpacer} aria-hidden="true" />
          </div>
        </div>
      </header>

      <MobileMenuDialog
        isOpen={drawerOpen}
        activeRoute={activeRoute}
        items={[...LEFT_ITEMS, ...RIGHT_ITEMS]}
        onClose={() => setDrawerOpen(false)}
        onNavigate={onNavigate}
      />
    </>
  );
}
