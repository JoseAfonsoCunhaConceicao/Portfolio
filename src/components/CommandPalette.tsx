import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { filterCommands } from '../core/filter';
import type { CommandItem } from '../core/types';
import styles from './CommandPalette.module.css';

interface CommandPaletteProps {
  readonly isOpen: boolean;
  readonly items: readonly CommandItem[];
  readonly onClose: () => void;
  readonly onSelect: (commandId: string) => void;
}

interface CommandKeyContext {
  readonly event: React.KeyboardEvent<HTMLInputElement>;
  readonly filtered: readonly CommandItem[];
  readonly activeIndex: number;
  readonly setActiveIndex: React.Dispatch<React.SetStateAction<number>>;
  readonly onSelect: (id: string) => void;
}

function attachLightDismissFallback(dialog: HTMLDialogElement): () => void {
  if ('closedBy' in HTMLDialogElement.prototype) {
    return () => {};
  }

  const handleBackdropClick = (event: MouseEvent): void => {
    if (event.target !== dialog) {
      return;
    }
    const rect = dialog.getBoundingClientRect();
    const insideX = rect.left <= event.clientX && event.clientX <= rect.left + rect.width;
    const insideY = rect.top <= event.clientY && event.clientY <= rect.top + rect.height;
    if (!insideX || !insideY) {
      dialog.close();
    }
  };

  dialog.addEventListener('click', handleBackdropClick);
  return () => {
    dialog.removeEventListener('click', handleBackdropClick);
  };
}

function useDialogLifecycle(options: {
  readonly dialogRef: React.RefObject<HTMLDialogElement | null>;
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly onReset: () => void;
}): void {
  const { dialogRef, isOpen, onClose, onReset } = options;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog === null) {
      return;
    }
    if (isOpen && !dialog.open) {
      onReset();
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [dialogRef, isOpen, onReset]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog === null) {
      return;
    }
    const detachFallback = attachLightDismissFallback(dialog);
    dialog.addEventListener('close', onClose);
    return () => {
      detachFallback();
      dialog.removeEventListener('close', onClose);
    };
  }, [dialogRef, onClose]);
}

function CommandOptionList(props: {
  readonly items: readonly CommandItem[];
  readonly query: string;
  readonly activeIndex: number;
  readonly onHover: (index: number) => void;
  readonly onSelect: (id: string) => void;
}) {
  const { items, query, activeIndex, onHover, onSelect } = props;

  return (
    <ul className={styles.list} role="listbox" aria-label="Comandos disponíveis">
      {items.length === 0 && (
        <li className={styles.empty}>Sem resultados para “{query}”.</li>
      )}
      {items.map((item, idx) => {
        const btnClass =
          idx === activeIndex
            ? `${styles.itemBtn} ${styles.itemBtnActive}`
            : styles.itemBtn;
        return (
          <li key={item.id}>
            <button
              type="button"
              role="option"
              aria-selected={idx === activeIndex}
              className={btnClass}
              onMouseEnter={() => onHover(idx)}
              onClick={() => onSelect(item.id)}
            >
              <span className={styles.itemMain}>
                <span className={styles.itemLabel}>{item.label}</span>
                <span className={styles.itemGroup}>{item.group}</span>
              </span>
              <span className={styles.itemHint}>{item.hint}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function handleCommandKey(ctx: CommandKeyContext): void {
  const { event, filtered, activeIndex, setActiveIndex, onSelect } = ctx;
  if (filtered.length === 0) {
    return;
  }
  if (event.key === 'ArrowDown') {
    event.preventDefault();
    setActiveIndex((prev) => (prev + 1) % filtered.length);
  } else if (event.key === 'ArrowUp') {
    event.preventDefault();
    setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
  } else if (event.key === 'Enter') {
    event.preventDefault();
    const chosen = filtered[activeIndex];
    if (chosen !== undefined) {
      onSelect(chosen.id);
    }
  }
}

export function CommandPalette({
  isOpen,
  items,
  onClose,
  onSelect,
}: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const filtered = useMemo(() => filterCommands(items, query), [items, query]);
  const resetSearch = useCallback((): void => {
    setQuery('');
    setActiveIndex(0);
  }, []);

  useDialogLifecycle({ dialogRef, isOpen, onClose, onReset: resetSearch });

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <h2 id={titleId} className="visually-hidden">
        Paleta de comandos
      </h2>
      <div className={styles.header}>
        <Search size={16} className={styles.searchIcon} aria-hidden="true" />
        <input
          type="text"
          className={styles.input}
          placeholder="Ir para projeto, ensaio ou ação..."
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={(event) =>
            handleCommandKey({ event, filtered, activeIndex, setActiveIndex, onSelect })
          }
          autoFocus
        />
        <button type="button" className={styles.closeBtn} onClick={onClose}>
          ESC
        </button>
      </div>

      <CommandOptionList
        items={filtered}
        query={query}
        activeIndex={activeIndex}
        onHover={setActiveIndex}
        onSelect={onSelect}
      />
    </dialog>
  );
}
