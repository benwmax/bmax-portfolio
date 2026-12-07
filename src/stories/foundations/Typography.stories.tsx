import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';

const meta = {
  title: 'Foundations/Typography',
  parameters: {
    layout: 'fullscreen',
    ai: {
      guidance:
        'Consult before choosing a font or type size. The two-mono system has strict rules — mixing family roles breaks the aesthetic.',
      contentRules: [
        'Space Mono (--font-mono-display): wordmark, nav, buttons, tags, ALL CAPS labels. Runs wide — use negative tracking at display sizes.',
        'IBM Plex Mono (--font-mono-ui): metadata, small labels, code, anything Space Mono makes too loud below ~13px.',
        'System sans (--font-sans): case study body copy and long-form prose ONLY. Never for UI chrome or labels.',
        'Type scale is fluid (clamp, rem floor and ceiling) — use token names (text-xs, text-sm, text-prose, etc.), never arbitrary px values.',
      ],
      avoid: [
        'Never use system sans for navigation, buttons, tags, or labels.',
        'Never use Space Mono for body text or continuous reading.',
        'Never mix font-mono-display and font-mono-ui in the same text block.',
        'Never use arbitrary font sizes outside the token scale.',
      ],
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── Shared style shortcuts ───────────────────────────────────────────────────

const s = {
  bg: 'var(--color-bg-page)',
  textPrimary: 'var(--color-text-primary)',
  textSecond: 'var(--color-text-secondary)',
  textTert: 'var(--color-text-tertiary)',
  fontDisplay: 'var(--font-mono-display)',
  fontMono: 'var(--font-mono-ui)',
  fontSans: 'var(--font-sans)',
  borderSubtle: '1px solid var(--color-border-subtle)',
  borderDefault: '1px solid var(--color-border-default)',
} as const;

// ─── Helpers ──────────────────────────────────────────────────────────────────

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        fontFamily: s.fontDisplay,
        fontSize: '0.625rem',
        letterSpacing: '0.12em',
        textTransform: 'uppercase' as const,
        color: s.textTert,
        fontWeight: 400,
        margin: '40px 0 0',
        padding: '0 0 8px',
        borderBottom: s.borderDefault,
      }}
    >
      {children}
    </div>
  );
}

// ─── Token data ───────────────────────────────────────────────────────────────

const FONTS = [
  {
    token: '--font-mono-display',
    family: 'var(--font-mono-display)',
    name: 'Space Mono',
    sample: 'Space Mono — wordmark, nav, buttons, tags, ALL CAPS labels',
    size: '1rem',
    weight: 400,
    tracking: '-0.01em',
  },
  {
    token: '--font-mono-ui',
    family: 'var(--font-mono-ui)',
    name: 'IBM Plex Mono',
    sample: 'IBM Plex Mono — body metadata, small labels, code snippets',
    size: '1rem',
    weight: 400,
    tracking: '0em',
  },
  {
    token: '--font-sans',
    family: 'var(--font-sans)',
    name: 'System sans-serif',
    sample: 'System sans-serif — case study body copy and long-form prose only',
    size: '1rem',
    weight: 400,
    tracking: '0em',
  },
];

// Fluid since 2026-12-07: each step grows from its phone size (390px viewport)
// to its large-screen size (2560px viewport). Specimens render the live token,
// so resizing the Storybook canvas shows the scale moving.
const TYPE_SCALE = [
  { token: '--text-xs', px: '11 → 12px', usage: 'Uppercase kickers, timestamps' },
  { token: '--text-sm', px: '12 → 13px', usage: 'Tags, meta, image captions' },
  { token: '--text-base', px: '14 → 15px', usage: 'Mono UI text, card titles' },
  { token: '--text-prose', px: '16 → 19px', usage: 'Sans body copy' },
  { token: '--text-md', px: '15 → 17px', usage: 'Subheadings' },
  { token: '--text-lg', px: '17 → 20px', usage: 'Section headings, ledes' },
  { token: '--text-xl', px: '20 → 26px', usage: 'Page headings' },
  { token: '--text-2xl', px: '24 → 32px', usage: 'Hero text' },
  { token: '--text-3xl', px: '28 → 44px', usage: 'Large hero' },
];

const TRACKING = [
  { token: '--tracking-tight', value: '-0.02em', note: 'Space Mono display sizes only' },
  { token: '--tracking-snug', value: '-0.01em', note: 'Space Mono headings' },
  { token: '--tracking-normal', value: '0em', note: 'Default' },
  { token: '--tracking-wide', value: '0.05em', note: 'Nav links, metadata' },
  { token: '--tracking-wider', value: '0.08em', note: 'Hero subtitle' },
  { token: '--tracking-widest', value: '0.12em', note: 'ALL CAPS labels, status text' },
  { token: '--tracking-ultra', value: '0.15em', note: 'Tags, badge text' },
];

const LEADING = [
  { token: '--leading-none', value: '1', note: 'Single-line / display — headings, UI chrome' },
  { token: '--leading-tight', value: '1.25', note: 'Compact headings, card titles' },
  { token: '--leading-snug', value: '1.375', note: 'Subheadings, short blocks' },
  { token: '--leading-normal', value: '1.5', note: 'Default UI text' },
  { token: '--leading-prose', value: '1.7', note: 'Case study body copy — long-form reading' },
];

const PROSE_SAMPLE =
  "I've worked across travel, insurance, fintech, and mortgage — building tools that experts actually adopt. The work is in the details: the decision that made onboarding 6 months faster.";

// Futuristic swaps three font tokens: --font-mono-display → Space Grotesk, and both
// --font-mono-ui and --font-sans → IBM Plex Sans (Ben, 2026-11-01). The type scale,
// tracking, and leading are unchanged between themes.
const FUTURISTIC_FONTS = [
  {
    ...FONTS[0],
    name: 'Space Grotesk',
    sample: 'Space Grotesk — wordmark, nav, buttons, tags, headings',
  },
  {
    ...FONTS[1],
    name: 'IBM Plex Sans',
    sample: 'IBM Plex Sans — chips, chat input, labels, metadata',
  },
  {
    ...FONTS[2],
    name: 'IBM Plex Sans',
    sample: 'IBM Plex Sans — chat replies, case study copy, long-form prose',
  },
];

// ─── Story ────────────────────────────────────────────────────────────────────

export const Reference: Story = {
  name: 'Typography Reference',
  parameters: {
    ai: {
      guidance:
        'The two-mono font system reference. Space Mono for UI chrome, IBM Plex Mono for functional text, system sans for prose only.',
      contentRules: [
        'Space Mono: wordmark, nav, buttons, tags, ALL CAPS labels.',
        'IBM Plex Mono: metadata, small labels, code, everything Space Mono makes too loud below ~13px.',
        'System sans: case study body copy only — never for UI chrome.',
        'Type scale uses rem tokens — never arbitrary px values.',
      ],
    },
  },
  render: () => (
    <div style={{ background: s.bg, padding: '48px', fontFamily: s.fontMono, minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ marginBottom: 8 }}>
        <div
          style={{
            fontFamily: s.fontDisplay,
            fontSize: '0.625rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: s.textTert,
            fontWeight: 400,
          }}
        >
          Foundations
        </div>
        <div
          style={{
            fontFamily: s.fontDisplay,
            fontSize: '1.375rem',
            letterSpacing: '-0.01em',
            color: s.textPrimary,
            fontWeight: 700,
          }}
        >
          Typography
        </div>
        <div
          style={{
            fontFamily: s.fontSans,
            fontSize: '0.8125rem',
            color: s.textSecond,
            marginTop: 6,
          }}
        >
          Two-font mono system. Space Mono for UI chrome and display; IBM Plex Mono for functional
          text at small sizes. System sans reserved for prose — never for navigation or labels.
        </div>
      </div>

      {/* Font Families */}
      <SectionTitle>Font Families</SectionTitle>
      {FONTS.map(({ token, family, sample, size, weight, tracking }) => (
        <div key={token} style={{ padding: '12px 0', borderBottom: s.borderSubtle }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '200px 1fr',
              gap: '0 16px',
              alignItems: 'baseline',
            }}
          >
            <span style={{ fontFamily: s.fontMono, fontSize: '0.6875rem', color: s.textTert }}>
              {token}
            </span>
            <span
              style={{
                fontFamily: family,
                fontSize: size,
                fontWeight: weight,
                letterSpacing: tracking,
                color: s.textPrimary,
              }}
            >
              {sample}
            </span>
          </div>
        </div>
      ))}

      {/* Type Scale */}
      <SectionTitle>Type Scale</SectionTitle>
      {TYPE_SCALE.map(({ token, px, usage }) => (
        <div
          key={token}
          style={{
            display: 'grid',
            gridTemplateColumns: '150px 100px 1fr',
            gap: '0 16px',
            alignItems: 'center',
            padding: '7px 0',
            borderBottom: s.borderSubtle,
          }}
        >
          <span style={{ fontFamily: s.fontMono, fontSize: '0.6875rem', color: s.textTert }}>
            {token}
          </span>
          <span style={{ fontFamily: s.fontMono, fontSize: '0.6875rem', color: s.textSecond }}>
            {px}
          </span>
          <span
            style={{
              fontFamily: s.fontMono,
              fontSize: `var(${token})`,
              color: s.textPrimary,
              letterSpacing: '-0.01em',
            }}
          >
            {usage}
          </span>
        </div>
      ))}

      {/* Letter Spacing */}
      <SectionTitle>Letter Spacing</SectionTitle>
      {TRACKING.map(({ token, value }) => (
        <div
          key={token}
          style={{
            display: 'grid',
            gridTemplateColumns: '210px 80px 1fr',
            gap: '0 16px',
            alignItems: 'center',
            padding: '8px 0',
            borderBottom: s.borderSubtle,
          }}
        >
          <span style={{ fontFamily: s.fontMono, fontSize: '0.6875rem', color: s.textTert }}>
            {token}
          </span>
          <span style={{ fontFamily: s.fontMono, fontSize: '0.6875rem', color: s.textSecond }}>
            {value}
          </span>
          <span
            style={{
              fontFamily: s.fontDisplay,
              fontSize: '0.8125rem',
              color: s.textPrimary,
              letterSpacing: value,
            }}
          >
            OPEN POSITIONS — STATUS ACTIVE
          </span>
        </div>
      ))}

      {/* Line Height */}
      <SectionTitle>Line Height</SectionTitle>
      {LEADING.map(({ token, value, note }) => (
        <div
          key={token}
          style={{
            display: 'grid',
            gridTemplateColumns: '190px 60px 1fr',
            gap: '0 16px',
            alignItems: 'start',
            padding: '12px 0',
            borderBottom: s.borderSubtle,
          }}
        >
          <div>
            <div style={{ fontFamily: s.fontMono, fontSize: '0.6875rem', color: s.textTert }}>
              {token}
            </div>
            <div
              style={{
                fontFamily: s.fontSans,
                fontSize: '0.6875rem',
                color: s.textTert,
                marginTop: 4,
              }}
            >
              {note}
            </div>
          </div>
          <span
            style={{
              fontFamily: s.fontMono,
              fontSize: '0.6875rem',
              color: s.textSecond,
              paddingTop: 2,
            }}
          >
            {value}
          </span>
          <span
            style={{
              fontFamily: s.fontSans,
              fontSize: '0.8125rem',
              color: s.textPrimary,
              lineHeight: value,
            }}
          >
            {PROSE_SAMPLE}
          </span>
        </div>
      ))}
    </div>
  ),
};

export const FuturisticReference: Story = {
  name: 'Typography Reference — Futuristic V2',
  parameters: {
    theme: 'futuristic',
    docs: {
      description: {
        story:
          'Under the Futuristic theme, Space Grotesk replaces Space Mono for the wordmark, nav, ' +
          'buttons, and tags, and IBM Plex Sans replaces both IBM Plex Mono (UI text) and the system ' +
          'sans (prose), so nothing reads as a terminal (2026-11-01). The type scale, letter spacing, ' +
          'and line height are identical to Retro.',
      },
    },
    ai: {
      guidance:
        'The Futuristic theme swaps fonts by token only: Space Grotesk for --font-mono-display, IBM Plex Sans for --font-mono-ui and --font-sans. Scale, tracking, and leading are unchanged between themes.',
      contentRules: [
        'Space Grotesk fills the same role Space Mono has in Retro: wordmark, nav, buttons, tags, ALL CAPS labels.',
        '--font-mono-ui keeps its name in Futuristic even though it resolves to a sans — components never change per theme, only tokens.',
        'Never introduce another font family — Futuristic is exactly Space Grotesk + IBM Plex Sans.',
      ],
    },
  },
  render: () => (
    <div style={{ background: s.bg, padding: '48px', fontFamily: s.fontMono, minHeight: '100vh' }}>
      <div style={{ marginBottom: 8 }}>
        <div
          style={{
            fontFamily: s.fontDisplay,
            fontSize: '0.625rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: s.textTert,
            fontWeight: 400,
          }}
        >
          Foundations
        </div>
        <div
          style={{
            fontFamily: s.fontDisplay,
            fontSize: '1.375rem',
            letterSpacing: '-0.01em',
            color: s.textPrimary,
            fontWeight: 700,
          }}
        >
          Typography — Futuristic V2
        </div>
        <div
          style={{
            fontFamily: s.fontSans,
            fontSize: '0.8125rem',
            color: s.textSecond,
            marginTop: 6,
          }}
        >
          Space Grotesk replaces Space Mono for display and chrome, and IBM Plex Sans replaces the
          monospace UI text and system sans. Plex Sans is the sans sibling of Retro's Plex Mono, so
          the two themes still share a family.
        </div>
      </div>

      <SectionTitle>Font Families</SectionTitle>
      {FUTURISTIC_FONTS.map(({ token, family, sample, size, weight, tracking }) => (
        <div key={token} style={{ padding: '12px 0', borderBottom: s.borderSubtle }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '200px 1fr',
              gap: '0 16px',
              alignItems: 'baseline',
            }}
          >
            <span style={{ fontFamily: s.fontMono, fontSize: '0.6875rem', color: s.textTert }}>
              {token}
            </span>
            <span
              style={{
                fontFamily: family,
                fontSize: size,
                fontWeight: weight,
                letterSpacing: tracking,
                color: s.textPrimary,
              }}
            >
              {sample}
            </span>
          </div>
        </div>
      ))}

      <SectionTitle>Unchanged from Retro</SectionTitle>
      <div
        style={{
          fontFamily: s.fontSans,
          fontSize: '0.8125rem',
          color: s.textSecond,
          padding: '12px 0',
        }}
      >
        Type scale, letter spacing, and line height tokens are identical between themes — see the
        Retro <code style={{ fontFamily: s.fontMono }}>Typography Reference</code> story above for
        the full tables.
      </div>
    </div>
  ),
};
