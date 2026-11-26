import { AUTHOR_PROFILE } from '../core/data';
import styles from './GlobalFooter.module.css';

interface GlobalFooterProps {
  readonly onCopyEmail: () => void;
  readonly emailCopied: boolean;
}

const SOCIAL_LINKS: readonly { readonly label: string; readonly href: string }[] = [
  { label: 'GitHub', href: AUTHOR_PROFILE.githubUrl },
  { label: 'Substack', href: AUTHOR_PROFILE.substackUrl },
  { label: 'Instagram', href: AUTHOR_PROFILE.instagramUrl },
  { label: 'LinkedIn', href: AUTHOR_PROFILE.linkedinUrl },
];

/**
 * Global non-fixed footer displaying copyright and verified social/contact links.
 */
export function GlobalFooter({ onCopyEmail, emailCopied }: GlobalFooterProps) {
  return (
    <footer className={styles.footer}>
      <span>
        © 2026 {AUTHOR_PROFILE.name} · {AUTHOR_PROFILE.location}
      </span>

      <nav className={styles.links} aria-label="Acesso rápido">
        {SOCIAL_LINKS.map((item) => (
          <a
            key={item.label}
            className={styles.link}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {item.label}
          </a>
        ))}
        <button
          type="button"
          className={styles.link}
          onClick={onCopyEmail}
          title="Copiar endereço de email"
          aria-live="polite"
        >
          {emailCopied ? 'Email copiado ✓' : AUTHOR_PROFILE.email}
        </button>
      </nav>
    </footer>
  );
}
