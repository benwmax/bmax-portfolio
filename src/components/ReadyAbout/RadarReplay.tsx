import { useCallback, useEffect, useRef, useState } from 'react';
import styles from './RadarReplay.module.css';

interface RadarMeta {
  nx: number;
  ny: number;
  cols: number;
  n: number;
  w: number;
  px: number;
  py: number;
  x0: number;
  y0: number;
  start?: number;
  /** UTC stamps, "20230611T2130". */
  times: string[];
}

interface RadarData {
  meta: RadarMeta;
  /** Greyscale PNG (base64): every frame's rain-rate grid, tiled `cols` wide. */
  sprite: string;
  /** RGBA PNG (base64): the lake's shoreline, drawn over the rain. */
  shore: string;
}

export interface GameStill {
  src: string;
  srcSet?: string;
  alt: string;
  /** First radar frame this still stands for. */
  from: number;
}

export interface RadarReplayProps {
  /** URL of the decoded radar JSON (public/). Fetched when the figure mounts. */
  dataUrl: string;
  /** Game stills for the right panel, in time order. */
  game: GameStill[];
  /** Describes the radar canvas for screen readers. */
  radarLabel: string;
}

/** Canvas crop and scale: the lake band of the 455×435 radar frame, drawn at 2×. */
const CROP = { y: 75, h: 284 };
const SCALE = 2;
/** Milliseconds per frame while playing — 61 frames in about 12 s. */
const FRAME_MS = 200;
/** CDT is UTC−5. */
const UTC_OFFSET = -5;

function clockLabel(stamp: string): string {
  const h = (Number(stamp.slice(9, 11)) + 24 + UTC_OFFSET) % 24;
  return `${h % 12 || 12}:${stamp.slice(11, 13)} ${h < 12 ? 'am' : 'pm'}`;
}

/** "#1f6b3a" → [31, 107, 58]. Ramp colours come from tokens.css, never from here. */
function parseHex(value: string): [number, number, number] | null {
  const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(value.trim());
  return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : null;
}

/** 256-entry RGBA lookup from the five --ra-radar-* stops (value 0 = no rain). */
function buildLut(el: Element): Uint8ClampedArray {
  const css = getComputedStyle(el);
  const at = [0, 0.35, 0.62, 0.82, 1];
  const stops = at
    .map((pos, i) => [pos, parseHex(css.getPropertyValue(`--ra-radar-${i + 1}`))] as const)
    .filter((s): s is readonly [number, [number, number, number]] => s[1] !== null);
  const lut = new Uint8ClampedArray(256 * 4);
  if (stops.length < 2) return lut;
  for (let v = 1; v < 256; v++) {
    const f = (v - 1) / 254;
    let k = 0;
    while (k < stops.length - 2 && f > stops[k + 1][0]) k++;
    const [a, ca] = stops[k];
    const [b, cb] = stops[k + 1];
    const u = (f - a) / (b - a);
    for (let j = 0; j < 3; j++) lut[v * 4 + j] = ca[j] + (cb[j] - ca[j]) * u;
    lut[v * 4 + 3] = 215;
  }
  return lut;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * The real NOAA MRMS radar for an evening, replayed on a canvas in the site's
 * colours, beside the game's replay of the same storm. Play/pause and a scrub
 * bar; nothing moves until the visitor presses play. The data is fetched only
 * when the figure mounts (62 KB), so it never weighs on the first paint.
 */
export function RadarReplay({ dataUrl, game, radarLabel }: RadarReplayProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const data = useRef<{ meta: RadarMeta; grid: Uint8Array; gridW: number; shore: HTMLImageElement } | null>(null);
  const [frame, setFrame] = useState(40);
  const [count, setCount] = useState(61);
  const [times, setTimes] = useState<string[]>([]);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  const draw = useCallback((i: number) => {
    const cv = canvas.current;
    const d = data.current;
    if (!cv) return;
    const cx = cv.getContext('2d');
    if (!cx) return;
    const css = getComputedStyle(cv);
    cx.setTransform(SCALE, 0, 0, SCALE, 0, -CROP.y * SCALE);
    cx.fillStyle = css.getPropertyValue('--ra-media-bg').trim() || 'black';
    cx.fillRect(0, CROP.y, cv.width / SCALE, CROP.h);
    if (!d) return;
    const { meta, grid, gridW, shore } = d;
    const lut = buildLut(cv);
    const off = document.createElement('canvas');
    off.width = meta.nx;
    off.height = meta.ny;
    const ox = off.getContext('2d');
    if (!ox) return;
    const row = Math.floor(i / meta.cols);
    const col = i % meta.cols;
    const img = ox.createImageData(meta.nx, meta.ny);
    for (let y = 0; y < meta.ny; y++) {
      for (let x = 0; x < meta.nx; x++) {
        const v = grid[(row * meta.ny + y) * gridW + col * meta.nx + x];
        if (!v) continue;
        const o = (y * meta.nx + x) * 4;
        img.data[o] = lut[v * 4];
        img.data[o + 1] = lut[v * 4 + 1];
        img.data[o + 2] = lut[v * 4 + 2];
        img.data[o + 3] = lut[v * 4 + 3];
      }
    }
    ox.putImageData(img, 0, 0);
    cx.imageSmoothingEnabled = false;
    cx.drawImage(off, meta.x0, meta.y0, meta.nx * meta.px, meta.ny * meta.py);
    cx.drawImage(shore, 0, 0);
  }, []);

  // Load the radar once.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(dataUrl);
        if (!res.ok) throw new Error(String(res.status));
        const json = (await res.json()) as RadarData;
        const [sprite, shore] = await Promise.all([
          loadImage(`data:image/png;base64,${json.sprite}`),
          loadImage(`data:image/png;base64,${json.shore}`),
        ]);
        const c = document.createElement('canvas');
        c.width = sprite.width;
        c.height = sprite.height;
        const g = c.getContext('2d');
        if (!g) throw new Error('no 2d context');
        g.drawImage(sprite, 0, 0);
        const px = g.getImageData(0, 0, c.width, c.height).data;
        const grid = new Uint8Array(c.width * c.height);
        for (let k = 0; k < grid.length; k++) grid[k] = px[k * 4];
        if (cancelled) return;
        data.current = { meta: json.meta, grid, gridW: c.width, shore };
        setCount(json.meta.n);
        setTimes(json.meta.times);
        setFrame(json.meta.start ?? 40);
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [dataUrl]);

  // Redraw on every frame change, and when the theme flips the ramp tokens.
  useEffect(() => {
    draw(frame);
  }, [draw, frame, times]);
  useEffect(() => {
    const obs = new MutationObserver(() => draw(frame));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => obs.disconnect();
  }, [draw, frame]);

  // Play: step a frame every FRAME_MS, looping.
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setFrame((f) => (f + 1) % count), FRAME_MS);
    return () => window.clearInterval(id);
  }, [playing, count]);

  const clock = times[frame] ? clockLabel(times[frame]) : '7:10 pm';
  const still = [...game].reverse().find((g) => frame >= g.from) ?? game[0];

  return (
    <>
      <div className={styles.panels}>
        <div className={styles.panel}>
          <canvas
            ref={canvas}
            className={styles.canvas}
            width={910}
            height={568}
            role="img"
            aria-label={radarLabel}
          />
          <span className={styles.clock}>
            {failed ? 'Radar unavailable' : `MRMS radar · ${clock} CDT`}
          </span>
          <span className={styles.key} aria-hidden="true">
            0.1
            <i className={styles.ramp} />
            200 mm/h
          </span>
        </div>
        <div className={styles.panel}>
          <img
            className={styles.game}
            src={still.src}
            srcSet={still.srcSet}
            sizes="(max-width: 860px) 100vw, 50vw"
            alt={still.alt}
            decoding="async"
          />
          <span className={styles.clock}>Game · {clock} CDT</span>
        </div>
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          className={styles.play}
          onClick={() => setPlaying((p) => !p)}
          disabled={failed}
          aria-pressed={playing}
        >
          {playing ? 'Pause' : 'Play'}
        </button>
        <input
          className={styles.range}
          type="range"
          min={0}
          max={count - 1}
          value={frame}
          aria-label="Radar time"
          aria-valuetext={`${clock} CDT`}
          onChange={(e) => setFrame(Number(e.target.value))}
        />
        <span className={styles.time}>{clock}</span>
      </div>
    </>
  );
}
