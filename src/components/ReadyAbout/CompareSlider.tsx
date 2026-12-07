import { useCallback, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent, PointerEvent } from 'react';
import styles from './CompareSlider.module.css';

export interface CompareImage {
  src: string;
  alt: string;
  /** Short corner label — "Oct 18". */
  label: string;
}

export interface CompareSliderProps {
  /** Shown on the left of the handle (clipped on top). */
  before: CompareImage;
  /** Shown on the right of the handle (underneath). */
  after: CompareImage;
  /** Names the handle for screen readers — what the two images are. */
  ariaLabel: string;
  /** Starting position, 0–100. */
  initial?: number;
}

/**
 * Before/after slider for the Ready About page (one of its three new pieces).
 * Sits inside ImageCaption's chrome. Drag anywhere on the image, or focus the
 * handle and use the arrow keys (role="slider", 5% a step; Home/End jump), so
 * it works by mouse, touch and keyboard. touch-action: pan-y keeps vertical
 * page scrolling on phones; only a sideways drag moves the line.
 */
export function CompareSlider({ before, after, ariaLabel, initial = 50 }: CompareSliderProps) {
  const [pos, setPos] = useState(initial);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const fromPointer = useCallback((clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r || r.width === 0) return;
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  }, []);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    fromPointer(e.clientX);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) fromPointer(e.clientX);
  };
  const stop = () => {
    dragging.current = false;
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step: Record<string, number> = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 };
    if (e.key in step) setPos((p) => Math.max(0, Math.min(100, p + step[e.key])));
    else if (e.key === 'Home') setPos(0);
    else if (e.key === 'End') setPos(100);
    else return;
    e.preventDefault();
  };

  return (
    <div
      ref={box}
      className={styles.box}
      style={{ '--pos': `${pos}%` } as CSSProperties}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stop}
      onPointerCancel={stop}
    >
      <img className={styles.img} src={after.src} alt={after.alt} decoding="async" />
      <img
        className={`${styles.img} ${styles.top}`}
        src={before.src}
        alt={before.alt}
        decoding="async"
      />
      <div className={styles.line} aria-hidden="true" />
      <div
        className={styles.knob}
        role="slider"
        tabIndex={0}
        aria-label={ariaLabel}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        aria-valuetext={`${Math.round(pos)}% ${before.label}`}
        onKeyDown={onKeyDown}
      >
        <span aria-hidden="true">⇔</span>
      </div>
      <span className={`${styles.lab} ${styles.left}`} aria-hidden="true">
        {before.label}
      </span>
      <span className={`${styles.lab} ${styles.right}`} aria-hidden="true">
        {after.label}
      </span>
    </div>
  );
}
