import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { assertCondition } from '../core/assert';
import { AUTHOR_PROFILE } from '../core/data';
import type { ProjectEntry } from '../core/types';
import styles from './ProjectReadmeView.module.css';

interface ProjectReadmeViewProps {
  readonly project: ProjectEntry;
  readonly onBack: () => void;
}

interface SpecsRailProps {
  readonly project: ProjectEntry;
  readonly onBack: () => void;
}

function SpecsRail({ project, onBack }: SpecsRailProps) {
  assertCondition(Boolean(project.id), 'Project ID must be valid');
  assertCondition(typeof onBack === 'function', 'onBack must be a function');

  return (
    <aside className={styles.rail}>
      <button
        type="button"
        className={styles.backButton}
        onClick={onBack}
        aria-label="Voltar a A Oficina"
      >
        <ArrowLeft size={13} aria-hidden="true" />
        <span>Voltar a A Oficina</span>
      </button>

      <div className={styles.specsCard}>
        <h2 className={styles.specsTitle}>Especificações Técnicas</h2>

        <div className={styles.specRow}>
          <span className={styles.specLabel}>Repositório</span>
          <span className={styles.specValue}>{project.repoPath}</span>
        </div>

        <div className={styles.specRow}>
          <span className={styles.specLabel}>Versão</span>
          <span className={styles.specValue}>{project.releaseTag}</span>
        </div>

        <div className={styles.specRow}>
          <span className={styles.specLabel}>Ano</span>
          <span className={styles.specValue}>{project.year}</span>
        </div>

        <div className={styles.stackGroup}>
          <span className={styles.stackLabel}>Tecnologias</span>
          <div className={styles.stackList}>
            {project.stack.map((item) => (
              <span key={item} className={styles.stackTag}>
                {item}
              </span>
            ))}
          </div>
        </div>

        <a
          className={styles.githubLink}
          href={`${AUTHOR_PROFILE.githubUrl}/${project.id}`}
          target="_blank"
          rel="noreferrer"
        >
          <span>Ver código no GitHub</span>
          <ArrowUpRight size={12} aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}

interface MonographArticleProps {
  readonly project: ProjectEntry;
}

function MonographArticle({ project }: MonographArticleProps) {
  assertCondition(Boolean(project.title), 'Project title must be defined');
  assertCondition(Array.isArray(project.readmeSections), 'readmeSections must be an array');

  return (
    <article className={styles.article}>
      <header className={styles.monographHeader}>
        <span className={styles.monographBadge}>Monografia Técnica · README.md</span>
        <h1 className={styles.docTitle}>{project.title}</h1>
        <p className={styles.docTagline}>{project.tagline}</p>
      </header>

      <hr className={styles.docDivider} aria-hidden="true" />

      <div>
        {project.readmeSections.map((section) => (
          <section key={section.id} className={styles.docSection}>
            <h2 className={styles.sectionHeading}>{section.heading}</h2>
            <p className={styles.sectionBody}>{section.body}</p>

            {section.code !== undefined && (
              <div className={styles.codeContainer}>
                <div className={styles.codeHeader}>
                  <span>terminal</span>
                  <span>utf-8</span>
                </div>
                <pre className={styles.codeBlock}>
                  <code>{section.code}</code>
                </pre>
              </div>
            )}
          </section>
        ))}
      </div>
    </article>
  );
}

export function ProjectReadmeView({ project, onBack }: ProjectReadmeViewProps) {
  assertCondition(Boolean(project.id), 'Project must have valid ID');
  assertCondition(typeof onBack === 'function', 'onBack must be a valid function');

  return (
    <main className={styles.page}>
      <div className={styles.layout}>
        <SpecsRail project={project} onBack={onBack} />
        <MonographArticle project={project} />
      </div>
    </main>
  );
}
