/**
 * Fallback media.
 *
 * The website always loads its videos from the generated manifest
 * (assets/js/media.js). This seed list is only used when that file cannot be
 * reached — for example when index.html is opened on its own. It mirrors the
 * sample clips shipped in assets/videos so the showcase never appears broken.
 *
 * All seed clips are licensed stock footage, flagged as samples.
 */
import type { RawMediaItem } from '../lib/media';

const V = 'https://videos.pexels.com/video-files';
const I = 'https://images.pexels.com/videos';
const q = 'auto=compress&cs=tinysrgb&fit=crop';

const short = (file: string, title: string, category: string, categoryLabel: string, src: string, poster: string | null): RawMediaItem => ({
  id: `short/${file.replace(/\.[^.]+$/, '')}`,
  kind: 'short',
  title,
  slug: file.replace(/\.[^.]+$/, '').split('__')[0],
  category,
  categoryLabel,
  file,
  src,
  poster,
  sample: true,
});

const long = (file: string, title: string, category: string, categoryLabel: string, src: string, poster: string | null): RawMediaItem => ({
  id: `long/${file.replace(/\.[^.]+$/, '')}`,
  kind: 'long',
  title,
  slug: file.replace(/\.[^.]+$/, '').split('__')[0],
  category,
  categoryLabel,
  file,
  src,
  poster,
  sample: true,
});

export const seedMedia = {
  short: [
    short('sample-cold-brew-pour__ugc.mp4', 'Sample Cold Brew Pour', 'ugc', 'UGC',
      `${V}/35035084/14840929_1080_1920_30fps.mp4`, `${I}/35035084/cold-coffee-35035084.jpeg?${q}&w=540&h=960`),
    short('sample-cosmetic-drop__commercial.mp4', 'Sample Cosmetic Drop', 'commercial', 'Commercial',
      `${V}/6801656/6801656-sd_540_960_30fps.mp4`, `${I}/6801656/4k-4k-resolution-4k-video-aromatherapy-6801656.jpeg?${q}&w=540&h=960`),
    short('sample-finance-reel__motion-graphics.mp4', 'Sample Finance Reel', 'motion-graphics', 'Motion Graphics',
      `${V}/7989855/7989855-sd_540_960_25fps.mp4`, `${I}/7989855/adult-analogue-business-communication-7989855.jpeg?${q}&w=540&h=960`),
    short('sample-kinetic-tubes__motion-graphics.mp4', 'Sample Kinetic Tubes', 'motion-graphics', 'Motion Graphics',
      `${V}/16456768/16456768-sd_540_960_30fps.mp4`, `${I}/16456768/3d-color-digital-fractal-16456768.jpeg?${q}&w=540&h=960`),
    short('sample-night-drive__commercial.mp4', 'Sample Night Drive', 'commercial', 'Commercial',
      `${V}/17243521/17243521-hd_1080_1920_24fps.mp4`, `${I}/17243521/after-rain-brazil-buildings-bus-17243521.jpeg?${q}&w=540&h=960`),
    short('sample-podcast-mic-check__podcast.mp4', 'Sample Podcast Mic Check', 'podcast', 'Podcast',
      `${V}/35289157/14950498_1080_1920_60fps.mp4`, `${I}/35289157/pexels-photo-35289157.jpeg?${q}&w=540&h=960`),
    short('sample-serum-routine__ugc.mp4', 'Sample Serum Routine', 'ugc', 'UGC',
      `${V}/7316377/7316377-sd_540_960_25fps.mp4`, `${I}/7316377/pexels-photo-7316377.jpeg?${q}&w=540&h=960`),
    short('sample-studio-host__podcast.mp4', 'Sample Studio Host', 'podcast', 'Podcast',
      `${V}/6948559/6948559-sd_540_960_24fps.mp4`, `${I}/6948559/pexels-photo-6948559.jpeg?${q}&w=540&h=960`),
  ],
  long: [
    long('sample-bottle-still-life__commercials.mp4', 'Sample Bottle Still Life', 'commercials', 'Commercials',
      `${V}/7191082/7191082-sd_960_540_30fps.mp4`, `${I}/7191082/alternative-aroma-aromatherapy-aromatic-7191082.jpeg?${q}&w=1280&h=720`),
    long('sample-film-crew__brand-films.mp4', 'Sample Film Crew', 'brand-films', 'Brand Films',
      `${V}/34677880/14698571_1920_1080_25fps.mp4`, `${I}/34677880/pexels-photo-34677880.jpeg?${q}&w=1280&h=720`),
    long('sample-host-monologue__content.mp4', 'Sample Host Monologue', 'content', 'Content',
      `${V}/7586501/7586501-sd_960_540_24fps.mp4`, `${I}/7586501/adult-advance-women-amplify-women-band-7586501.jpeg?${q}&w=1280&h=720`),
    long('sample-iridescent-fluid__motion.mp4', 'Sample Iridescent Fluid', 'motion', 'Motion',
      `${V}/11738195/11738195-sd_960_540_24fps.mp4`, `${I}/11738195/pexels-photo-11738195.jpeg?${q}&w=1280&h=720`),
    long('sample-metallic-sphere__motion.mp4', 'Sample Metallic Sphere', 'motion', 'Motion',
      `${V}/34742993/14728256_1920_1080_30fps.mp4`, `${I}/34742993/pexels-photo-34742993.jpeg?${q}&w=1280&h=720`),
    long('sample-podcast-session__content.mp4', 'Sample Podcast Session', 'content', 'Content',
      `${V}/7586494/7586494-sd_960_540_24fps.mp4`, null),
    long('sample-studio-package__brand-films.mp4', 'Sample Studio Package', 'brand-films', 'Brand Films',
      `${V}/36604690/15520309_1920_1080_25fps.mp4`, `${I}/36604690/pexels-photo-36604690.jpeg?${q}&w=1280&h=720`),
    long('sample-timepiece-macro__commercials.mp4', 'Sample Timepiece Macro', 'commercials', 'Commercials',
      `${V}/11899562/11899562-sd_960_540_24fps.mp4`, `${I}/11899562/pexels-photo-11899562.jpeg?${q}&w=1280&h=720`),
  ],
};
