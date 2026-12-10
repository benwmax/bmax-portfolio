import type { Meta, StoryObj } from '@storybook/react-vite';
import { ImageCaption } from '../../components/ImageCaption';
import {
  CompareSlider,
  HeroReel,
  LayerPeel,
  RadarReplay,
  StormScrub,
} from '../../components/ReadyAbout';

// The Ready About page's new pieces (2026-12-07). Every other part of that page
// is an existing component; these five exist because nothing in the system
// plays a hero reel, compares two frames, peels a render apart, scrubs a storm
// on scroll or replays radar. Media comes from public/ready-about/.

const M = '/ready-about';

const meta = {
  title: 'Components/Ready About',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Five page-specific pieces for /ready-about. Each sits inside ImageCaption chrome (except ' +
          'the hero and the storm, which are full-bleed sections) and reads the --ra-* tokens, so ' +
          'they re-theme with Retro and Futuristic. Text over footage uses --ra-media-* tokens, ' +
          'which stay light-on-dark in both themes because footage is dark in both.',
      },
    },
    ai: {
      guidance:
        'Use these on the Ready About page only. For any other page, reach for the existing components first (ImageCaption, StatGrid, ProcessSteps).',
      contentRules: [
        'Every control works by keyboard: the slider handle is role="slider" with arrow keys; the peel and radar use native range inputs.',
        'Motion: only the hero autoplays (muted, with a pause button). Reduced motion or Save-Data gets the poster and a Play reel button; the storm scrub becomes a grid of stills.',
        'No real boat or club names in alt text or labels: "keelboat", "Lakeside Yacht Club".',
      ],
      avoid: [
        "Don't hardcode colours — add or reuse an --ra-* token in tokens.css.",
        "Don't autoplay anything else; the pelican video and radar wait for play.",
      ],
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Hero: Story = {
  name: 'HeroReel',
  parameters: {
    layout: 'fullscreen',
    ai: {
      guidance:
        'Full-viewport hero. The poster shows until the video has loaded; if the files are missing it stays a still with no dead controls.',
    },
  },
  render: () => (
    <HeroReel
      poster={`${M}/s01.jpg`}
      alt="Sailboats moored at a club dock on the game's home lake, rendered in the game."
      sources={[
        { src: `${M}/hero-1080.webm`, type: 'video/webm' },
        { src: `${M}/hero-1080.mp4`, type: 'video/mp4' },
      ]}
      cueTarget="none"
    >
      <div style={{ padding: '0 var(--space-6)', color: 'var(--ra-media-ink-strong)' }}>
        Ready About_
      </div>
    </HeroReel>
  ),
};

const compare = (
  <ImageCaption
    tabLabel="ready-about · week one vs now"
    caption="Fig. 01 — The same boat, five weeks apart. Drag to compare."
  >
    <CompareSlider
      ariaLabel="Compare the game on October 18 and November 27"
      before={{
        src: `${M}/then-oct18.webp`,
        alt: 'October 18: the boat under a screen full of panels, lake water showing through the hull.',
        label: 'Oct 18',
      }}
      after={{
        src: `${M}/now-nov27.webp`,
        alt: "November 27: the keelboat's hull close up, clean waterline.",
        label: 'Nov 27',
      }}
    />
  </ImageCaption>
);

export const Compare: Story = {
  name: 'CompareSlider',
  parameters: {
    ai: {
      guidance: 'Before/after of the same view. Drag, or focus the handle and use the arrow keys.',
      contentRules: ['Corner labels are short dates or states: "Oct 18", "Nov 27".'],
    },
  },
  render: () => compare,
};

export const CompareFuturistic: Story = {
  name: 'CompareSlider · Futuristic V2',
  parameters: { theme: 'futuristic' },
  render: () => compare,
};

const peel = (
  <ImageCaption
    tabLabel="ready-about · keelboat layers"
    caption="Fig. 07 — Drag to peel back the layers."
  >
    <LayerPeel
      ariaLabel="Peel back the layers: final, light, wireframe"
      layers={[
        { label: 'Final', node: <img src={`${M}/p1-final.webp`} alt="Final frame of the keelboat." /> },
        { label: 'Light', node: <img src={`${M}/p1-light.webp`} alt="Lighting pass of the same frame." /> },
        { label: 'Wireframe', node: <img src={`${M}/p1-wire.webp`} alt="Wireframe pass of the same frame." /> },
      ]}
    />
  </ImageCaption>
);

export const Peel: Story = {
  name: 'LayerPeel',
  parameters: {
    ai: {
      guidance:
        'One frame as a stack of passes, top first. The last layer is what is left when every other one is peeled.',
    },
  },
  render: () => peel,
};

export const PeelFuturistic: Story = {
  name: 'LayerPeel · Futuristic V2',
  parameters: { theme: 'futuristic' },
  render: () => peel,
};

export const Radar: Story = {
  name: 'RadarReplay',
  parameters: {
    ai: {
      guidance:
        'Real radar on a canvas beside the game. The ramp colours are the --ra-radar-1..5 tokens; the canvas re-reads them when the theme flips.',
    },
  },
  render: () => (
    <ImageCaption tabLabel="ready-about · 2023-06-11 replay" caption="Fig. 05 — Radar and game.">
      <RadarReplay
        dataUrl={`${M}/radar-2023-06-11.json`}
        radarLabel="NOAA MRMS radar over Lake Ray Hubbard, 11 June 2023."
        game={[
          { from: 0, src: `${M}/p3-realday-first.webp`, alt: 'The game before the squall.' },
          { from: 30, src: `${M}/p3-realday-mid.webp`, alt: 'The game during the squall.' },
          { from: 46, src: `${M}/p3-realday-last.webp`, alt: 'The game after the squall.' },
        ]}
      />
    </ImageCaption>
  ),
};

export const Storm: Story = {
  name: 'StormScrub',
  parameters: {
    layout: 'fullscreen',
    ai: {
      guidance:
        'Scroll through the tall section to scrub calm to squall. Native scroll, no jacking; reduced motion shows the stills in a grid.',
    },
  },
  render: () => (
    <StormScrub
      crumb="08 · Water and sky"
      title="Calm to squall in one scroll."
      stages={['light air, glassy', 'breeze fills in', 'shelf cloud', 'rain curtain, 30+ kn']}
      frames={[
        { src: `${M}/p2-storm-first.webp`, alt: 'Calm: a keelboat on a quiet lake.' },
        { src: `${M}/p3-realday-first.webp`, alt: 'The front arrives over the club shore.' },
        { src: `${M}/p2-storm-mid.webp`, alt: 'Squall: rain and whitecaps across the lake.' },
      ]}
    />
  ),
};
