import type { Meta, StoryObj } from '@storybook/react-vite';
import { ReadyAboutPage } from '../pages/ReadyAbout/ReadyAboutPage';

const meta = {
  title: 'Pages/Ready About',
  component: ReadyAboutPage,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          "Ready About: Sailing — Ben's side project page (/ready-about, 2026-12-07). A hero reel, " +
          'a CaseStudyHero brief, eleven short chapters (studio of one, research, physics, the ' +
          'lake, real weather, wildlife, boats, water and sky, shaping the game, the timeline, ' +
          'outcomes) and the site footer. Copy is embedded in ReadyAboutPage.tsx.',
      },
    },
    ai: {
      guidance:
        'A long media page built from existing components plus the five Ready About pieces. Each chapter opens with the decision Ben made, then the evidence.',
      contentRules: [
        'Framing: Ben directed AI agents. Never "Claude built this." Keep the "Agents couldn\'t" row.',
        'No real boat or club names: "keelboat", "Lakeside Yacht Club". Real places and data credits stay.',
        'No "Get the game" link until a sign-up exists; GitHub links top and bottom only.',
        'No AI cost or time-spent numbers, and no "What I\'d do differently" section (Ben, Dec 5).',
      ],
      avoid: [
        "Don't add a contact block — the site footer is the contact.",
        "Don't show or claim fish, turtles or dolphins: only birds are in the first release.",
      ],
    },
  },
} satisfies Meta<typeof ReadyAboutPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Futuristic: Story = {
  name: 'Futuristic V2',
  parameters: {
    theme: 'futuristic',
    ai: {
      guidance:
        'The page under the Futuristic theme. Diagrams follow the --ra-* tokens; text over footage keeps the --ra-media-* set.',
    },
  },
};
