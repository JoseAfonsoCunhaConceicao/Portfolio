import { FINISHED_UTILITIES, PROJECTS } from '../core/data';
import styles from './Views.module.css';

interface WorkshopViewProps {
  readonly onOpenProject: (projectId: string) => void;
}

export function WorkshopView({ onOpenProject }: WorkshopViewProps) {
  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageHeading}>A Oficina</h1>
          <p className={styles.pageLead}>
            Projetos terminados, ferramentas de linha de comandos e estudos técnicos. Abre
            qualquer entrada para consultar o README completo.
          </p>
        </div>
        <span className={styles.syncNote}>
          GitHub build-sync · {PROJECTS.length} projetos
        </span>
      </header>

      <section className={styles.section} aria-labelledby="workshop-projects">
        <h2 id="workshop-projects" className={styles.sectionLabel}>
          Projetos Concluídos
        </h2>

        <ul className={styles.rowList}>
          {PROJECTS.map((project) => (
            <li key={project.id}>
              <button
                type="button"
                className={styles.workshopRow}
                onClick={() => onOpenProject(project.id)}
              >
                <span className={styles.rowMono}>{project.year}</span>
                <span className={styles.rowTitle}>{project.title}</span>
                <span className={styles.rowDesc}>{project.tagline}</span>
                <span className={styles.rowMono}>
                  {project.stack[0]} · {project.releaseTag} →
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="workshop-utilities">
        <h2 id="workshop-utilities" className={styles.sectionLabel}>
          Utilitários &amp; Trabalhos Concluídos
        </h2>

        <ul className={styles.utilGrid}>
          {FINISHED_UTILITIES.map((item) => (
            <li key={item.id} className={styles.utilCard}>
              <div className={styles.utilTop}>
                <span className={styles.rowTitle}>{item.title}</span>
                <span className={styles.rowMono}>
                  {item.language} · {item.year}
                </span>
              </div>
              <p className={styles.utilDesc}>{item.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
