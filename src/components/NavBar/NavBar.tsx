import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ThemeToggle } from '../ThemeToggle';
import styles from './NavBar.module.css';

/**
 * The public Storybook — the design system behind this site. In the main nav
 * (Ben, 2026-10-30) because the system is part of the portfolio, not a dev
 * tool. External, so it opens in a new tab and says so to screen readers.
 * Label shortens to "System" on phones to keep the row on one line.
 */
const DESIGN_SYSTEM_URL = 'https://system.viewbens.work';

const NAV_LINKS = [
  // Chat-first experiment (2026-10-29): Home is the work, reached by the
  // wordmark, so the nav carries the pages the chat links out to.
  { label: 'About', href: '/about' },
  { label: 'Resume', href: '/resume' },
  { label: 'Contact', href: '/contact' },
] as const;

/**
 * Experiments dropdown (Ben, 2026-12-07): side projects, before About. A
 * disclosure button, not an ARIA menu: Tab moves through the links, Escape
 * or a click outside closes it. The label shortens to "Exp" on phones, where
 * the row is already full.
 */
const EXPERIMENTS = [{ label: 'Ready About: Sailing', href: '/ready-about' }] as const;

function ExperimentsMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const root = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const active = EXPERIMENTS.some((e) => e.href === pathname);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <li
      ref={root}
      className={styles.menuItem}
      onBlur={(e) => {
        if (!root.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        className={[styles.link, styles.menuButton, active ? styles.linkActive : '']
          .filter(Boolean)
          .join(' ')}
        aria-expanded={open}
        aria-controls={id}
        aria-label="Experiments"
        onClick={() => setOpen((o) => !o)}
      >
        <span className={styles.labelFull} aria-hidden="true">
          Experiments
        </span>
        <span className={styles.labelShort} aria-hidden="true">
          Exp
        </span>
        <span className={styles.caret} aria-hidden="true">
          ▾
        </span>
      </button>
      <ul id={id} className={styles.menu} role="list" hidden={!open}>
        {EXPERIMENTS.map(({ label, href }) => (
          <li key={href}>
            <Link
              to={href}
              className={[styles.menuLink, pathname === href ? styles.linkActive : '']
                .filter(Boolean)
                .join(' ')}
              aria-current={pathname === href ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          </li>
        ))}
        {/* Phones only: the Design system link moves in here, because the
            row can't fit it next to Experiments and the theme toggle. */}
        <li className={styles.menuPhoneOnly}>
          <a
            href={DESIGN_SYSTEM_URL}
            className={styles.menuLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            Design system
            <span className={styles.external} aria-hidden="true">
              ↗
            </span>
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        </li>
      </ul>
    </li>
  );
}

export interface NavBarProps {
  /**
   * Override the active route check — pass the current pathname directly.
   * In production, wire this to your router's pathname (React Router, etc.).
   * In Storybook, pass the href string you want to mark active.
   * When omitted, falls back to window.location.pathname.
   */
  activePath?: string;
  className?: string;
}

export function NavBar({ activePath, className = '' }: NavBarProps) {
  const pathname =
    activePath !== undefined
      ? activePath
      : typeof window !== 'undefined'
        ? window.location.pathname
        : '';

  return (
    <header className={[styles.header, className].filter(Boolean).join(' ')}>
      <Link to="/" className={styles.wordmark} aria-label="BM_ — Ben Maxwell, Home">
        BM
        <span className={styles.underscore} aria-hidden="true">
          _
        </span>
      </Link>
      <div className={styles.right}>
        <nav aria-label="Site navigation">
          <ul className={styles.links} role="list">
            <ExperimentsMenu pathname={pathname} />
            {NAV_LINKS.map(({ label, href }) => {
              const isActive = pathname === href;
              return (
                <li key={href}>
                  <Link
                    to={href}
                    className={[styles.link, isActive ? styles.linkActive : '']
                      .filter(Boolean)
                      .join(' ')}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
            <li className={styles.rowSystem}>
              <a
                href={DESIGN_SYSTEM_URL}
                className={styles.link}
                target="_blank"
                rel="noopener noreferrer"
                // One accessible name at every width; the visible label swaps
                // with the viewport and is hidden from AT (WCAG 2.5.3: the
                // visible "System" is contained in the name).
                aria-label="Design system (opens in new tab)"
              >
                <span className={styles.labelFull} aria-hidden="true">
                  Design system
                </span>
                <span className={styles.labelShort} aria-hidden="true">
                  System
                </span>
                <span className={styles.external} aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
