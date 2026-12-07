// The Ready About page's new pieces (2026-12-07). Everything else on that page
// is an existing component; these exist because nothing in the system plays a
// hero reel, compares two frames, peels a render apart, scrubs a storm on
// scroll, or replays radar. Stories: Components/Ready About.
export { HeroReel } from './HeroReel';
export type { HeroReelProps } from './HeroReel';
export { CompareSlider } from './CompareSlider';
export type { CompareSliderProps, CompareImage } from './CompareSlider';
export { LayerPeel } from './LayerPeel';
export type { LayerPeelProps, PeelLayer } from './LayerPeel';
export { StormScrub } from './StormScrub';
export type { StormScrubProps, StormFrame } from './StormScrub';
export { RadarReplay } from './RadarReplay';
export type { RadarReplayProps, GameStill } from './RadarReplay';
