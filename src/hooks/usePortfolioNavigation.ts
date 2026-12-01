import { useCallback, useEffect, useRef, useState } from 'react';
import { assertCondition } from '../core/assert';
import { CHRONICLES, PROJECTS } from '../core/data';
import {
  consumeHistoryNav,
  getSavedScrollPosition,
  handlePopStateEvent,
  markProgrammaticNav,
  saveScrollPosition,
  setPreserveCompactNav,
  shouldPreserveCompactNav,
} from '../core/navigationState';
import type { ChronicleEntry, ProjectEntry, RouteId } from '../core/types';

interface ParsedRoute {
  readonly route: RouteId;
  readonly projectId: string | null;
  readonly chronicleId: string | null;
}

function parseLocationHash(hash: string): ParsedRoute {
  assertCondition(typeof hash === 'string', 'hash must be a string');
  assertCondition(hash.length >= 0, 'hash length must be valid');

  const clean = hash.replace(/^#\/?/, '').trim();
  const segments = clean.split('/').filter(Boolean);
  const primary = segments[0]?.toLowerCase() ?? '';

  if (primary === 'oficina') {
    return {
      route: 'workshop',
      projectId: segments[1] ?? null,
      chronicleId: null,
    };
  }
  if (primary === 'voz') {
    return {
      route: 'voice',
      projectId: null,
      chronicleId: segments[1] ?? null,
    };
  }
  if (primary === 'autor') {
    return {
      route: 'author',
      projectId: null,
      chronicleId: null,
    };
  }
  return {
    route: 'home',
    projectId: null,
    chronicleId: null,
  };
}

function formatLocationHash(route: RouteId, projectId: string | null, chronicleId: string | null): string {
  assertCondition(typeof route === 'string', 'route must be valid');
  assertCondition(projectId === null || typeof projectId === 'string', 'projectId check');

  if (route === 'workshop') {
    return projectId !== null ? `#/oficina/${projectId}` : '#/oficina';
  }
  if (route === 'voice') {
    return chronicleId !== null ? `#/voz/${chronicleId}` : '#/voz';
  }
  if (route === 'author') {
    return '#/autor';
  }
  return '#/inicio';
}

function findProject(projectId: string | null): ProjectEntry | undefined {
  if (projectId === null) return undefined;
  return PROJECTS.find((item) => item.id === projectId);
}

function findChronicle(chronicleId: string | null): ChronicleEntry | undefined {
  if (chronicleId === null) return undefined;
  return CHRONICLES.find((item) => item.id === chronicleId);
}

const ROUTE_ORDER: readonly RouteId[] = ['home', 'workshop', 'voice', 'author'];
const LEFT_ROUTES: readonly RouteId[] = ['home', 'workshop'];

function isLeftCluster(route: RouteId): boolean {
  assertCondition(typeof route === 'string', 'route must be a string');
  assertCondition(route.length > 0, 'route must not be empty');
  return LEFT_ROUTES.includes(route);
}

function updateNavDirection(prevRoute: RouteId, nextRoute: RouteId): void {
  assertCondition(typeof prevRoute === 'string', 'prevRoute must be a string');
  assertCondition(typeof nextRoute === 'string', 'nextRoute must be a string');
  if (typeof document === 'undefined') return;

  const isCross = isLeftCluster(prevRoute) !== isLeftCluster(nextRoute);
  const prevIdx = ROUTE_ORDER.indexOf(prevRoute);
  const nextIdx = ROUTE_ORDER.indexOf(nextRoute);
  const dir = nextIdx >= prevIdx ? 'forward' : 'backward';

  document.documentElement.dataset.navDir = dir;
  document.documentElement.dataset.navCross = isCross ? 'true' : 'false';
}

/**
 * Manages Portuguese URL hash routing across Início, Oficina, Voz, and Autor.
 * Keeps browser back/forward and Cmd+R in full sync with the current view,
 * while preserving scroll positions on history back and maintaining compact navbar state.
 */
export function usePortfolioNavigation() {
  const [current, setCurrent] = useState<ParsedRoute>(() => {
    if (typeof window === 'undefined') {
      return { route: 'home', projectId: null, chronicleId: null };
    }
    return parseLocationHash(window.location.hash);
  });
  const currentRef = useRef(current);
  currentRef.current = current;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    document.documentElement.dataset.navDir = 'forward';
    document.documentElement.dataset.navCross = 'false';

    if (!window.location.hash || window.location.hash === '#' || window.location.hash === '#/') {
      window.history.replaceState(null, '', '#/inicio');
    }

    const onPopState = () => {
      handlePopStateEvent();
    };

    const onHashChange = () => {
      const nextParsed = parseLocationHash(window.location.hash);
      updateNavDirection(currentRef.current.route, nextParsed.route);
      const currentScroll = window.scrollY || window.pageYOffset || 0;
      const isHistory = consumeHistoryNav();
      const targetScroll = isHistory ? getSavedScrollPosition(window.location.hash) : 0;

      if (isHistory) {
        setPreserveCompactNav(shouldPreserveCompactNav() || targetScroll > 40);
      }

      const shouldSuppressMorph = currentScroll > 80 || targetScroll > 80;
      if (shouldSuppressMorph) {
        document.documentElement.classList.add('no-hero-morph');
      }

      const doc = document as unknown as {
        startViewTransition?: (cb: () => void) => { finished?: Promise<void> };
      };

      if (typeof doc.startViewTransition === 'function') {
        const transition = doc.startViewTransition(() => {
          setCurrent(nextParsed);
          window.scrollTo({ top: targetScroll, behavior: 'instant' as ScrollBehavior });
        });

        if (shouldSuppressMorph) {
          if (transition && typeof transition.finished?.finally === 'function') {
            void transition.finished.finally(() => {
              document.documentElement.classList.remove('no-hero-morph');
            });
          } else {
            window.setTimeout(() => {
              document.documentElement.classList.remove('no-hero-morph');
            }, 350);
          }
        }
      } else {
        setCurrent(nextParsed);
        window.scrollTo({ top: targetScroll, behavior: 'instant' as ScrollBehavior });
        document.documentElement.classList.remove('no-hero-morph');
      }
    };

    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  const navigateTo = useCallback((nextRoute: RouteId): void => {
    assertCondition(typeof nextRoute === 'string', 'nextRoute must be string');
    assertCondition(nextRoute.length > 0, 'nextRoute cannot be empty');

    updateNavDirection(currentRef.current.route, nextRoute);
    const currentScroll = window.scrollY || window.pageYOffset || 0;
    saveScrollPosition(window.location.hash, currentScroll);
    const isCompact = shouldPreserveCompactNav() || currentScroll > 40;
    setPreserveCompactNav(isCompact);
    markProgrammaticNav();

    const newHash = formatLocationHash(nextRoute, null, null);
    if (window.location.hash !== newHash) {
      window.location.hash = newHash;
    } else {
      setPreserveCompactNav(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openProject = useCallback((projectId: string): void => {
    assertCondition(typeof projectId === 'string', 'projectId must be string');
    assertCondition(projectId.length > 0, 'projectId cannot be empty');

    const currentScroll = window.scrollY || window.pageYOffset || 0;
    saveScrollPosition(window.location.hash, currentScroll);
    const isCompact = shouldPreserveCompactNav() || currentScroll > 40;
    setPreserveCompactNav(isCompact);
    markProgrammaticNav();

    const newHash = formatLocationHash('workshop', projectId, null);
    if (window.location.hash !== newHash) {
      window.location.hash = newHash;
    }
  }, []);

  const openChronicle = useCallback((chronicleId: string): void => {
    assertCondition(typeof chronicleId === 'string', 'chronicleId must be string');
    assertCondition(chronicleId.length > 0, 'chronicleId cannot be empty');

    const currentScroll = window.scrollY || window.pageYOffset || 0;
    saveScrollPosition(window.location.hash, currentScroll);
    const isCompact = shouldPreserveCompactNav() || currentScroll > 40;
    setPreserveCompactNav(isCompact);
    markProgrammaticNav();

    const newHash = formatLocationHash('voice', null, chronicleId);
    if (window.location.hash !== newHash) {
      window.location.hash = newHash;
    }
  }, []);

  return {
    route: current.route,
    selectedProject: findProject(current.projectId),
    selectedChronicle: findChronicle(current.chronicleId),
    navigateTo,
    openProject,
    openChronicle,
  };
}
