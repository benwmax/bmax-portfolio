// Ready About: Sailing — Ben's side project page (/ready-about), 2026-12-07.
//
// A realistic sailing sim on real lakes, bays and open water, built by Ben directing AI
// agents. The layout is the approved mockup (v9) with Ben's launch decisions
// of Dec 5 applied (decisions.md 2026-12-07):
//   - no real boat or club names: "keelboat", "Lakeside Yacht Club";
//   - no "Get the game" yet — GitHub links top and bottom only;
//   - no "What I'd do differently" section;
//   - no AI cost or time-spent numbers;
//   - first release Fri Dec 18.
//
// Built from existing components wherever one fits (NavBar, CaseStudyHero,
// ImageCaption, RoleCallouts, StatGrid, Tag, Button). The five
// pieces nothing in the system could do live in src/components/ReadyAbout/.
//
// Media is in public/ready-about/. The hero loop is not delivered yet: the
// video element points at hero-1080.webm/.mp4 there, and until those files
// exist the hero shows its poster (s01.jpg). Dropping the files in is the
// whole swap — no code change.

import type { CSSProperties, ReactNode } from 'react';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { scrollToId } from '../../components/ReadyAbout/scrollTo';
import { PageHead } from '../../seo/PageHead';
import { READY_ABOUT_META } from '../../seo/pageMeta';
import { NavBar } from '../../components/NavBar';
import { Button } from '../../components/Button';
import { Tag } from '../../components/Tag';
import { CaseStudyHero } from '../../components/CaseStudyHero';
import { ImageCaption } from '../../components/ImageCaption';
import { RoleCallout, RoleCallouts } from '../../components/RoleCallout';
import { StatBlock, StatGrid } from '../../components/StatBlock';
import {
  HeroReel,
  LayerPeel,
  RadarReplay,
  StormScrub,
} from '../../components/ReadyAbout';
import studioSvg from './diagrams/studio.svg?raw';
import physicsSvg from './diagrams/physics.svg?raw';
import polarSvg from './diagrams/polar.svg?raw';
import lakeSvg from './diagrams/lake.svg?raw';
import birdsSvg from './diagrams/birds.svg?raw';
import planSvg from './diagrams/plan.svg?raw';
import timelineSvg from './diagrams/timeline.svg?raw';
import styles from './ReadyAboutPage.module.css';

const MEDIA = '/ready-about';
/**
 * Responsive stills, exported from the 4K masters (Ben, 2026-12-07): each
 * image exists as <name>-<width>.webp. FULL is for full-width images, FRAMED
 * for images inside a frame. `src` is the fallback; `big` opens in the lightbox.
 */
const FULL = [1280, 1920, 2560, 3840];
const FRAMED = [800, 1280, 1920, 2560];
// Masters narrower than 4K: the files at the larger names are native-size
// copies, so the srcset lists only real widths (PC export, 2026-12-07).
const NATIVE: Record<string, number> = {
  'pelicans-raft': 1920,
  'pelicans-run': 1920,
  'pelicans-air': 1920,
};
function rs(name: string, widths: number[] = FRAMED) {
  const max = NATIVE[name] ?? Infinity;
  // Keep each size below the master's width, plus the first one at or above
  // it, labelled with the width it really has.
  const cut = widths.findIndex((w) => w >= max);
  const used = (cut === -1 ? widths : widths.slice(0, cut + 1)).map((w) => ({
    file: `${MEDIA}/${name}-${w}.webp`,
    w: Math.min(w, max),
  }));
  return {
    src: used[Math.min(1, used.length - 1)].file,
    srcSet: used.map((u) => `${u.file} ${u.w}w`).join(', '),
    big: used[used.length - 1].file,
  };
}
const SIZES_FULL = '100vw';
const SIZES_SPLIT = '(max-width: 860px) 100vw, 60vw';
const SIZES_THIRD = '(max-width: 860px) 33vw, 360px';
// A strip that stacks on phones (.stripStack): one still per row there.
const SIZES_THIRD_STACK = '(max-width: 600px) 100vw, (max-width: 860px) 33vw, 360px';

const REPO_URL = 'https://github.com/benwmax/sailing-sim';

/**
 * An inline diagram. The SVGs are our own files from the page kit, imported as
 * text so they can read the --ra-* tokens (an <img> can't see page CSS) and
 * re-theme with the site. Each carries role="img" and an aria-label.
 */
type ZoomShot = { src: string; alt: string; cap?: string };
/** A still (alone, or one of a set the lightbox can step through) or a diagram. */
type Zoom = { kind: 'img'; shots: ZoomShot[]; i: number } | { kind: 'svg'; html: string; alt: string };
/** One still in a strip, as the strips list them. */
type SetItem = { src: string; alt: string; cap?: string; widths?: number[] };
const ZoomContext = createContext<(z: Zoom) => void>(() => {});

function labelOf(svg: string) {
  return /aria-label="([^"]*)"/.exec(svg)?.[1] ?? 'Diagram';
}

function Diagram({
  svg,
  className,
  noZoom,
}: {
  svg: string;
  className?: string;
  /** No enlarge button (the physics pair, Ben 2026-12-07). */
  noZoom?: boolean;
}) {
  const open = useContext(ZoomContext);
  return (
    <div className={styles.zoomHost}>
      <div
        className={[styles.dia, className].filter(Boolean).join(' ')}
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      {!noZoom && (
        <button
          type="button"
          className={styles.zoomCorner}
          onClick={() => open({ kind: 'svg', html: svg, alt: labelOf(svg) })}
          aria-haspopup="dialog"
          aria-label="Enlarge diagram"
        >
          <span aria-hidden="true">⤢</span>
        </button>
      )}
    </div>
  );
}

/**
 * A still that opens larger. The button covers the image; the alt text stays
 * on the img. Given its strip (`set`) and place in it, the lightbox can step
 * to the strip's other stills (Bean, 2026-12-10).
 */
function ZoomImg({
  name,
  alt,
  caption,
  widths,
  set,
  index = 0,
  sizes = SIZES_THIRD,
}: {
  name: string;
  alt: string;
  caption?: string;
  widths?: number[];
  set?: readonly SetItem[];
  index?: number;
  sizes?: string;
}) {
  const open = useContext(ZoomContext);
  const img = rs(name, widths);
  return (
    <>
      <img
        src={img.src}
        srcSet={img.srcSet}
        sizes={sizes}
        alt={alt}
        loading="lazy"
        decoding="async"
      />
      <button
        type="button"
        className={styles.zoomCover}
        onClick={() =>
          open(
            set && set.length > 1
              ? {
                  kind: 'img',
                  shots: set.map((s) => ({ src: rs(s.src, s.widths ?? widths).big, alt: s.alt, cap: s.cap })),
                  i: index,
                }
              : { kind: 'img', shots: [{ src: img.big, alt, cap: caption }], i: 0 },
          )
        }
        aria-haspopup="dialog"
        aria-label={`Enlarge: ${caption ?? alt}`}
      >
        <span className={styles.zoomHint} aria-hidden="true">
          ⤢
        </span>
      </button>
    </>
  );
}

/**
 * One modal for every enlargeable still and diagram. Esc, the backdrop and
 * Close all dismiss it. A still from a strip gets Previous / Next buttons, the
 * arrow keys and a count, wrapping at the ends.
 */
function Lightbox({
  zoom,
  onClose,
  onStep,
}: {
  zoom: Zoom | null;
  onClose: () => void;
  onStep: (d: number) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (zoom && !d.open) d.showModal();
    if (!zoom && d.open) d.close();
  }, [zoom]);
  const shots = zoom?.kind === 'img' ? zoom.shots : [];
  const n = shots.length;
  const i = zoom?.kind === 'img' ? zoom.i : 0;
  const shot = shots[i];
  const step = onStep;
  return (
    <dialog
      ref={ref}
      className={styles.lightbox}
      aria-label={zoom?.kind === 'svg' ? zoom.alt : (shot?.alt ?? 'Enlarged view')}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      onKeyDown={(e) => {
        if (n < 2) return;
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          step(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          step(-1);
        }
      }}
    >
      {zoom && (
        <div className={styles.lbInner}>
          <div className={styles.lbBar}>
            {n > 1 && (
              <div className={styles.lbNav}>
                <button type="button" className={styles.lbBtn} onClick={() => step(-1)} aria-label="Previous image">
                  ← Prev
                </button>
                <span className={styles.lbCount} aria-live="polite">
                  {i + 1} / {n}
                  {shot?.cap ? ` · ${shot.cap}` : ''}
                </span>
                <button type="button" className={styles.lbBtn} onClick={() => step(1)} aria-label="Next image">
                  Next →
                </button>
              </div>
            )}
            <button type="button" className={styles.lbClose} onClick={onClose}>
              Close ✕
            </button>
          </div>
          {zoom.kind === 'img' && shot ? (
            <img className={styles.lbImg} src={shot.src} alt={shot.alt} />
          ) : zoom.kind === 'svg' ? (
            <div className={`${styles.dia} ${styles.lbDia}`} dangerouslySetInnerHTML={{ __html: zoom.html }} />
          ) : null}
        </div>
      )}
    </dialog>
  );
}

/**
 * Pinned scroll stage for the lake layers. The section is tall; its inner
 * panel sticks while you scroll through it, and the scroll position is written
 * to --s (layers separate, 0 → 1 over the first 70%) and --p (labels appear
 * one by one, bottom layer first). No scroll-jacking: it only reads where the
 * page is. Reduced motion: no pin, layers shown apart (CSS defaults).
 */
function LayerPin({
  children,
  onProgress,
}: {
  children: ReactNode;
  /** Also report progress (0–1) to React, for pieces CSS can't drive. */
  onProgress?: (p: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const report = useRef(onProgress);
  // Kept fresh in an effect (not during render); runs before the scroll effect below.
  useEffect(() => {
    report.current = onProgress;
  }, [onProgress]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    el.dataset.live = 'true';
    let raf = 0;
    const measure = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const travel = r.height - window.innerHeight;
      const p = travel > 0 ? Math.max(0, Math.min(1, -r.top / travel)) : 1;
      el.style.setProperty('--p', p.toFixed(3));
      el.style.setProperty('--s', Math.min(1, p / 0.7).toFixed(3));
      report.current?.(Math.round(p * 500) / 500);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div ref={ref} className={styles.pin}>
      <div className={styles.pinStage}>{children}</div>
    </div>
  );
}

/**
 * Full-width, muted, looping clip that plays while it is on screen and pauses
 * when it leaves. Reduced motion or Save-Data: no autoplay, native controls.
 */
function WildVideo({
  src,
  sources,
  poster,
  label,
}: {
  src?: string;
  /** Formats in order of preference (webm first); used instead of src. */
  sources?: { src: string; type: string }[];
  poster: string;
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [still] = useState(() => {
    if (typeof window === 'undefined') return true;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const save = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData ?? false;
    return reduced || save;
  });
  useEffect(() => {
    const v = ref.current;
    if (!v || still || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.5 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [still]);
  return (
    <video
      ref={ref}
      className={styles.bleedVideo}
      src={sources ? undefined : src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      controls={still}
      preload={still ? 'none' : 'metadata'}
    >
      {sources?.map((s) => <source key={s.src} src={s.src} type={s.type} />)}
    </video>
  );
}

function Details({ summary, children }: { summary: string; children: string }) {
  return (
    <details className={styles.details}>
      <summary>{summary}</summary>
      <p>{children}</p>
    </details>
  );
}

const DAY = [
  {
    time: 'Overnight',
    title: 'A soak test finds a bug',
    body: 'An unattended hour on the PC: the demo boat runs aground and the game starts to stutter. Report #31 filed.',
    who: 'PC agent',
  },
  {
    time: '7:44 am',
    title: 'Morning digest',
    body: 'New reports, ranked, in one short list.',
    who: 'Digest agent',
  },
  {
    time: 'Morning',
    title: '"Work all bugs"',
    body: 'I pick what gets fixed. A fix thread starts for #31.',
    who: 'Me',
  },
  {
    time: '~10:00 am',
    title: 'A fix, and its proof',
    body: 'The autopilot reads the chart 90 s ahead and bears away. New tests, then gates on both machines.',
    who: 'Fix agent',
  },
  {
    time: '10:27 am',
    title: 'Windows passes',
    body: 'A 60-minute rerun: no grounding, stutters down from hundreds to a handful.',
    who: 'PC agent',
  },
  {
    time: '1:29 pm',
    title: 'Merged, #31 closed',
    body: 'Found overnight, fixed and merged by lunch.',
    who: 'Me + gates',
  },
];

const LAKE_LAYERS = [
  { i: 3, name: 'One map', what: 'all layers on one grid' },
  { i: 2, name: 'OpenStreetMap', what: 'shoreline, docks, bridges, buildings' },
  { i: 1, name: 'TWDB 2015 depth survey', what: 'deeper is darker, to 13 m' },
  { i: 0, name: 'USGS 3DEP elevation', what: 'the land, as a hillshade' },
];

const FRIGATE = [
  {
    src: 'frigate-sail',
    alt: 'The 1797 frigate seen broadside under full sail on open water.',
    cap: 'Under sail',
  },
  {
    src: 'frigate-helm',
    alt: "The frigate's wheel, with the gun deck and the rigging ahead.",
    cap: 'From the helm',
  },
  {
    src: 'frigate-bow',
    alt: 'The frigate seen bow-on from low on the water, her sails stacked above the hull.',
    cap: 'Bow on',
  },
];

// Then and now, matched camera, time and weather: 18 Oct build c439f5e16 vs
// 10 Dec main 8d20769b7 (PC THENNOW, Ben picked A, B, E 2026-12-10).
const THEN_NOW = [
  {
    key: 'a',
    label: 'Bow and wake',
    shots: [
      { src: 'tn-a-oct18', alt: 'Low view beside the keelboat\'s bow on 18 October: blobby clouds and smooth, glossy water.', cap: '18 Oct' },
      { src: 'tn-a-dec10', alt: 'The same view on 10 December: soft cumulus, real chop, a bow wave and spray.', cap: '10 Dec' },
    ],
  },
  {
    key: 'b',
    label: 'Sails and sky',
    shots: [
      { src: 'tn-b-oct18', alt: 'Looking up past the keelboat\'s sails on 18 October under lumpy, clay-like clouds.', cap: '18 Oct' },
      { src: 'tn-b-dec10', alt: 'The same view on 10 December: billowing cumulus, sharper sail cloth and rigging.', cap: '10 Dec' },
    ],
  },
  {
    key: 'e',
    label: 'Into the sun',
    shots: [
      { src: 'tn-e-oct18', alt: 'The keelboat sailing toward a low sun on 18 October, under flat grey cloud shapes.', cap: '18 Oct' },
      { src: 'tn-e-dec10', alt: 'The same shot on 10 December: warm light, a sun path on the water and backlit clouds.', cap: '10 Dec' },
    ],
  },
];
const THEN_NOW_ALL = THEN_NOW.flatMap((p) => p.shots.map((s) => ({ ...s, cap: `${p.label} · ${s.cap}` })));

const COAST = [
  {
    src: 'galveston-above',
    alt: 'Galveston Island in the game from above: the towers and the beach, with the bay beyond and a low cloud base across the top.',
    cap: 'From above',
  },
  {
    src: 'galveston-marker',
    alt: 'A keelboat sailing close-hauled past a red channel buoy in Galveston Bay, her wake behind her.',
    cap: 'Past a red buoy',
  },
];

const LIGHTS = [
  { code: 'Fl G 4s', what: 'One green flash every 4 seconds: a starboard-side channel buoy.', color: 'var(--ra-light-green, #3ad17a)', anim: 'flG4' },
  { code: 'Fl R 2.5s', what: 'One red flash every 2.5 seconds: a port-side channel buoy.', color: 'var(--ra-light-red, #ff5a4f)', anim: 'flR25' },
  { code: 'Q W', what: 'Quick white flashes, about one a second: a hazard or a turn.', color: 'var(--ra-light-white, #f4f1e6)', anim: 'qW' },
] as const;

const BIRD_RULES = [
  { when: 'Rain', what: 'Half as many birds, a quarter in heavy rain. Swallows stay down.' },
  { when: 'Wind over 20 kn', what: 'Fewer birds, down to a quarter by 35 kn.' },
  {
    when: 'Midday sun',
    what: 'Vultures circle on thermals only from about 10 am to 5 pm, in sun and light wind.',
  },
  {
    when: 'Dusk',
    what: 'Cormorants stream to their roosts, swallows feed low, and by night the sky is empty.',
  },
  {
    when: 'Your boat',
    what: 'Herons and pelicans lift at 80 m, cormorants at 50, gulls at 30, and land again a few hundred metres on.',
  },
];

export function ReadyAboutPage() {
  const [zoom, setZoom] = useState<Zoom | null>(null);
  // Boats peel progress from its pinned scroll; null = slider (reduced motion, no JS yet).
  const [peel, setPeel] = useState<number | null>(null);
  const openZoom = useCallback((z: Zoom) => setZoom(z), []);
  return (
    <ZoomContext.Provider value={openZoom}>
    <div className={styles.wrapper}>
      <PageHead meta={READY_ABOUT_META} />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <NavBar activePath="/ready-about" />

      <main className={styles.main} id="main-content">
        {/* ——— 0 · HERO ——— */}
        <HeroReel
          poster={rs('s01', FULL).src}
          posterSrcSet={rs('s01', FULL).srcSet}
          alt="Sailboats moored at a club dock on the game's home lake, rendered in the game."
          sources={[
            { src: `${MEDIA}/hero-1080.webm`, type: 'video/webm' },
            { src: `${MEDIA}/hero-1080.mp4`, type: 'video/mp4' },
          ]}
          cueTarget="brief"
        >
          <div className={styles.wrap}>
            <div className={styles.heroCrumb}>Side project · 2026 · AI Collaboration</div>
            <p className={styles.heroTitle}>
              Ready About<span aria-hidden="true">_</span>
              <span className="sr-only">: Sailing</span>
            </p>
            <p className={styles.heroLine}>
              A realistic sailing simulator on real water, from Lake Ray Hubbard to Galveston
              Bay and the Gulf. One designer, directing AI agents, in nine weeks.
            </p>
            <div className={`${styles.btns} ${styles.heroBtns}`}>
              <Button variant="primary" onClick={() => scrollToId('brief')}>
                How it was built ↓
              </Button>
              <Button variant="secondary" href={REPO_URL}>
                GitHub ↗<span className="sr-only"> (opens in new tab)</span>
              </Button>
            </div>
          </div>
        </HeroReel>

        {/* ——— BRIEF ——— */}
        <section className={styles.brief} id="brief">
          <div className={styles.wrap}>
            <CaseStudyHero
              number=""
              dateRange="2026"
              crumb="Ready About · how it was built"
              title="Real wind. Real water. Real places. A sailing game that sails like the real thing."
              subtitle="I'm learning to sail on Lake Ray Hubbard. I wanted a game with the same water, wind and boat, checked against reality. I had no game team, so I ran an experiment: could I direct AI agents to build it?"
              meta={[
                { label: 'Role', value: 'Director, designer, tester' },
                { label: 'Team', value: 'Me + Claude agents' },
                { label: 'Timeline', value: 'Oct 11 – Dec 18, 2026' },
              ]}
            />
          </div>
        </section>

        {/* ——— PLAY: 30 s of the game as a player sees it (Bean, 2026-12-10) ——— */}
        <section className={styles.ch} id="play" aria-label="Gameplay">
          <figure className={styles.bleedFig}>
            <WildVideo
              sources={[
                { src: `${MEDIA}/playclip-1080.webm`, type: 'video/webm' },
                { src: `${MEDIA}/playclip-1080.mp4`, type: 'video/mp4' },
              ]}
              poster={`${MEDIA}/playclip-poster.jpg`}
              label="Thirty seconds of play: the keelboat tacks in the chase, helm and wide views, with the game's tips, compass, speed and sail telltales on screen."
            />
            {/* Screen readers only, like the pelican clip: no visible caption. */}
            <figcaption className="sr-only">
              Fig. 00 — Thirty seconds of play, as a player sees it: tacking from the chase, helm and
              wide views, with learning tips on. The video plays muted as you reach it.
            </figcaption>
          </figure>
        </section>

        {/* ——— 01 · STUDIO OF ONE ——— */}
        <section className={styles.ch} id="studio" aria-labelledby="studio-h">
          <div className={styles.wrap}>
            <div className={styles.crumb}>01 · Studio of one</div>
            <h2 className={styles.h2} id="studio-h">
              A studio of one: I&nbsp;directed, AI agents built.
            </h2>
            <p className={styles.lede}>
              Claude agents wrote the code, the 3D models and the tests, across a Mac for physics
              and a Windows PC for graphics. I set direction, made the calls and checked every
              result. Nothing merged without passing a gate.
            </p>
            <div className={styles.roles}>
              <RoleCallouts>
                <RoleCallout
                  label="Owned"
                  content="Direction, every merge, and every call on how the boat should feel."
                />
                <RoleCallout
                  label="Agents did"
                  content="The code, models, tests and builds, each in its own thread with its own brief."
                />
                <RoleCallout
                  label="Agents couldn't"
                  content="Tell whether it felt right on the water, decide what to cut, or see what a sailor sees. That stayed with me."
                />
              </RoleCallouts>
            </div>
            <ImageCaption
              tabLabel="ready-about · studio map"
              caption="Fig. 01 — Every task gets its own agent. Work reaches the game only through automated gates and my approval; testers' reports come back each morning."
            >
              <Diagram svg={studioSvg} noZoom />
            </ImageCaption>

            <h3 className={styles.sub}>A day in the studio · Wed 18 Nov</h3>
            <ol className={styles.day} aria-label="One day in the studio, in order">
              {DAY.map((d) => (
                <li key={d.time} className={styles.dayCard}>
                  <span className={styles.dayTime}>{d.time}</span>
                  <h4 className={styles.dayTitle}>{d.title}</h4>
                  <p className={styles.dayBody}>{d.body}</p>
                  <span className={styles.dayWho}>{d.who}</span>
                </li>
              ))}
            </ol>
            <p className={styles.aside}>
              This was an experiment in directing AI, not a claim that it replaces game designers
              and developers. The best parts of this game lean on their published work, credited
              at the end.
            </p>
            <Details summary="Go deeper: how the gates work">
              Every change runs the automated suite (572 tests on 7 Dec), a frame-rate floor (60
              fps at Medium, 45 at High) and screenshot checks on fixed views. Art, scripts and
              settings also need my label before they merge.
            </Details>
          </div>
        </section>

        {/* ——— 02 · RESEARCH FIRST ——— */}
        <section className={styles.ch} id="research" aria-labelledby="research-h">
          <div className={styles.wrap}>
            <div className={styles.crumb}>02 · Research first</div>
            <h2 className={styles.h2} id="research-h">
              Before building, I graded 190 videos of real sailing.
            </h2>
            <p className={styles.lede}>
              Each clip was scored for wind, sea and light, then matched against the game frame by
              frame. A blind test mixes real photos with game frames.
            </p>
            <ul className={styles.refs} aria-label="Game frames from three reference scenes">
              {[
                { src: 's14', alt: 'The keelboat reaching across the frame under fair-weather cumulus, its wake trailing.' },
                { src: 'p3-realday-first', widths: FULL, alt: 'The keelboat off the club shore under a darkening, rain-heavy sky.' },
                { src: 's09', alt: "The keelboat's foredeck and mast from the cockpit, the lake shore beyond." },
              ].map((r, i, all) => (
                <li key={r.src} className={styles.ref}>
                  <ZoomImg name={r.src} alt={r.alt} widths={'widths' in r ? r.widths : undefined} set={all} index={i} />
                  <span className={styles.chip} aria-hidden="true">
                    Game
                  </span>
                </li>
              ))}
            </ul>
            <div className={styles.tags}>
              <Tag variant="green" label="190 clips graded" />
              <Tag variant="green" label="12 reference scenes" />
              <Tag variant="green" label="20-still blind test" />
            </div>
            <Details summary="Go deeper: how the clips were graded">
              A (29), B (91) or C (70), by how much each clip lets you measure: wind, sea state, sun
              angle, camera. Fixes were ranked by severity × visibility × teaching value ÷ cost.
            </Details>
          </div>
        </section>

        {/* ——— 03 · PHYSICS ——— */}
        <section className={styles.ch} id="physics" aria-labelledby="physics-h">
          <div className={styles.wrap}>
            <div className={styles.crumb}>03 · Physics</div>
            <h2 className={styles.h2} id="physics-h">
              The boat sails because the physics says so.
            </h2>
            <p className={styles.lede}>
              Sail and keel forces drive the keelboat, not canned animation. I checked its speed
              against the real boat's racing-rating predictions: all 30 test points land within
              10%.
            </p>
            <div className={styles.phys}>
              <ImageCaption
                tabLabel="ready-about · forces"
                caption="Fig. 02 — Forces on a close-hauled boat: the sail's lift splits into a little drive and a lot of heel, and the keel pushes back."
              >
                <Diagram svg={physicsSvg} className={styles.diaFit} noZoom />
              </ImageCaption>
              <ImageCaption
                tabLabel="ready-about · polar"
                caption="Fig. 02b — Speed at each wind angle in 6, 10 and 15 knots, game (solid) over the rating prediction (dashed). Largest gap: 8%, dead downwind in 15 knots."
              >
                <Diagram svg={polarSvg} className={`${styles.diaFit} ${styles.polar}`} noZoom />
              </ImageCaption>
            </div>
            <Details summary="Go deeper: where the numbers come from">
              The reference is the median of 13 race certificates for this 22-foot one-design
              keelboat from the Offshore Racing Congress's velocity prediction program. The physics is plain
              C++ that builds outside Unreal, and a test fails the build if any point drifts past
              10%.
            </Details>
          </div>
        </section>

        {/* ——— 04 · THE PLACE ——— */}
        <section className={styles.ch} id="place" aria-labelledby="place-h">
          <LayerPin>
          <div className={`${styles.wrap} ${styles.split} ${styles.wide}`}>
            <div>
              <div className={styles.crumb}>04 · The place</div>
              <h2 className={styles.h2} id="place-h">
                Real places, rebuilt from public data.
              </h2>
              <p className={styles.lede}>
                It starts on my lake. Shoreline, depths, trees, docks and bridges come from
                government surveys and OpenStreetMap, on one map centred on my sailing club. The
                shallows in the game are the real shallows.
              </p>
              <Details summary="Go deeper: one map for everything">
                Every source is projected to transverse Mercator with its origin at Lakeside Yacht
                Club. Anything that must stay put is stored by latitude and longitude, so a rebuilt
                map never moves it.
              </Details>
            </div>
            <ImageCaption
              tabLabel="ready-about · data layers"
              caption="Fig. 03 — Four public data layers make one lake, each on the same 15 m grid. Sources: USGS, TWDB, © OpenStreetMap contributors."
            >
              <Diagram svg={lakeSvg} className={styles.diaFit} />
              {/* Phone-width key: the SVG labels would be ~6 px there, so they
                  are hidden in CSS and these appear in the same order instead. */}
              <ol className={styles.layerKey} aria-hidden="true">
                {LAKE_LAYERS.map((l) => (
                  <li key={l.name} style={{ '--i': l.i } as CSSProperties}>
                    <b>{l.name}</b> {l.what}
                  </li>
                ))}
                <li className={styles.layerNote}>
                  Brass dot: Lakeside Yacht Club, the map's origin. Every layer sits on the same 15 m
                  grid.
                </li>
              </ol>
            </ImageCaption>
          </div>
          </LayerPin>
          <div className={styles.wrap}>
            <div>
              <ImageCaption
                tabLabel="ready-about · from above"
                caption="Fig. 03b — The result in the game, from high above the lake."
                src={rs('p4-topdown-only', FULL).src}
                srcSet={rs('p4-topdown-only', FULL).srcSet}
                sizes={SIZES_FULL}
                alt="The game's Lake Ray Hubbard seen from high above: the lake's arms, bridges and shoreline."
                onExpand={() =>
                  openZoom({
                    kind: 'img',
                    i: 0,
                    shots: [
                      {
                        src: rs('p4-topdown-only', FULL).big,
                        alt: "The game's Lake Ray Hubbard seen from high above: the lake's arms, bridges and shoreline.",
                      },
                    ],
                  })
                }
              />
            </div>
          </div>
          <div className={styles.wrap}>
            <h3 className={styles.h3}>Then the coast: Galveston Bay and the Gulf.</h3>
            <p className={styles.lede}>
              The bay is built the same way, from NOAA's own charts. Every buoy and beacon sits
              where the chart puts it, lit ones flash their charted rhythm, and the water rises,
              falls and flows on NOAA's tide predictions. Past the jetties, the open Gulf is where
              the frigate sails.
            </p>
            <StatGrid cols={3}>
              <StatBlock
                value="733"
                label="Buoys and beacons in the bay"
                body="From 31 NOAA electronic chart cells. 266 of them are lit."
              />
              <StatBlock
                value="5"
                label="NOAA tide stations"
                body="Harmonic predictions, Pier 21 to Morgans Point: the water level follows the real schedule."
              />
              <StatBlock
                value="1"
                label="NOAA current station"
                body="Bolivar Roads. Its flood and ebb are spread across the bay and push the boat."
              />
              <StatBlock
                value="44 × 48 km"
                label="Galveston Bay, 10 m grid"
                body="USGS elevation turned to chart depth, plus OpenStreetMap piers, marinas and buildings."
              />
              <StatBlock
                value="83 × 66 km"
                label="The Gulf passage, 50 m grid"
                body="Out past the jetties to San Luis Pass and Freeport: 380 more navaids, 175 lit."
              />
              <StatBlock
                value="55"
                label="NOAA chart cells"
                body="Depths, channels, bridges and docks, from the same charts sailors navigate by."
              />
            </StatGrid>
            <ImageCaption
              tabLabel="ready-about · galveston bay"
              caption="Fig. 03c — Galveston in the game: the island from above, and a keelboat beating past a red channel buoy."
            >
              <ul className={`${styles.strip} ${styles.strip2}`} aria-label="Galveston in two stills">
                {COAST.map((s, i, all) => (
                  <li key={s.src}>
                    <ZoomImg name={s.src} alt={s.alt} caption={s.cap} set={all} index={i} />
                    <span className={styles.chip} aria-hidden="true">
                      {s.cap}
                    </span>
                  </li>
                ))}
              </ul>
            </ImageCaption>
            <ImageCaption
              tabLabel="ready-about · chart lights"
              caption="Fig. 03d — Three light rhythms written the way a chart writes them, flashing in real time. The game draws each lit buoy this way."
            >
              <ul className={styles.lights} aria-label="Three example light rhythms">
                {LIGHTS.map((l) => (
                  <li key={l.code}>
                    <span className={`${styles.lamp} ${styles[l.anim]}`} style={{ '--lamp': l.color } as CSSProperties} aria-hidden="true" />
                    <b>{l.code}</b>
                    <span>{l.what}</span>
                  </li>
                ))}
              </ul>
            </ImageCaption>
            <Details summary="Go deeper: the coast's data">
              Chart cells are NOAA ENCs (S-57), read for depth areas, soundings, channels, bridges,
              docks and navaids. Tides use NOAA CO-OPS harmonic constants with nodal corrections,
              weighted between stations by distance, and the game checks itself against NOAA's
              own predictions. Land is USGS 3DEP, moved from NAVD88 to chart datum (MLLW).
            </Details>
          </div>
        </section>

        {/* ——— 05 · REAL WEATHER ——— */}
        <section className={styles.ch} id="weather" aria-labelledby="weather-h">
          <div className={styles.wrap}>
            <div className={styles.crumb}>05 · Real weather</div>
            <h2 className={styles.h2} id="weather-h">
              The storms are replays of real ones.
            </h2>
            <p className={styles.lede}>
              Pick a date and the game rebuilds that day's wind from NOAA models and radar. On 11
              June 2023 a squall crossed the lake, and a nearby airport station logged a 41-knot
              gust; the game replays it.
            </p>
            <ImageCaption
              tabLabel="ready-about · 2023-06-11 replay"
              caption="Fig. 04 — The real radar for that evening, every 4 minutes, beside the game's replay of it. Radar: NOAA MRMS."
            >
              <RadarReplay
                dataUrl={`${MEDIA}/radar-2023-06-11.json`}
                radarLabel="NOAA MRMS radar over Lake Ray Hubbard, 11 June 2023, 4:30 to 8:30 pm: a line of storms crosses the lake from the west."
                game={[
                  {
                    from: 0,
                    ...rs('p3-realday-first', FULL),
                    alt: 'The game before the squall: a keelboat off the club shore under a darkening sky.',
                  },
                  {
                    from: 30,
                    ...rs('p3-realday-mid', FULL),
                    alt: 'The game during the replayed squall: rain and whitecaps on the lake.',
                  },
                  {
                    from: 46,
                    ...rs('p3-realday-last', FULL),
                    alt: 'The game after the squall: rain easing over a grey, flattened lake.',
                  },
                ]}
              />
            </ImageCaption>
            <div className={styles.tags}>
              <Tag variant="green" label="41 kn peak gust" />
              <Tag variant="green" label="6 °C cold pool" />
              <Tag variant="green" label="HRRR · MRMS · ASOS" />
            </div>
            <Details summary="Go deeper: the storm model">
              The downburst uses Vicroy's NASA model (1991), built to simulate the wind shear
              aircraft meet near the ground. The gust front moves as a current of cold air, its speed set by the outflow's
              depth and coldness.
            </Details>
          </div>
        </section>

        {/* ——— 06 · WATER AND SKY ——— */}
        <StormScrub
          id="storm"
          crumb="06 · Water and sky"
          title="Calm to squall in one scroll."
          stages={['light air, glassy', 'breeze fills in', 'shelf cloud', 'rain curtain, 30+ kn']}
          frames={[
            {
              ...rs('p2-storm-first', FULL),
              alt: 'Calm: a keelboat on a quiet lake under fair-weather cloud.',
            },
            {
              ...rs('p3-realday-first', FULL),
              alt: 'The front arrives: dark cloud over the club shore.',
            },
            {
              ...rs('p2-storm-mid', FULL),
              alt: 'Squall: rain and whitecaps across the lake.',
            },
          ]}
        />

        {/* ——— 07 · BOATS ——— */}
        <section className={styles.ch} id="boats" aria-labelledby="boats-h">
          <LayerPin onProgress={setPeel}>
          <div className={`${styles.wrap} ${styles.split} ${styles.wide}`}>
            <div>
              <div className={styles.crumb}>07 · Boats</div>
              <h2 className={styles.h2} id="boats-h">
                Every boat goes through the same four passes.
              </h2>
              <p className={styles.lede}>
                Plans and photos first, then shape, then light, then paint. Each pass has to pass
                a check before the next starts. The last boat is a 1797 frigate.
              </p>
              <Details summary="Go deeper: budgets and checks">
                Each boat has a triangle budget per quality level, a texture pass and screenshot
                checks on fixed views. The frigate is walkable below decks and needed a lighter
                copy to stay in the frame budget.
              </Details>
            </div>
            <div className={styles.peelFit}>
            <ImageCaption
              tabLabel="ready-about · keelboat layers"
              caption={`Fig. 05 — ${peel === null ? 'Drag' : 'Scroll'} to build the boat up: the drawn plan, then one frame of the keelboat rendered three ways. The wireframe view skips sail cloth, so only the rig lines show. The plan layer is a drawing.`}
            >
              <LayerPeel
                progress={peel}
                ariaLabel="Build up the layers: plan, wireframe, light, final"
                // Listed final-first, shown plan-first: the scroll builds the boat up (Bean, 2026-12-07).
                layers={[
                  {
                    label: 'Final',
                    node: (
                      <img
                        src={rs('p1-final').src}
                        srcSet={rs('p1-final').srcSet}
                        sizes={SIZES_SPLIT}
                        alt="Final frame: the keelboat sailing on Lake Ray Hubbard."
                        loading="lazy"
                      />
                    ),
                  },
                  {
                    label: 'Light',
                    node: (
                      <img
                        src={rs('p1-light').src}
                        srcSet={rs('p1-light').srcSet}
                        sizes={SIZES_SPLIT}
                        alt="Lighting pass: the same frame with plain materials, only light and shadow."
                        loading="lazy"
                      />
                    ),
                  },
                  {
                    label: 'Wireframe',
                    node: (
                      <img
                        src={rs('p1-wire').src}
                        srcSet={rs('p1-wire').srcSet}
                        sizes={SIZES_SPLIT}
                        alt="Wireframe pass: the keelboat's hull and rigging as mesh lines."
                        loading="lazy"
                      />
                    ),
                  },
                  {
                    label: 'Plan',
                    node: <span className={styles.plan} dangerouslySetInnerHTML={{ __html: planSvg }} />,
                  },
                ].reverse()}
              />
            </ImageCaption>
            </div>
          </div>
          </LayerPin>
          {/* Below the pinned peel, so the sticky stage stays one screen tall. */}
          <div className={`${styles.wrap} ${styles.split} ${styles.wide}`}>
            <div className={styles.spanAll}>
              <ImageCaption
                tabLabel="ready-about · the frigate"
                caption="Fig. 05b — The 1797 frigate, the biggest boat in the game: under sail, from the helm, and bow-on."
              >
                <ul
                  className={`${styles.strip} ${styles.stripStack}`}
                  aria-label="The frigate in three stills"
                >
                  {FRIGATE.map((s, i, all) => (
                    <li key={s.src}>
                      <ZoomImg
                        name={s.src}
                        alt={s.alt}
                        caption={s.cap}
                        set={all}
                        index={i}
                        sizes={SIZES_THIRD_STACK}
                      />
                      <span className={styles.chip} aria-hidden="true">
                        {s.cap}
                      </span>
                    </li>
                  ))}
                </ul>
              </ImageCaption>
            </div>
          </div>
        </section>

        {/* ——— 08 · WILDLIFE ——— */}
        <section className={styles.ch} id="wildlife" aria-labelledby="wildlife-h">
          <div className={styles.wrap}>
            <div className={styles.crumb}>08 · Wildlife</div>
            <h2 className={styles.h2} id="wildlife-h">
              The birds keep the lake's real calendar.
            </h2>
            <p className={styles.lede}>
              Every bird comes from public sighting records: the right species for the month, the
              hour and the weather. White pelicans arrive in October, leave in April, and lift off
              if you sail too close.
            </p>
          </div>
          <figure className={styles.bleedFig}>
            <WildVideo
              src={`${MEDIA}/pelicans-lift.mp4`}
              poster={rs('pelicans-air', FULL).src}
              label="A raft of 24 white pelicans runs across the water and takes off as a keelboat sails toward them."
            />
            {/* Screen readers only (Bean, 2026-12-10): no visible caption under the clip. */}
            <figcaption className="sr-only">
              Fig. 06 — 24 white pelicans on Lake Ray Hubbard, late November. The video plays on its
              own as you reach it, muted, and pauses when you scroll away.
            </figcaption>
          </figure>
          <div className={styles.wrap}>
            <ImageCaption
              tabLabel="ready-about · the lift-off, frame by frame"
              caption="Fig. 06a — Three frames from the same take."
            >
              <ul className={`${styles.strip} ${styles.stripStack}`} aria-label="The lift-off in three stills">
                {[
                  { src: 'pelicans-raft', alt: 'White pelicans resting in a line on the lake.', cap: 'Resting' },
                  { src: 'pelicans-run', alt: 'The first pelicans run along the water and open their wings.', cap: 'The boat comes inside 80 m' },
                  { src: 'pelicans-air', alt: 'The flock flies low over the water toward the camera.', cap: 'Up and away' },
                ].map((s, i, all) => (
                  <li key={s.src}>
                    <ZoomImg name={s.src} alt={s.alt} caption={s.cap} set={all} index={i} sizes={SIZES_THIRD_STACK} />
                    <span className={styles.chip} aria-hidden="true">
                      {s.cap}
                    </span>
                  </li>
                ))}
              </ul>
            </ImageCaption>
            <div className={styles.wild}>
              <ImageCaption
                tabLabel="ready-about · bird calendar"
                caption="Fig. 06b — The lake's 11 birds by month, from the game's own table. Records: GBIF (iNaturalist and others), CC0 and CC BY."
              >
                <Diagram svg={birdsSvg} className={`${styles.diaFit} ${styles.birds}`} noZoom />
              </ImageCaption>
              <ImageCaption
                tabLabel="ready-about · how they behave"
                caption="Fig. 06c — Five rules the birds follow in the game."
              >
                <ul className={styles.rules}>
                  {BIRD_RULES.map((r) => (
                    <li key={r.when}>
                      <b>{r.when}</b>
                      {r.what}
                    </li>
                  ))}
                </ul>
              </ImageCaption>
            </div>
            <div className={styles.tags}>
              <Tag variant="green" label="11 lake birds" />
              <Tag variant="green" label="5 sailing areas" />
              <Tag variant="green" label="Open-licence records" />
            </div>
            <Details summary="Go deeper: where the birds come from">
              Each sailing area has its own table, built from public sighting records with licences
              that allow a game to be sold. Birds are the first phase; more wildlife comes after
              the first release.
            </Details>
          </div>
        </section>

        {/* ——— 09 · NINE WEEKS ——— */}
        <section className={styles.ch} id="timeline" aria-labelledby="timeline-h">
          <div className={styles.wrap}>
            <div className={styles.crumb}>09 · Nine weeks</div>
            <h2 className={styles.h2} id="timeline-h">
              Two days to a playable&nbsp;sim. Eight&nbsp;weeks of decisions to make it good.
            </h2>
            <p className={styles.lede}>
              Agents made it fast to build a lot. The real work was choosing what to cut, what to
              fix first, and when speed had stopped being progress.
            </p>
            <ImageCaption
              tabLabel="ready-about · decisions"
              caption="Fig. 07 — Decisions, 11 Oct to 18 Dec 2026. The amber band is the freeze before the first release."
            >
              <Diagram svg={timelineSvg} noZoom />
            </ImageCaption>
            <ImageCaption
              tabLabel="ready-about · then and now"
              caption="Fig. 07b — The same three shots, eight weeks apart: same camera, time and weather. The water gained chop, a bow wave and spray, the clouds went from clay to soft cumulus, and low sun now warms the sky and lays a path on the water."
            >
              {THEN_NOW.map((pair, p) => (
                <ul
                  key={pair.key}
                  className={`${styles.strip} ${styles.strip2}`}
                  aria-label={`${pair.label}, 18 October and 10 December`}
                >
                  {pair.shots.map((s, i) => (
                    <li key={s.src}>
                      <ZoomImg name={s.src} alt={s.alt} caption={`${pair.label} · ${s.cap}`} set={THEN_NOW_ALL} index={p * 2 + i} />
                      <span className={styles.chip} aria-hidden="true">
                        {s.cap}
                      </span>
                    </li>
                  ))}
                </ul>
              ))}
            </ImageCaption>
          </div>
        </section>

        {/* ——— 10 · OUTCOMES + CLOSE ——— */}
        <section className={styles.ch} id="close" aria-labelledby="close-h">
          <div className={styles.wrap}>
            <div className={styles.crumb}>10 · Outcomes</div>
            <h2 className="sr-only" id="close-h">
              Outcomes
            </h2>
            <div className={styles.stats}>
              <StatGrid cols={3}>
                <StatBlock
                  value="30/30"
                  label="Polar points within 10%"
                  body="Against 13 race certificates for this 22-foot one-design keelboat."
                />
                <StatBlock value="572" label="Automated tests" body="As of 7 Dec." />
                <StatBlock value="190" label="Real clips graded" />
                <StatBlock value="9" label="Public data sources" />
                <StatBlock value="11" label="Lake birds" body="From public sighting records." />
                <StatBlock value="Dec 18" label="First release" body="With the frigate." />
              </StatGrid>
            </div>
            <p className={styles.closeHeading}>See the code, or ask the chat about it.</p>
            <div className={styles.btns}>
              <Button variant="primary" href={REPO_URL}>
                View the code ↗<span className="sr-only"> (opens in new tab)</span>
              </Button>
              <Button variant="ghost" href="/work/ready-about">
                Ask the chat about it ›
              </Button>
            </div>
            <p className={styles.credits}>
              Data: USGS 3DEP, Texas Water Development Board,{' '}
              <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">
                © OpenStreetMap contributors
              </a>{' '}
              (ODbL), NOAA (HRRR, MRMS, ASOS, ENC, CO-OPS), Offshore Racing Congress; bird records
              from GBIF (iNaturalist and others, CC0 and CC BY). No agency or organisation named
              here endorses the game. Its charts and tides are for play, not navigation. Built with
              Unreal Engine; Unreal Engine is a trademark of Epic Games, Inc.
            </p>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <p className={styles.footerHeading}>
            Building something experts can't get wrong
            <span className={styles.footerQuestion}>?</span>
          </p>
          <div className={styles.footerLinks}>
            <a href="mailto:ben@viewbens.work" className={styles.footerLink}>
              ben@viewbens.work
            </a>
            <a
              href="https://www.linkedin.com/in/benjaminwmaxwell/"
              className={styles.footerLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
              <span className="sr-only"> (opens in new tab)</span>
            </a>
            <a
              href="https://github.com/benwmax"
              className={styles.footerLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </div>
        </div>
        <div className={styles.footerFine}>
          <span>© 2026 Ben Maxwell · viewbens.work</span>
        </div>
      </footer>
      <Lightbox
        zoom={zoom}
        onClose={() => setZoom(null)}
        onStep={(d) =>
          setZoom((z) => (z?.kind === 'img' ? { ...z, i: (z.i + d + z.shots.length) % z.shots.length } : z))
        }
      />
    </div>
    </ZoomContext.Provider>
  );
}

export default ReadyAboutPage;
