import { useCallback, useRef } from 'react';
import { ArchiveIndexTable } from '../components/ArchiveIndexTable';
import { ProjectsTriptych } from '../components/ProjectsTriptych';
import { assertCondition } from '../core/assert';
import { PROJECTS } from '../core/data';
import { useSessionVisited } from '../hooks/useSessionVisited';
import { useStrikeOnRevisit } from '../hooks/useStrikeOnRevisit';
import { useTypewriter } from '../hooks/useTypewriter';
import styles from './WorkshopView.module.css';

interface WorkshopViewProps {
  readonly onOpenProject: (projectId: string) => void;
}

const LEAD_TEXT = 'Construir software é escolher\u00A0';
const STRIKE_TEXT = 'o que retirar';
const PROLOGUE_TEXT = `${LEAD_TEXT}${STRIKE_TEXT}`;

function getCursorClass(isDone: boolean, hasVisited: boolean): string {
  if (hasVisited) return `${styles.cursor} ${styles.cursorHidden}`;
  if (isDone) return `${styles.cursor} ${styles.cursorDone}`;
  return styles.cursor;
}

function scrollToSection(targetId: string, durationMs = 800): void {
  assertCondition(targetId.length > 0, 'targetId must not be empty');
  assertCondition(durationMs > 0, 'durationMs must be positive');
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const target = document.getElementById(targetId);
  if (target === null) {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    return;
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const targetY =
    targetId === 'workshop-archive'
      ? maxScroll
      : targetId === 'workshop-projects'
        ? target.offsetTop
        : Math.max(0, target.offsetTop - 40);

  if (prefersReduced) {
    window.scrollTo(0, targetY);
    return;
  }

  const startY = window.scrollY;
  const distance = targetY - startY;
  if (Math.abs(distance) < 2) return;

  let startTime: number | null = null;
  const easeOutCubic = (x: number): number => 1 - Math.pow(1 - x, 3);

  const step = (now: number): void => {
    if (startTime === null) startTime = now;
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / durationMs);
    window.scrollTo(0, startY + distance * easeOutCubic(progress));
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

interface WorkshopHeaderProps {
  readonly hasVisited: boolean;
  readonly onExplore: () => void;
}

function WorkshopHeader({ hasVisited, onExplore }: WorkshopHeaderProps) {
  assertCondition(typeof hasVisited === 'boolean', 'hasVisited must be boolean');
  assertCondition(typeof onExplore === 'function', 'onExplore must be a function');
  assertCondition(PROLOGUE_TEXT.length > 0, 'PROLOGUE_TEXT must not be empty');

  const stageRef = useRef<HTMLDivElement | null>(null);
  const { visibleText, isComplete, isDone } = useTypewriter(PROLOGUE_TEXT, 34, hasVisited, 340);
  const { isStruck, isInstant } = useStrikeOnRevisit({
    targetRef: stageRef,
    isReady: isComplete,
    hasVisited,
  });
  const cursorClass = getCursorClass(isDone, hasVisited);
  const asideClass = `${styles.prologueAside} ${hasVisited ? styles.asideInstant : isComplete ? styles.asideVisible : ''}`;
  const cueClass = `${styles.scrollCue} ${hasVisited ? styles.cueInstant : isComplete ? styles.cueVisible : ''}`;

  const visibleLead = visibleText.slice(0, LEAD_TEXT.length);
  const visibleStrike = visibleText.length > LEAD_TEXT.length ? visibleText.slice(LEAD_TEXT.length) : '';
  const strikeClass = isStruck
    ? `${styles.strikeText} ${styles.strikeTextStruck} ${isInstant ? styles.strikeInstant : ''}`
    : styles.strikeText;

  return (
    <header className={styles.header}>
      <h1 className={styles.srOnly}>A Oficina</h1>

      <div className={styles.prologueStage} ref={stageRef}>
        <span className={styles.ghostText} aria-hidden="true">
          <span>{LEAD_TEXT}</span>
          <span className={styles.strikeText}>{STRIKE_TEXT}</span>
          <span className={styles.cursorGhost} />
        </span>

        <h2 className={styles.prologueTitle}>
          <span>{visibleLead}</span>
          {visibleStrike.length > 0 && (
            <span className={strikeClass}>{visibleStrike}</span>
          )}
          <span className={cursorClass} aria-hidden="true" />
        </h2>
      </div>

      <p className={asideClass}>
        <span>Segurança</span>
        <span className={styles.prologueDot} aria-hidden="true">·</span>
        <span>Eficiência</span>
        <span className={styles.prologueDot} aria-hidden="true">·</span>
        <span>Clareza</span>
      </p>

      <button
        type="button"
        onClick={onExplore}
        className={cueClass}
        aria-label="Ver projetos da oficina"
      >
        <span>Explorar</span>
        <span className={styles.scrollArrow} aria-hidden="true">↓</span>
      </button>
    </header>
  );
}

interface ProjectsSectionProps {
  readonly onOpenProject: (projectId: string) => void;
  readonly onScrollToArchive: () => void;
}

function ProjectsSection({ onOpenProject, onScrollToArchive }: ProjectsSectionProps) {
  assertCondition(typeof onOpenProject === 'function', 'onOpenProject must be a function');
  assertCondition(typeof onScrollToArchive === 'function', 'onScrollToArchive must be a function');

  return (
    <section
      id="workshop-projects"
      className={styles.sectionProjects}
      aria-label="Projetos em destaque"
    >
      <ProjectsTriptych projects={PROJECTS} onOpenProject={onOpenProject} />

      <button
        type="button"
        onClick={onScrollToArchive}
        className={styles.indexCue}
        aria-label="Ver registo geral de engenharia"
      >
        <span className={styles.indexCueLabel}>Índice</span>
        <span className={styles.indexCueLine} aria-hidden="true" />
        <span className={styles.indexCueArrow} aria-hidden="true">↓</span>
      </button>
    </section>
  );
}

export function WorkshopView({ onOpenProject }: WorkshopViewProps) {
  assertCondition(typeof onOpenProject === 'function', 'onOpenProject must be a function');

  const hasVisited = useSessionVisited('oficina');
  assertCondition(typeof hasVisited === 'boolean', 'hasVisited must be boolean');

  const pageClass = hasVisited ? `${styles.page} ${styles.pageVisited}` : styles.page;

  const handleExplore = useCallback((): void => {
    scrollToSection('workshop-projects');
  }, []);

  const handleScrollToArchive = useCallback((): void => {
    scrollToSection('workshop-archive');
  }, []);

  return (
    <main className={pageClass}>
      <WorkshopHeader hasVisited={hasVisited} onExplore={handleExplore} />
      <ProjectsSection onOpenProject={onOpenProject} onScrollToArchive={handleScrollToArchive} />
      <ArchiveIndexTable onOpenProject={onOpenProject} />
    </main>
  );
}
