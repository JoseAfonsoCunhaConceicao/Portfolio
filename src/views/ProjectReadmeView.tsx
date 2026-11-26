import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { AUTHOR_PROFILE } from '../core/data';
import type { ProjectEntry } from '../core/types';
import styles from './Views.module.css';
import detailStyles from './WritingView.module.css';

interface ProjectReadmeViewProps {
  readonly project: ProjectEntry;
  readonly onBack: () => void;
}

export function ProjectReadmeView({ project, onBack }: ProjectReadmeViewProps) {
  return (
    <main className={styles.page}>
      <div className={detailStyles.detailLayout}>
        <aside className={detailStyles.rail}>
          <button type="button" className={detailStyles.backBtn} onClick={onBack}>
            <ArrowLeft size={12} aria-hidden="true" />
            <span>Voltar a A Oficina</span>
          </button>

          <div className={detailStyles.railBlock}>
            <span>{project.repoPath}</span>
            <span>Release {project.releaseTag}</span>
            <span>{project.year}</span>
            <a
              className={detailStyles.railAccent}
              href={AUTHOR_PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span>Ver no GitHub</span>
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </div>

          <div className={detailStyles.railBlock}>
            {project.stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </aside>

        <article>
          <header className={detailStyles.docHeader}>
            <span className={styles.rowMono}>README.md</span>
            <h1 className={detailStyles.docTitle}>{project.title}</h1>
            <p className={styles.pageLead}>{project.tagline}</p>
          </header>

          <div className={detailStyles.docBody}>
            {project.readmeSections.map((section) => (
              <section key={section.id} className={detailStyles.docSection}>
                <h2>{section.heading}</h2>
                <p>{section.body}</p>
                {section.code !== undefined && (
                  <pre className={detailStyles.codeBlock}>
                    <code>{section.code}</code>
                  </pre>
                )}
              </section>
            ))}
          </div>
        </article>
      </div>
    </main>
  );
}
