import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { AUTHOR_PROFILE } from '../core/data';
import type { ChronicleEntry } from '../core/types';
import styles from './Views.module.css';
import detailStyles from './WritingView.module.css';

interface ChronicleViewProps {
  readonly entry: ChronicleEntry;
  readonly onBack: () => void;
}

export function ChronicleView({ entry, onBack }: ChronicleViewProps) {
  return (
    <>
      <div className="reading-progress" aria-hidden="true" />
      <main className={styles.page}>
        <div className={detailStyles.detailLayout}>
          <aside className={detailStyles.rail}>
            <button type="button" className={detailStyles.backBtn} onClick={onBack}>
              <ArrowLeft size={12} aria-hidden="true" />
              <span>Voltar a A Voz</span>
            </button>

            <div className={detailStyles.railBlock}>
              <span>{entry.date}</span>
              <span>{entry.category}</span>
              <span>{entry.readTimeMin} min de leitura</span>
              {entry.substackSynced && (
                <a
                  className={detailStyles.railAccent}
                  href={AUTHOR_PROFILE.substackUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Também no Substack</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              )}
            </div>
          </aside>

          <article>
            <header className={detailStyles.docHeader}>
              <span className={styles.rowMono}>{entry.category}</span>
              <h1 className={detailStyles.docSerifTitle}>{entry.title}</h1>
              <p className={styles.pageLead}>{entry.hook}</p>
            </header>

            <div className={detailStyles.docBody}>
              {entry.sections.map((section) => (
                <section key={section.id} className={detailStyles.docSection}>
                  {section.heading !== undefined && <h2>{section.heading}</h2>}
                  {section.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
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
    </>
  );
}
