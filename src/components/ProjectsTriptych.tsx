import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { assertCondition } from '../core/assert';
import type { ProjectEntry } from '../core/types';
import styles from './ProjectsTriptych.module.css';

interface ProjectsTriptychProps {
  readonly projects: readonly ProjectEntry[];
  readonly onOpenProject: (projectId: string) => void;
}

const PROJECT_MARKERS: Record<string, string> = {
  'highest-tower-builder': '01 / ALGORITMOS · RUST',
  'mini-transformer': '02 / ARQUITETURA · RISC-V',
  'invoice-system': '03 / SISTEMAS · C',
};

interface TriptychColumnProps {
  readonly project: ProjectEntry;
  readonly marker: string;
  readonly onOpenProject: (projectId: string) => void;
}

function TriptychColumn({ project, marker, onOpenProject }: TriptychColumnProps) {
  assertCondition(Boolean(project.id), 'Project ID must be valid');
  assertCondition(typeof onOpenProject === 'function', 'onOpenProject must be a function');

  return (
    <article
      className={styles.triptychCol}
      onClick={() => onOpenProject(project.id)}
      role="button"
      tabIndex={0}
      aria-label={`Ver monografia de ${project.title}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenProject(project.id);
        }
      }}
    >
      <div className={styles.colHeader}>
        <span className={styles.colMarker}>{marker}</span>
        <span className={styles.colYear}>{project.year}</span>
      </div>

      <div className={styles.colBody}>
        <h3 className={styles.colTitle}>{project.title}</h3>
        <p className={styles.colTagline}>{project.tagline}</p>
      </div>

      <div className={styles.colFooter}>
        <span className={styles.colAction}>
          <span>Ver monografia</span>
          <ArrowRight size={13} className={styles.colArrow} aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}

export function ProjectsTriptych({ projects, onOpenProject }: ProjectsTriptychProps) {
  assertCondition(Array.isArray(projects), 'projects must be an array');
  assertCondition(typeof onOpenProject === 'function', 'onOpenProject must be a function');

  const gridRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = gridRef.current;
    if (node === null || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const gridClass = isVisible ? `${styles.triptychGrid} ${styles.isVisible}` : styles.triptychGrid;

  return (
    <div ref={gridRef} className={gridClass} aria-label="Tríptico de projetos principais">
      {projects.map((project, idx) => (
        <TriptychColumn
          key={project.id}
          project={project}
          marker={PROJECT_MARKERS[project.id] ?? `0${idx + 1} / PROJETO`}
          onOpenProject={onOpenProject}
        />
      ))}
    </div>
  );
}
