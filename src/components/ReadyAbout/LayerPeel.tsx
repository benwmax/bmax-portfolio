import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import styles from './LayerPeel.module.css';

export interface PeelLayer {
  /** Tick label under the control — "Final", "Light". */
  label: string;
  /** The layer itself: an <img> or an inline drawing, sized to fill the frame. */
  node: ReactNode;
}

export interface LayerPeelProps {
  /** Top layer first. The last layer is never peeled — it's what's left. */
  layers: PeelLayer[];
  /** What the control does, for screen readers. */
  ariaLabel: string;
  /**
   * Scroll-driven mode: 0–1 from a pinned scroll section. When set, the page's
   * scroll does the peeling and the range control is replaced by a progress
   * bar. Leave unset (or null, e.g. under reduced motion) for the slider.
   */
  progress?: number | null;
}

/** Hold the first and last layer for a beat at each end of the scroll. */
const HOLD = 0.08;

/**
 * Layer peel for the Ready About page (one of its three new pieces): one frame
 * shown as a stack of passes, and a range control that wipes each top layer
 * away to the right in turn. A native range input carries the keyboard and
 * screen-reader behaviour (arrow keys, aria-valuetext names the visible
 * layer), so the stack needs no pointer code of its own. Given `progress`,
 * the page's scroll drives the peel instead and the ticks name the layer.
 */
export function LayerPeel({ layers, ariaLabel, progress = null }: LayerPeelProps) {
  const id = useId();
  const peelable = layers.length - 1;
  const max = peelable * 100;
  const [value, setValue] = useState(0);
  const scrolled = progress !== null;
  const t =
    progress !== null
    ? Math.max(0, Math.min(1, (progress - HOLD) / (1 - 2 * HOLD))) * peelable
    : value / 100;
  const visible = Math.min(peelable, Math.floor(t + 0.5));
  // How much of each layer still shows, 0–1, from the top. The bottom layer always shows.
  const shown = layers.map((_, i) => (i === peelable ? 1 : 1 - Math.max(0, Math.min(1, t - i))));

  return (
    <>
      <div className={styles.frame}>
      <div className={styles.stack}>
        {/* Painted bottom-up so the top layer is last in the DOM. */}
        {layers
          .map((layer, i) => (
            <div
              key={layer.label}
              className={styles.layer}
              style={{ clipPath: `inset(0 ${(100 - shown[i] * 100).toFixed(2)}% 0 0)` }}
              aria-hidden={i !== visible}
            >
              {layer.node}
            </div>
          ))
          .reverse()}
        {shown.map((s, i) =>
          s > 0 && s < 1 ? (
            <span
              key={layers[i].label}
              className={styles.edge}
              style={{ left: `${s * 100}%` }}
              aria-hidden="true"
            />
          ) : null,
        )}
      </div>
      </div>
      <div className={styles.controls}>
        {scrolled ? (
          <>
            <span className={styles.label} aria-hidden="true">
              Scroll
            </span>
            <span className={styles.bar} aria-hidden="true">
              <span style={{ transform: `scaleX(${(t / peelable).toFixed(3)})` }} />
            </span>
          </>
        ) : (
          <>
        <label htmlFor={id} className={styles.label}>
          Peel
        </label>
        <input
          id={id}
          className={styles.range}
          type="range"
          min={0}
          max={max}
          value={value}
          aria-label={ariaLabel}
          aria-valuetext={layers[visible].label}
          onChange={(e) => setValue(Number(e.target.value))}
        />
          </>
        )}
        <div
          className={styles.ticks}
          role={scrolled ? 'status' : undefined}
          style={{ gridTemplateColumns: `repeat(${layers.length}, 1fr)` }}
          aria-hidden={scrolled ? undefined : true}
          aria-label={scrolled ? `${ariaLabel}: showing ${layers[visible].label}` : undefined}
        >
          {layers.map((l, i) => (
            <span key={l.label} className={i === visible ? styles.on : undefined}>
              {l.label}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
