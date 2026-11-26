import { useRef, useState } from 'react';
import { Menu } from 'lucide-react';
import { AUTHOR_PROFILE } from '../core/data';
import type { GlassSettings } from '../core/glass';
import type { LensMapOptions } from '../core/lens';
import type { RouteId } from '../core/types';
import { useElementSize } from '../hooks/useElementSize';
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
  readonly label: string;
}) {
  const { items, activeRoute, onNavigate, label } = props;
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
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}

function TopNavBrand({ onHome }: { readonly onHome: () => void }) {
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
  width: 320,
  height: 64,
  cornerRadius: 32,
  bezel: 24,
};

export function TopNav({ activeRoute, glassSettings, onNavigate }: TopNavProps) {
  const isScrolled = useNavbarScroll();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const innerRef = useRef<HTMLDivElement>(null);
  const pillSize = useElementSize(innerRef, { width: 840, height: 58 });

  const compact = isScrolled || glassSettings.forceScrolled;
  const headerClass = compact ? `${styles.siteHeader} ${styles.isScrolled}` : styles.siteHeader;

  return (
    <>
      <LiquidGlassFilter
        filterId="liquid-glass-refraction"
        width={pillSize.width}
        height={pillSize.height}
        lensMap={NAVBAR_LENS_MAP}
        refraction={glassSettings.refraction}
        blur={glassSettings.blur}
        maxScale={24}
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
            <NavLinksGroup items={LEFT_ITEMS} activeRoute={activeRoute} onNavigate={onNavigate} label="Navegação esquerda" />
          </div>

          <TopNavBrand onHome={() => onNavigate('home')} />

          <div className={styles.groupRight}>
            <NavLinksGroup items={RIGHT_ITEMS} activeRoute={activeRoute} onNavigate={onNavigate} label="Navegação direita" />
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
