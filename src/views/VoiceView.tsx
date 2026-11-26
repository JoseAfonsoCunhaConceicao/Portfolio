import { useMemo, useState } from 'react';
import { AUTHOR_PROFILE, CHRONICLES } from '../core/data';
import { filterChroniclesByCategory } from '../core/filter';
import type { ChronicleCategory } from '../core/types';
import styles from './Views.module.css';
import voiceStyles from './WritingView.module.css';

interface VoiceViewProps {
  readonly onOpenChronicle: (chronicleId: string) => void;
}

const CATEGORIES: readonly ChronicleCategory[] = [
  'Todas',
  'Crónicas',
  'Benfica',
  'Software',
];

export function VoiceView({ onOpenChronicle }: VoiceViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<ChronicleCategory>('Todas');

  const visibleChronicles = useMemo(
    () => filterChroniclesByCategory(CHRONICLES, selectedCategory),
    [selectedCategory],
  );

  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageHeading}>A Voz</h1>
          <p className={styles.pageLead}>
            Crónicas sobre o Benfica, a cidade, e apontamentos sobre engenharia de software.
          </p>
        </div>
        <span className={styles.syncNote}>
          Em paralelo no{' '}
          <a
            className={styles.actionLink}
            href={AUTHOR_PROFILE.substackUrl}
            target="_blank"
            rel="noreferrer"
          >
            Substack
          </a>{' '}
          e arquivo no{' '}
          <a
            className={styles.actionLink}
            href={AUTHOR_PROFILE.instagramUrl}
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
        </span>
      </header>

      <div className={voiceStyles.filterRow} role="tablist" aria-label="Filtrar crónicas">
        {CATEGORIES.map((category) => {
          const active = category === selectedCategory;
          const tabClass = active
            ? `${voiceStyles.filterTab} ${voiceStyles.filterTabActive}`
            : voiceStyles.filterTab;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              className={tabClass}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          );
        })}
      </div>

      <ul className={styles.rowList}>
        {visibleChronicles.map((entry) => (
          <li key={entry.id}>
            <button
              type="button"
              className={styles.workshopRow}
              onClick={() => onOpenChronicle(entry.id)}
            >
              <span className={styles.rowMono}>{entry.date}</span>
              <span className={voiceStyles.voiceTitle}>{entry.title}</span>
              <span className={styles.rowDesc}>{entry.hook}</span>
              <span className={styles.rowMono}>
                {entry.category} · {entry.readTimeMin} min
              </span>
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
