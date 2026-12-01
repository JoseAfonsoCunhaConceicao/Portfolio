import { useCallback } from 'react';
import { ArrowRight } from 'lucide-react';
import { assertCondition } from '../core/assert';
import { CHRONICLES, PROJECTS } from '../core/data';
import { useSessionVisited } from '../hooks/useSessionVisited';
import type { ChronicleEntry, ProjectEntry, RouteId } from '../core/types';
import styles from './HomeView.module.css';

interface HomeViewProps {
  readonly onOpenProject: (projectId: string) => void;
  readonly onOpenChronicle: (chronicleId: string) => void;
  readonly onNavigate: (route: RouteId) => void;
}

function smoothScrollToTarget(durationMs = 850): void {
  assertCondition(durationMs > 0, 'durationMs must be positive');
  if (typeof window === 'undefined') {
    return;
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const startY = window.scrollY;
  const distance = maxScroll - startY;

  if (prefersReduced || Math.abs(distance) < 2) {
    window.scrollTo(0, maxScroll);
    return;
  }

  let startTime: number | null = null;
  const easeOutCubic = (x: number): number => 1 - Math.pow(1 - x, 3);

  const step = (now: number): void => {
    if (startTime === null) {
      startTime = now;
    }
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / durationMs);
    const eased = easeOutCubic(progress);
    window.scrollTo(0, startY + distance * eased);

    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };

  window.requestAnimationFrame(step);
}

interface HeroSectionProps {
  readonly onExplore: () => void;
  readonly hasVisited: boolean;
}

function HeroSection({ onExplore, hasVisited }: HeroSectionProps) {
  assertCondition(typeof onExplore === 'function', 'onExplore must be a function');
  assertCondition(typeof hasVisited === 'boolean', 'hasVisited must be a boolean');

  const heroClass = hasVisited ? `${styles.heroBand} ${styles.heroBandVisited}` : styles.heroBand;

  return (
    <section className={heroClass} aria-label="Introdução">
      <h1 className={styles.heroTitle}>
        Segurança no software, personalidade nas palavras
      </h1>

      <p className={styles.heroAside}>
        <span>Sistemas &amp; Arquitetura</span>
        <span className={styles.heroDot} aria-hidden="true">·</span>
        <span>Crónicas Independentes</span>
        <span className={styles.heroDot} aria-hidden="true">·</span>
        <span>Lisboa</span>
      </p>

      <button
        type="button"
        onClick={onExplore}
        className={styles.scrollCue}
        aria-label="Ver destaques"
      >
        <span>Explorar</span>
        <span className={styles.scrollArrow} aria-hidden="true">↓</span>
      </button>
    </section>
  );
}

interface ProjectColumnProps {
  readonly project: ProjectEntry;
  readonly onOpenProject: (projectId: string) => void;
}

function ProjectColumn({ project, onOpenProject }: ProjectColumnProps) {
  assertCondition(Boolean(project.id), 'Project ID must be valid');
  assertCondition(typeof onOpenProject === 'function', 'onOpenProject must be a function');

  return (
    <article
      className={styles.diptychCol}
      onClick={() => onOpenProject(project.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenProject(project.id);
        }
      }}
    >
      <div className={styles.diptychHeader}>
        <span className={styles.diptychMarker}>01 / A OFICINA</span>
        <span className={styles.diptychYear}>{project.year}</span>
      </div>
      <div className={styles.diptychBody}>
        <h2 className={styles.diptychSansTitle}>{project.title}</h2>
        <p className={styles.diptychDesc}>{project.tagline}</p>
      </div>
      <div className={styles.diptychFooter}>
        <span className={styles.diptychAction}>
          <span>Ver projeto</span>
          <ArrowRight size={13} className={styles.diptychArrow} aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}

interface ChronicleColumnProps {
  readonly chronicle: ChronicleEntry;
  readonly year: string;
  readonly onOpenChronicle: (chronicleId: string) => void;
}

function ChronicleColumn({ chronicle, year, onOpenChronicle }: ChronicleColumnProps) {
  assertCondition(Boolean(chronicle.id), 'Chronicle ID must be valid');
  assertCondition(typeof onOpenChronicle === 'function', 'onOpenChronicle must be a function');

  return (
    <article
      className={`${styles.diptychCol} ${styles.diptychColEditorial}`}
      onClick={() => onOpenChronicle(chronicle.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenChronicle(chronicle.id);
        }
      }}
    >
      <div className={styles.diptychHeader}>
        <span className={styles.diptychMarker}>02 / A VOZ</span>
        <span className={styles.diptychYear}>{year}</span>
      </div>
      <div className={styles.diptychBody}>
        <h2 className={styles.diptychSerifTitle}>{chronicle.title}</h2>
        <p className={styles.diptychDesc}>{chronicle.hook}</p>
      </div>
      <div className={styles.diptychFooter}>
        <span className={styles.diptychAction}>
          <span>Ler crónica</span>
          <ArrowRight size={13} className={styles.diptychArrow} aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}

interface ArchiveInvitationProps {
  readonly onNavigate: (route: RouteId) => void;
}

function ArchiveInvitation({ onNavigate }: ArchiveInvitationProps) {
  assertCondition(typeof onNavigate === 'function', 'onNavigate must be a function');

  return (
    <div className={styles.archiveInvitation}>
      <p className={styles.invitationText}>
        <span>Explore o arquivo completo n&apos;</span>
        <button
          type="button"
          className={styles.invitationLink}
          onClick={() => onNavigate('workshop')}
        >
          A Oficina
        </button>
        <span>{' '}e n&apos;</span>
        <button
          type="button"
          className={styles.invitationLink}
          onClick={() => onNavigate('voice')}
        >
          A Voz
        </button>
      </p>
    </div>
  );
}

interface DiptychSectionProps {
  readonly project: ProjectEntry;
  readonly chronicle: ChronicleEntry;
  readonly chronicleYear: string;
  readonly onOpenProject: (projectId: string) => void;
  readonly onOpenChronicle: (chronicleId: string) => void;
  readonly onNavigate: (route: RouteId) => void;
}

function DiptychSection(props: DiptychSectionProps) {
  return (
    <section id="destaques" className={styles.glimpseBand} aria-label="Destaques selecionados">
      <div className={styles.diptychGrid}>
        <ProjectColumn project={props.project} onOpenProject={props.onOpenProject} />
        <ChronicleColumn
          chronicle={props.chronicle}
          year={props.chronicleYear}
          onOpenChronicle={props.onOpenChronicle}
        />
      </div>
      <ArchiveInvitation onNavigate={props.onNavigate} />
    </section>
  );
}

export function HomeView({ onOpenProject, onOpenChronicle, onNavigate }: HomeViewProps) {
  assertCondition(typeof onOpenProject === 'function', 'onOpenProject must be a function');
  assertCondition(typeof onOpenChronicle === 'function', 'onOpenChronicle must be a function');
  assertCondition(typeof onNavigate === 'function', 'onNavigate must be a function');

  const hasVisited = useSessionVisited('inicio');
  const bestProject = PROJECTS.find((item) => item.isBest) ?? PROJECTS[0];
  const latestChronicle = CHRONICLES[0];
  const chronicleYear = latestChronicle.date.split('.')[0];

  const handleExplore = useCallback(() => {
    smoothScrollToTarget();
  }, []);

  return (
    <main className={styles.homePage}>
      <HeroSection onExplore={handleExplore} hasVisited={hasVisited} />
      <DiptychSection
        project={bestProject}
        chronicle={latestChronicle}
        chronicleYear={chronicleYear}
        onOpenProject={onOpenProject}
        onOpenChronicle={onOpenChronicle}
        onNavigate={onNavigate}
      />
    </main>
  );
}
