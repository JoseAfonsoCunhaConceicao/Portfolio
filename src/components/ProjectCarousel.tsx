import { useCallback, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { assertCondition } from '../core/assert';
import type { LensMapOptions } from '../core/lens';
import type { ProjectEntry } from '../core/types';
import { LiquidGlassFilter } from './LiquidGlassFilter';
import styles from './ProjectCarousel.module.css';

interface ProjectCarouselProps {
  readonly projects: readonly ProjectEntry[];
  readonly onOpenProject: (projectId: string) => void;
}

const CAROUSEL_LENS_MAP: LensMapOptions = {
  width: 580,
  height: 400,
  cornerRadius: 20,
  bezel: 18,
};

function getSlotClass(index: number, activeIndex: number, total: number): string {
  assertCondition(index >= 0, 'index must be non-negative');
  assertCondition(total > 0, 'total must be positive');

  const offset = (index - activeIndex + total) % total;
  if (offset === 0) return `${styles.cardSlot} ${styles.slotCenter}`;
  if (offset === 1) return `${styles.cardSlot} ${styles.slotRight}`;
  return `${styles.cardSlot} ${styles.slotLeft}`;
}

function getSnippet(project: ProjectEntry): string {
  assertCondition(Boolean(project.id), 'project.id must be defined');
  assertCondition(Array.isArray(project.readmeSections), 'readmeSections must be array');

  const section = project.readmeSections.find((item) => Boolean(item.code));
  if (section?.code !== undefined) {
    return section.code.split('\n').slice(0, 2).join('\n');
  }
  return project.tagline;
}

interface ProjectCardProps {
  readonly project: ProjectEntry;
  readonly index: number;
  readonly isCenter: boolean;
  readonly slotClass: string;
  readonly onSelect: () => void;
  readonly onOpen: () => void;
}

function ProjectCard(props: ProjectCardProps) {
  const { project, index, isCenter, slotClass, onSelect, onOpen } = props;
  assertCondition(Boolean(project.title), 'project title must exist');
  assertCondition(typeof onSelect === 'function', 'onSelect must be a function');

  const snippet = getSnippet(project);
  const indexLabel = `01.${index + 1} / ARQUITETURA`;

  return (
    <div
      className={slotClass}
      onClick={isCenter ? undefined : onSelect}
      role={isCenter ? 'region' : 'button'}
      tabIndex={isCenter ? -1 : 0}
      aria-label={isCenter ? `Projeto em foco: ${project.title}` : `Ver ${project.title}`}
      onKeyDown={(e) => {
        if (!isCenter && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onSelect();
        }
      }}
    >
      <article className={styles.cardGlass}>
        <div className={styles.cardTop}>
          <span className={styles.cardIndex}>{indexLabel}</span>
          <span className={styles.cardYear}>
            {project.releaseTag} · {project.year}
          </span>
        </div>

        <div className={styles.cardBody}>
          <h3 className={styles.cardTitle}>{project.title}</h3>
          <p className={styles.cardTagline}>{project.tagline}</p>
          <pre className={styles.cardSnippet} aria-hidden="true">
            <code>{snippet}</code>
          </pre>
        </div>

        <div className={styles.cardBottom}>
          <div className={styles.cardStack}>
            {project.stack.map((item) => (
              <span key={item} className={styles.stackTag}>
                {item}
              </span>
            ))}
          </div>

          {isCenter && (
            <button
              type="button"
              className={styles.cardAction}
              onClick={(e) => {
                e.stopPropagation();
                onOpen();
              }}
              aria-label={`Abrir monografia do projeto ${project.title}`}
            >
              <span>Monografia</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </button>
          )}
        </div>
      </article>
    </div>
  );
}

export function ProjectCarousel({ projects, onOpenProject }: ProjectCarouselProps) {
  assertCondition(Array.isArray(projects), 'projects must be an array');
  assertCondition(typeof onOpenProject === 'function', 'onOpenProject must be a function');

  const [activeIndex, setActiveIndex] = useState(0);
  const total = projects.length;

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const activeProject = projects[activeIndex];

  return (
    <section className={styles.carouselStage} aria-label="Carrossel de Projetos">
      <LiquidGlassFilter
        filterId="liquid-glass-carousel"
        width={580}
        height={400}
        lensMap={CAROUSEL_LENS_MAP}
        refraction={75}
        blur={14}
        maxScale={20}
      />

      <div className={styles.cardsTrack}>
        {projects.map((project, idx) => {
          const isCenter = idx === activeIndex;
          const slotClass = getSlotClass(idx, activeIndex, total);
          return (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              isCenter={isCenter}
              slotClass={slotClass}
              onSelect={() => setActiveIndex(idx)}
              onOpen={() => onOpenProject(project.id)}
            />
          );
        })}
      </div>

      <nav className={styles.navBar} aria-label="Navegação dos projetos">
        <button
          type="button"
          className={styles.navArrowBtn}
          onClick={handlePrev}
          aria-label="Projeto anterior"
        >
          <ArrowLeft size={15} aria-hidden="true" />
        </button>

        <span className={styles.navStatus} aria-live="polite">
          <span className={styles.statusActive}>
            0{activeIndex + 1}
          </span>
          {' / 0'}{total} · {activeProject.title.toUpperCase()}
        </span>

        <button
          type="button"
          className={styles.navArrowBtn}
          onClick={handleNext}
          aria-label="Projeto seguinte"
        >
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      </nav>
    </section>
  );
}
