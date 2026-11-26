import { useCallback, useState } from 'react';
import { CHRONICLES, PROJECTS } from '../core/data';
import type { ChronicleEntry, ProjectEntry, RouteId } from '../core/types';

function findProject(projectId: string | null): ProjectEntry | undefined {
  if (projectId === null) {
    return undefined;
  }
  return PROJECTS.find((item) => item.id === projectId);
}

function findChronicle(chronicleId: string | null): ChronicleEntry | undefined {
  if (chronicleId === null) {
    return undefined;
  }
  return CHRONICLES.find((item) => item.id === chronicleId);
}

/**
 * Manages client-side routes across O Início, A Oficina, A Voz, and O Autor.
 */
export function usePortfolioNavigation() {
  const [route, setRoute] = useState<RouteId>('home');
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [activeChronicleId, setActiveChronicleId] = useState<string | null>(null);

  const navigateTo = useCallback((nextRoute: RouteId): void => {
    setActiveProjectId(null);
    setActiveChronicleId(null);
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const openProject = useCallback((projectId: string): void => {
    setActiveChronicleId(null);
    setRoute('workshop');
    setActiveProjectId(projectId);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const openChronicle = useCallback((chronicleId: string): void => {
    setActiveProjectId(null);
    setRoute('voice');
    setActiveChronicleId(chronicleId);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return {
    route,
    selectedProject: findProject(activeProjectId),
    selectedChronicle: findChronicle(activeChronicleId),
    navigateTo,
    openProject,
    openChronicle,
  };
}
