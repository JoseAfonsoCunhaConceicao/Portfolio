import { useCallback, useMemo, useState } from 'react';
import { CommandPalette } from './components/CommandPalette';
import { GlassControls } from './components/GlassControls';
import { GlobalFooter } from './components/GlobalFooter';
import { TopNav } from './components/TopNav';
import { buildCommandItems } from './core/commands';
import { AUTHOR_PROFILE, CHRONICLES, PROJECTS } from './core/data';
import type { ChronicleEntry, ProjectEntry, RouteId } from './core/types';
import { useColorScheme } from './hooks/useColorScheme';
import { useLiquidGlass } from './hooks/useLiquidGlass';
import { usePortfolioNavigation } from './hooks/usePortfolioNavigation';
import { useSpotlightShortcut } from './hooks/useSpotlightShortcut';
import { AuthorView } from './views/AuthorView';
import { ChronicleView } from './views/ChronicleView';
import { HomeView } from './views/HomeView';
import { ProjectReadmeView } from './views/ProjectReadmeView';
import { VoiceView } from './views/VoiceView';
import { WorkshopView } from './views/WorkshopView';

function PageContent(props: {
  readonly route: RouteId;
  readonly selectedProject: ProjectEntry | undefined;
  readonly selectedChronicle: ChronicleEntry | undefined;
  readonly onNavigate: (route: RouteId) => void;
  readonly onOpenProject: (id: string) => void;
  readonly onOpenChronicle: (id: string) => void;
}) {
  const {
    route,
    selectedProject,
    selectedChronicle,
    onNavigate,
    onOpenProject,
    onOpenChronicle,
  } = props;

  if (route === 'home') {
    return (
      <HomeView
        onOpenProject={onOpenProject}
        onOpenChronicle={onOpenChronicle}
        onNavigate={onNavigate}
      />
    );
  }
  if (route === 'workshop' && selectedProject !== undefined) {
    return (
      <ProjectReadmeView project={selectedProject} onBack={() => onNavigate('workshop')} />
    );
  }
  if (route === 'workshop') {
    return <WorkshopView onOpenProject={onOpenProject} />;
  }
  if (route === 'voice' && selectedChronicle !== undefined) {
    return <ChronicleView entry={selectedChronicle} onBack={() => onNavigate('voice')} />;
  }
  if (route === 'voice') {
    return <VoiceView onOpenChronicle={onOpenChronicle} />;
  }
  return <AuthorView />;
}

export function App() {
  const {
    route,
    selectedProject,
    selectedChronicle,
    navigateTo,
    openProject,
    openChronicle,
  } = usePortfolioNavigation();
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const { toggleScheme } = useColorScheme();
  const glass = useLiquidGlass();
  const commandItems = useMemo(() => buildCommandItems(PROJECTS, CHRONICLES), []);
  const toggleSpotlight = useCallback(() => setSpotlightOpen((prev) => !prev), []);
  useSpotlightShortcut(toggleSpotlight);

  const copyEmail = useCallback((): void => {
    if (navigator.clipboard !== undefined) {
      void navigator.clipboard.writeText(AUTHOR_PROFILE.email);
    }
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 2200);
  }, []);

  const handleCommandSelect = useCallback(
    (commandId: string): void => {
      setSpotlightOpen(false);
      if (commandId.startsWith('nav:')) {
        navigateTo(commandId.slice(4) as RouteId);
      } else if (commandId.startsWith('project:')) {
        openProject(commandId.slice(8));
      } else if (commandId.startsWith('voice:')) {
        openChronicle(commandId.slice(6));
      } else if (commandId === 'sys:theme') {
        toggleScheme();
      } else if (commandId === 'sys:email') {
        copyEmail();
      }
    },
    [copyEmail, navigateTo, openChronicle, openProject, toggleScheme],
  );

  return (
    <div className="appShell">
      <TopNav
        activeRoute={route}
        glassSettings={glass.settings}
        onNavigate={navigateTo}
      />

      <div className="appMain">
        <PageContent
          route={route}
          selectedProject={selectedProject}
          selectedChronicle={selectedChronicle}
          onNavigate={navigateTo}
          onOpenProject={openProject}
          onOpenChronicle={openChronicle}
        />
      </div>

      <GlobalFooter onCopyEmail={copyEmail} emailCopied={emailCopied} />

      <GlassControls
        glass={glass}
        onToggleTheme={toggleScheme}
        onOpenSpotlight={() => setSpotlightOpen(true)}
      />

      <CommandPalette
        isOpen={spotlightOpen}
        items={commandItems}
        onClose={() => setSpotlightOpen(false)}
        onSelect={handleCommandSelect}
      />
    </div>
  );
}
