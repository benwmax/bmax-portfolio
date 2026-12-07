import styles from './CaseStudyHero.module.css';

export interface CaseStudyHeroMeta {
  label: string;
  value: string;
  /** Render value in green accent — for headline stats like $1B, +23%, etc. */
  accent?: boolean;
}

export interface CaseStudyHeroProps {
  /** e.g. "04" */
  number: string;
  /** e.g. "2017–2021" */
  dateRange: string;
  /** The H1 — written as a problem statement, not a project description */
  title: string;
  /** One-paragraph context for the problem */
  subtitle: string;
  /** Role, method, and up to two headline outcome stats */
  meta: CaseStudyHeroMeta[];
  /**
   * Replaces the "Case study {number} · {dateRange}" eyebrow, for a page that
   * isn't a numbered case study (the Ready About side project, 2026-12-07).
   */
  crumb?: string;
}

export function CaseStudyHero({
  number,
  dateRange,
  title,
  subtitle,
  meta,
  crumb,
}: CaseStudyHeroProps) {
  return (
    <header className={styles.hero}>
      <div className={styles.crumb}>{crumb ?? `Case study ${number} · ${dateRange}`}</div>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.subtitle}>{subtitle}</p>
      {/* role="group": a plain div with aria-label isn't exposed as a labeled
          object in the accessibility tree (WCAG 1.3.1) — group gives it one. */}
      <div className={styles.metaGrid} role="group" aria-label="Project metadata">
        {meta.map((m) => (
          <span key={m.label} className={styles.metaCell}>
            <span className={styles.metaLabel}>{m.label}</span>
            <span
              className={[styles.metaValue, m.accent ? styles.metaValueAccent : '']
                .filter(Boolean)
                .join(' ')}
            >
              {m.value}
            </span>
          </span>
        ))}
      </div>
    </header>
  );
}
