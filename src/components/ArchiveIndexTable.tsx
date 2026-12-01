import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { assertCondition } from '../core/assert';
import { AUTHOR_PROFILE } from '../core/data';
import styles from './ArchiveIndexTable.module.css';

export interface ArchiveItem {
  readonly id: string;
  readonly year: string;
  readonly title: string;
  readonly category: string;
  readonly stack: string;
  readonly type: 'monograph' | 'external';
  readonly url?: string;
}

const ARCHIVE_ITEMS: readonly ArchiveItem[] = [
  {
    id: 'kestrel',
    year: '2026',
    title: 'Kestrel',
    category: 'Sistemas & Compiladores',
    stack: 'TypeScript · Rust',
    type: 'monograph',
  },
  {
    id: 'dot-check',
    year: '2026',
    title: 'dot-check',
    category: 'Ferramenta CLI',
    stack: 'Rust',
    type: 'external',
    url: `${AUTHOR_PROFILE.githubUrl}/dot-check`,
  },
  {
    id: 'forma-studio',
    year: '2025',
    title: 'Forma Studio',
    category: 'Áudio DSP & Síntese',
    stack: 'React · WebAudio',
    type: 'monograph',
  },
  {
    id: 'caderno-sync',
    year: '2025',
    title: 'Caderno Sync',
    category: 'Dados & CRDT',
    stack: 'TypeScript · WASM',
    type: 'monograph',
  },
  {
    id: 'min-http',
    year: '2025',
    title: 'min-http',
    category: 'Rede & Protocolos',
    stack: 'C / POSIX',
    type: 'external',
    url: `${AUTHOR_PROFILE.githubUrl}/min-http`,
  },
  {
    id: 'grid-12',
    year: '2025',
    title: 'grid-12',
    category: 'Utilitário Web',
    stack: 'TypeScript · DOM',
    type: 'external',
    url: `${AUTHOR_PROFILE.githubUrl}/grid-12`,
  },
  {
    id: 'menubar-timer',
    year: '2024',
    title: 'menubar-timer',
    category: 'Nativo macOS',
    stack: 'Swift',
    type: 'external',
    url: `${AUTHOR_PROFILE.githubUrl}/menubar-timer`,
  },
  {
    id: 'pulse-watch',
    year: '2024',
    title: 'pulse-watch',
    category: 'Monitorização & CLI',
    stack: 'Rust',
    type: 'external',
    url: `${AUTHOR_PROFILE.githubUrl}/pulse-watch`,
  },
];

interface ArchiveRowProps {
  readonly item: ArchiveItem;
  readonly onOpenProject: (projectId: string) => void;
}

function ArchiveRow({ item, onOpenProject }: ArchiveRowProps) {
  assertCondition(Boolean(item.id), 'item.id must be defined');
  assertCondition(typeof onOpenProject === 'function', 'onOpenProject must be a function');

  const handleClick = (): void => {
    if (item.type === 'monograph') {
      onOpenProject(item.id);
    } else if (item.url !== undefined && typeof window !== 'undefined') {
      window.open(item.url, '_blank', 'noreferrer');
    }
  };

  const actionText = item.type === 'monograph' ? 'Monografia' : 'GitHub';

  return (
    <button
      type="button"
      className={styles.tableRow}
      onClick={handleClick}
      aria-label={`Abrir ${item.title} (${actionText})`}
    >
      <span className={styles.colYear}>{item.year}</span>
      <span className={styles.colTitle}>
        <span className={styles.titleText}>{item.title}</span>
      </span>
      <span className={styles.colCategory}>{item.category}</span>
      <span className={styles.colStack}>{item.stack}</span>
      <span className={styles.colAction}>
        <span>{actionText}</span>
        {item.type === 'monograph' ? (
          <ArrowRight size={13} className={styles.actionArrow} aria-hidden="true" />
        ) : (
          <ArrowUpRight size={13} className={styles.actionArrow} aria-hidden="true" />
        )}
      </span>
    </button>
  );
}

interface FilterGroupPillsProps {
  readonly label: string;
  readonly options: readonly string[];
  readonly selected: string | null;
  readonly isOpen: boolean;
  readonly onToggle: (value: string) => void;
}

function FilterGroupPills({ label, options, selected, isOpen, onToggle }: FilterGroupPillsProps) {
  assertCondition(label.length > 0, 'label must not be empty');
  assertCondition(options.length > 0, 'options must not be empty');

  const groupRef = useRef<HTMLDivElement | null>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const prevSelectedRef = useRef<string | null>(selected);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, slide: false });

  useLayoutEffect(() => {
    const hadSelection = prevSelectedRef.current !== null;
    prevSelectedRef.current = selected;
    if (selected === null) return;
    const btn = btnRefs.current[selected];
    if (btn !== null && btn !== undefined) {
      setIndicator({ left: btn.offsetLeft, width: btn.offsetWidth, slide: hadSelection });
    }
  }, [selected, isOpen]);

  return (
    <div ref={groupRef} className={styles.filterGroup}>
      <span className={styles.filterGroupLabel}>{label}</span>
      {options.map((opt) => (
        <button
          key={opt}
          ref={(el) => { btnRefs.current[opt] = el; }}
          type="button"
          tabIndex={isOpen ? 0 : -1}
          className={`${styles.filterChip} ${selected === opt ? styles.filterChipActive : ''}`}
          onClick={() => onToggle(opt)}
        >
          {opt}
        </button>
      ))}
      <span
        className={styles.groupIndicator}
        style={{
          width: `${indicator.width}px`,
          transform: `translateX(${indicator.left}px)`,
          opacity: selected !== null ? 1 : 0,
          transitionProperty: indicator.slide ? 'transform, width, opacity' : 'opacity',
        }}
        aria-hidden="true"
      />
    </div>
  );
}

interface PaginationNavProps {
  readonly totalPages: number;
  readonly safePage: number;
  readonly onSelectPage: (page: number) => void;
}

function PaginationNav({ totalPages, safePage, onSelectPage }: PaginationNavProps) {
  assertCondition(totalPages > 1, 'totalPages must be > 1');
  assertCondition(safePage >= 0, 'safePage must be non-negative');

  const btnRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const btn = btnRefs.current[safePage];
    if (btn !== null && btn !== undefined) {
      setIndicator({ left: btn.offsetLeft, width: btn.offsetWidth });
    }
  }, [safePage, totalPages]);

  return (
    <nav className={styles.pagination} aria-label="Paginação do registo">
      {Array.from({ length: totalPages }, (_, idx) => {
        const label = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
        const active = idx === safePage;
        return (
          <span key={label} className={styles.pageItem}>
            {idx > 0 && <span className={styles.pageDot} aria-hidden="true">·</span>}
            <button
              ref={(el) => { btnRefs.current[idx] = el; }}
              type="button"
              className={`${styles.pageNumBtn} ${active ? styles.pageNumBtnActive : ''}`}
              onClick={() => onSelectPage(idx)}
              aria-current={active ? 'page' : undefined}
              aria-label={`Página ${idx + 1}`}
            >
              {label}
            </button>
          </span>
        );
      })}
      <span
        className={styles.pageIndicator}
        style={{ width: `${indicator.width}px`, transform: `translateX(${indicator.left}px)` }}
        aria-hidden="true"
      />
    </nav>
  );
}

const PAGE_SIZE = 7;
const YEAR_OPTIONS = ['2026', '2025', '2024'] as const;
const STACK_OPTIONS = ['TypeScript', 'Rust', 'React', 'C / POSIX', 'Swift'] as const;

interface ArchiveIndexTableProps {
  readonly onOpenProject: (projectId: string) => void;
}

export function ArchiveIndexTable({ onOpenProject }: ArchiveIndexTableProps) {
  assertCondition(typeof onOpenProject === 'function', 'onOpenProject must be a function');
  assertCondition(ARCHIVE_ITEMS.length > 0, 'ARCHIVE_ITEMS must not be empty');

  const [page, setPage] = useState(0);
  const [pageDir, setPageDir] = useState<'forward' | 'backward' | 'none'>('none');
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedYear, setSelectedYear] = useState<string | null>(null);
  const [selectedStack, setSelectedStack] = useState<string | null>(null);
  const filterWrapRef = useRef<HTMLDivElement | null>(null);
  const filterInlineRef = useRef<HTMLDivElement | null>(null);
  const [expandedWidth, setExpandedWidth] = useState(620);

  useLayoutEffect(() => {
    if (filterInlineRef.current !== null) {
      setExpandedWidth(filterInlineRef.current.scrollWidth + 56);
    }
  }, []);

  const filteredItems = useMemo(() => {
    return ARCHIVE_ITEMS.filter((item) => {
      const matchYear = selectedYear === null || item.year === selectedYear;
      const matchStack = selectedStack === null || item.stack.includes(selectedStack);
      return matchYear && matchStack;
    });
  }, [selectedYear, selectedStack]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const visibleItems = filteredItems.slice(safePage * PAGE_SIZE, (safePage + 1) * PAGE_SIZE);
  const totalCount = filteredItems.length < 10 ? `0${filteredItems.length}` : `${filteredItems.length}`;
  const hasActiveFilter = selectedYear !== null || selectedStack !== null;

  const handleSelectPage = (nextPage: number) => {
    setPageDir(nextPage > safePage ? 'forward' : 'backward');
    setPage(nextPage);
  };

  const bodyClass = pageDir === 'forward'
    ? `${styles.tableBody} ${styles.tableBodyForward}`
    : pageDir === 'backward'
      ? `${styles.tableBody} ${styles.tableBodyBackward}`
      : styles.tableBody;

  return (
    <section id="workshop-archive" className={styles.archiveSection} aria-label="Registo de engenharia">
      <header className={styles.archiveHeader}>
        <div ref={filterWrapRef} className={styles.filterWrap}>
          <div
            className={`${styles.filterBar} ${filterOpen ? styles.filterBarOpen : ''}`}
            style={{ width: filterOpen ? `${expandedWidth}px` : '44px' }}
          >
            <button
              type="button"
              className={`${styles.filterPill} ${filterOpen ? styles.filterPillActive : ''} ${hasActiveFilter ? styles.filterPillFiltered : ''}`}
              onClick={() => setFilterOpen((prev) => !prev)}
              aria-expanded={filterOpen}
              aria-label={filterOpen ? 'Fechar filtros' : 'Filtrar registo por ano e stack'}
            >
              {filterOpen ? (
                <X size={14} aria-hidden="true" />
              ) : (
                <SlidersHorizontal size={14} aria-hidden="true" />
              )}
            </button>

          <div
            ref={filterInlineRef}
            className={`${styles.filterInline} ${filterOpen ? styles.filterInlineOpen : ''}`}
            role="region" aria-label="Opções de filtro" aria-hidden={!filterOpen}
          >
              <FilterGroupPills
                label="Ano"
                options={YEAR_OPTIONS}
                selected={selectedYear}
                isOpen={filterOpen}
                onToggle={(year) => { setSelectedYear((prev) => (prev === year ? null : year)); setPage(0); }}
              />
              <span className={styles.filterSep} aria-hidden="true" />
              <FilterGroupPills
                label="Stack"
                options={STACK_OPTIONS}
                selected={selectedStack}
                isOpen={filterOpen}
                onToggle={(stack) => { setSelectedStack((prev) => (prev === stack ? null : stack)); setPage(0); }}
              />
              <button
                type="button"
                tabIndex={filterOpen ? 0 : -1}
                disabled={!hasActiveFilter}
                className={styles.clearBtn}
                onClick={() => {
                  setSelectedYear(null);
                  setSelectedStack(null);
                  setPage(0);
                }}
                aria-label="Limpar filtros"
                title="Limpar filtros"
              >
                <RotateCcw size={13} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <span className={styles.archiveCount}>
          [ {totalCount} ENTRADAS ]
        </span>
      </header>

      <div className={styles.tableRoot} role="region" aria-label="Tabela de projetos e utilitários">
        <div className={styles.tableHeaderRow} aria-hidden="true">
          <span>Ano</span>
          <span>Projeto / Software</span>
          <span>Domínio &amp; Arquitetura</span>
          <span>Stack</span>
          <span style={{ textAlign: 'right' }}>Acesso</span>
        </div>

        <div key={safePage} className={bodyClass}>
          {visibleItems.length > 0 ? (
            visibleItems.map((item) => (
              <ArchiveRow key={item.id} item={item} onOpenProject={onOpenProject} />
            ))
          ) : (
            <div className={styles.emptyRow}>
              Nenhum projeto encontrado com estes filtros.
            </div>
          )}
        </div>
      </div>

      {totalPages > 1 && (
        <PaginationNav totalPages={totalPages} safePage={safePage} onSelectPage={handleSelectPage} />
      )}
    </section>
  );
}
