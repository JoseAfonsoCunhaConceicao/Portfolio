import { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';
import { AUTHOR_PROFILE } from '../core/data';
import type { RouteId } from '../core/types';
import styles from './MobileMenuDialog.module.css';

interface MobileMenuDialogProps {
  readonly isOpen: boolean;
  readonly activeRoute: RouteId;
  readonly items: readonly { readonly id: RouteId; readonly label: string }[];
  readonly onClose: () => void;
  readonly onNavigate: (route: RouteId) => void;
}

function attachBackdropFallback(dialog: HTMLDialogElement): () => void {
  if ('closedBy' in HTMLDialogElement.prototype) {
    return () => {};
  }
  const onClick = (event: MouseEvent): void => {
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
  dialog.addEventListener('click', onClick);
  return () => dialog.removeEventListener('click', onClick);
}

export function MobileMenuDialog({
  isOpen,
  activeRoute,
  items,
  onClose,
  onNavigate,
}: MobileMenuDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog === null) {
      return;
    }
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog === null) {
      return;
    }
    const detach = attachBackdropFallback(dialog);
    dialog.addEventListener('close', onClose);
    return () => {
      detach();
      dialog.removeEventListener('close', onClose);
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.drawerDialog}
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className={styles.drawerTop}>
        <span id={titleId} className={styles.drawerTitle}>
          {AUTHOR_PROFILE.name}
        </span>
        <button
          type="button"
          className={styles.drawerClose}
          onClick={onClose}
          aria-label="Fechar menu"
        >
          <X size={14} aria-hidden="true" />
        </button>
      </div>

      <nav className={styles.drawerList} aria-label="Menu móvel">
        {items.map((item) => {
          const active = item.id === activeRoute;
          const cls = active
            ? `${styles.drawerLink} ${styles.drawerLinkActive}`
            : styles.drawerLink;
          return (
            <button
              key={item.id}
              type="button"
              className={cls}
              onClick={() => {
                onNavigate(item.id);
                onClose();
              }}
            >
              <span>{item.label}</span>
              <span>→</span>
            </button>
          );
        })}
      </nav>
    </dialog>
  );
}
