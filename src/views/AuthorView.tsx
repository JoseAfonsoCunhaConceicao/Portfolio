import {
  AUTHOR_PROFILE,
  EDUCATION_HISTORY,
  EXPERIENCE_HISTORY,
  LANGUAGES_SPOKEN,
  TECHNICAL_SKILLS,
} from '../core/data';
import styles from './Views.module.css';
import authorStyles from './WritingView.module.css';

export function AuthorView() {
  return (
    <main className={styles.page}>
      <div className={authorStyles.authorGrid}>
        <aside className={authorStyles.authorSide}>
          <div>
            <h1 className={styles.pageHeading}>{AUTHOR_PROFILE.name}</h1>
            <p className={authorStyles.timelineOrg}>{AUTHOR_PROFILE.headline}</p>
            <p className={styles.syncNote}>{AUTHOR_PROFILE.location}</p>
            <p className={styles.pageLead}>{AUTHOR_PROFILE.summary}</p>
          </div>

          {TECHNICAL_SKILLS.map((group) => (
            <div key={group.group} className={authorStyles.skillGroup}>
              <div className={authorStyles.skillLabel}>{group.group}</div>
              <ul className={authorStyles.skillList}>
                {group.items.map((item) => (
                  <li key={item} className={authorStyles.skillChip}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className={authorStyles.skillGroup}>
            <div className={authorStyles.skillLabel}>Idiomas</div>
            <p className={authorStyles.timelineSummary}>{LANGUAGES_SPOKEN.join(' · ')}</p>
          </div>
        </aside>

        <div>
          <section className={authorStyles.timelineBlock} aria-labelledby="author-exp">
            <h2 id="author-exp" className={styles.sectionLabel}>
              Experiência &amp; Atividades
            </h2>
            {EXPERIENCE_HISTORY.map((item) => (
              <article key={item.title} className={authorStyles.timelineRow}>
                <span className={styles.rowMono}>{item.period}</span>
                <div>
                  <h3 className={styles.rowTitle}>{item.title}</h3>
                  <div className={authorStyles.timelineOrg}>{item.organization}</div>
                  <p className={authorStyles.timelineSummary}>{item.summary}</p>
                </div>
              </article>
            ))}
          </section>

          <section className={authorStyles.timelineBlock} aria-labelledby="author-edu">
            <h2 id="author-edu" className={styles.sectionLabel}>
              Formação Académica
            </h2>
            {EDUCATION_HISTORY.map((item) => (
              <article key={item.title} className={authorStyles.timelineRow}>
                <span className={styles.rowMono}>{item.period}</span>
                <div>
                  <h3 className={styles.rowTitle}>{item.title}</h3>
                  <div className={authorStyles.timelineOrg}>{item.organization}</div>
                  <p className={authorStyles.timelineSummary}>{item.summary}</p>
                </div>
              </article>
            ))}
          </section>
        </div>
      </div>
    </main>
  );
}
