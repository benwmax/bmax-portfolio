import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import styles from './HeroReel.module.css';

export interface HeroReelProps {
  /** Still shown first, and the whole time if the video can't load. */
  poster: string;
  /** Optional responsive sources for the poster image. */
  posterSrcSet?: string;
  /** What the footage shows, for screen readers. */
  alt: string;
  /** Video sources, best first — e.g. WebM then MP4. */
  sources: { src: string; type: string }[];
  /** id of the element the scroll cue moves to. */
  cueTarget: string;
  /** The overlay: eyebrow, title, line, buttons. */
  children: ReactNode;
}

function prefersStill(): boolean {
  if (typeof window === 'undefined') return true;
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const saveData =
    (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData ??
    false;
  return reduced || saveData;
}

/**
 * Full-viewport hero for the Ready About page. A muted, looping reel plays
 * under the title — the one place this site autoplays motion, on Ben's ask
 * (decisions.md 2026-12-07). The rules that make that acceptable:
 *
 * - The poster is a real <img>, painted first, so the hero is never blank and
 *   the page degrades to a still if the video files aren't there yet (the
 *   final loop is dropped in later as a file swap).
 * - The pause button and the video only appear once the browser has loaded
 *   the video's metadata; a missing file leaves just the still, no dead control.
 * - Reduced motion or Save-Data: no autoplay. The button reads "Play reel".
 * - The pause control is 44px and keyboard reachable (WCAG 2.2.2 for motion
 *   over five seconds).
 */
export function HeroReel({ poster, posterSrcSet, alt, sources, cueTarget, children }: HeroReelProps) {
  const video = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [still] = useState(prefersStill);

  // React's media event props are attached when the element is created, so
  // loadedmetadata can't fire before we listen (a cached file can be that fast).
  const onReady = () => {
    setReady(true);
    if (!still) video.current?.play().catch(() => setPlaying(false));
  };

  // The page is prerendered and then hydrated. If the video's metadata arrived
  // before React attached onLoadedMetadata, that event is gone for good, so
  // check the element's state once on mount.
  useEffect(() => {
    const v = video.current;
    if (v && v.readyState >= 1) onReady();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => setPlaying(false));
    else v.pause();
  };

  const scrollOn = () => {
    document
      .getElementById(cueTarget)
      ?.scrollIntoView({ behavior: prefersStill() ? 'auto' : 'smooth' });
  };

  return (
    <section className={styles.hero} aria-label="Ready About: Sailing">
      <img
        className={styles.media}
        src={poster}
        srcSet={posterSrcSet}
        sizes="100vw"
        alt={alt}
        fetchPriority="high"
      />
      <video
        ref={video}
        className={[styles.media, ready ? styles.videoReady : styles.videoHidden].join(' ')}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
        onLoadedMetadata={onReady}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        {sources.map((s) => (
          <source key={s.src} src={s.src} type={s.type} />
        ))}
      </video>
      <div className={styles.scrim} aria-hidden="true" />
      <div className={styles.copy}>{children}</div>
      {ready && (
        <button
          type="button"
          className={playing ? styles.pause : `${styles.pause} ${styles.playWide}`}
          onClick={toggle}
          aria-label={playing ? 'Pause the hero video' : 'Play the hero video'}
        >
          <span aria-hidden="true">{playing ? '❚❚' : still ? '▶ Play reel' : '▶'}</span>
        </button>
      )}
      <button
        type="button"
        className={styles.cue}
        onClick={scrollOn}
        aria-label="Scroll to the story"
      >
        Scroll
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" />
        </svg>
      </button>
    </section>
  );
}
