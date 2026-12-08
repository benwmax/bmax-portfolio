import { useEffect, useRef, useState } from 'react';
import styles from './StormScrub.module.css';

export interface StormFrame {
  src: string;
  /** Optional responsive sources (full-width, so sizes is 100vw). */
  srcSet?: string;
  alt: string;
}

export interface StormScrubProps {
  /** Eyebrow over the headline — "08 · Water and sky". */
  crumb: string;
  title: string;
  /** Stills, calm first. Each one fades in over the one before as you scroll. */
  frames: StormFrame[];
  /** One caption line per stage, read off the scroll position. */
  stages: string[];
  id?: string;
}

/**
 * Storm scroll scrub for the Ready About page (one of its three new pieces).
 * A tall section with a sticky panel: native scroll moves through it, and the
 * position cross-fades the stills and steps the caption. No scroll-jacking —
 * the page scrolls as it always does; this only reads where it is.
 *
 * Reduced motion: no scrub. The section collapses to the stills in a grid with
 * their stage captions, decided in CSS so it holds before any script runs.
 */
export function StormScrub({ crumb, title, frames, stages, id }: StormScrubProps) {
  const section = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const el = section.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const travel = r.height - window.innerHeight;
      setProgress(travel > 0 ? Math.max(0, Math.min(1, -r.top / travel)) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    raf = requestAnimationFrame(measure);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const f = progress * (frames.length - 1);
  const stage = stages[Math.min(stages.length - 1, Math.floor(progress * stages.length))];

  return (
    <section ref={section} id={id} className={styles.storm} aria-label={title}>
      <div className={styles.stick}>
        {frames.map((fr, i) => (
          <figure key={fr.src} className={styles.frame}>
            <img
              src={fr.src}
              srcSet={fr.srcSet}
              sizes="100vw"
              alt={fr.alt}
              loading="lazy"
              decoding="async"
              style={{ opacity: i === 0 ? 1 : Math.max(0, Math.min(1, f - (i - 1))) }}
            />
            <figcaption className={styles.stillCaption}>
              {stages[Math.round((i * (stages.length - 1)) / Math.max(1, frames.length - 1))]}
            </figcaption>
          </figure>
        ))}
        <div className={styles.cap}>
          <div className={styles.wrap}>
            <div className={styles.crumb}>{crumb}</div>
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.stage} aria-live="off">
              › {stage}
            </p>
          </div>
        </div>
        <div className={styles.prog} style={{ width: `${progress * 100}%` }} aria-hidden="true" />
      </div>
    </section>
  );
}
