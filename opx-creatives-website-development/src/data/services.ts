/** OPX CREATIVES — services, capabilities and process copy. */

export type Capability = {
  index: string;
  title: string;
  description: string;
  benefit: string;
  icon: 'edit' | 'motion' | 'production' | 'social';
};

export const CAPABILITIES: Capability[] = [
  {
    index: '01',
    title: 'Video Editing',
    description: 'Transform raw footage into engaging, polished stories.',
    benefit: 'Every cut earns its place, so viewers stay for the last frame.',
    icon: 'edit',
  },
  {
    index: '02',
    title: 'Motion Graphics',
    description: 'Make complex ideas visually engaging through motion.',
    benefit: 'Say more in less time, without flattening the nuance.',
    icon: 'motion',
  },
  {
    index: '03',
    title: 'Creative Production',
    description: 'Build content that captures attention and communicates clearly.',
    benefit: 'One coherent vision from the first brief to the final export.',
    icon: 'production',
  },
  {
    index: '04',
    title: 'Social Media Creative',
    description: 'Help brands develop a consistent and recognizable visual identity.',
    benefit: 'A look and a rhythm audiences recognise before the logo.',
    icon: 'social',
  },
];

export type Service = {
  id: string;
  index: string;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
  benefit: string;
};

export const SERVICES: Service[] = [
  {
    id: 'video-editing',
    index: '01',
    title: 'Video Editing',
    summary: 'The cut decides whether anyone stays.',
    description:
      'We take hours of raw footage and find the story inside it. Structure, rhythm, sound and colour are shaped together until the piece feels inevitable — cinematic when it needs to be, fast when it has to be.',
    deliverables: ['Story structure and pacing', 'Dialogue and multi-camera cutting', 'Colour grading', 'Sound design and mix', 'Titles and lower thirds'],
    benefit: 'Footage becomes a story with a clear point of view.',
  },
  {
    id: 'short-form',
    index: '02',
    title: 'Short-form Video Production',
    summary: 'Built for the first second, not the last.',
    description:
      'Reels, Shorts and TikToks are won before the viewer decides to leave. We build vertical edits around a hook, a clear idea and a satisfying payoff, then finish them for the platform they live on.',
    deliverables: ['9:16 edits for Reels, Shorts and TikTok', 'Hook-first structure', 'Captions and kinetic type', 'Sound design for small speakers', 'Platform-ready exports'],
    benefit: 'Short videos that hold attention instead of chasing it.',
  },
  {
    id: 'long-form',
    index: '03',
    title: 'Long-form Video Editing',
    summary: 'Keep them watching past the intro.',
    description:
      'Episodes, interviews, documentaries and YouTube films need a different kind of tension. We shape long-form pieces around retention: strong openings, clean chapters, and no dead air.',
    deliverables: ['YouTube episodes and documentaries', 'Interview and talking-head edits', 'Chapter structure and retention pacing', 'B-roll, graphics and music', 'Master files plus cut-downs'],
    benefit: 'Long videos that respect the viewer’s time.',
  },
  {
    id: 'motion-graphics',
    index: '04',
    title: 'Motion Graphics',
    summary: 'Give the idea a shape it can move in.',
    description:
      'Some ideas are clearer when they move. We design and animate graphics that explain, emphasise and brand — from title sequences and UI animation to data stories and full explainers.',
    deliverables: ['Animated explainers', 'Logo and title animation', 'Product and UI animation', 'Data visualisation', 'Animated social assets'],
    benefit: 'Complex ideas understood in seconds, not paragraphs.',
  },
  {
    id: 'ugc-ads',
    index: '05',
    title: 'UGC Advertisement Editing',
    summary: 'Native feel, commercial discipline.',
    description:
      'Creator footage only works when it still feels real. We edit UGC into ads that keep the honesty of the original clip while adding the structure, pace and clarity a paid placement needs.',
    deliverables: ['Hook variations for testing', 'Native-feeling pacing', 'Captions, callouts and sound', 'Multiple aspect ratios', 'Ad-ready file naming and versions'],
    benefit: 'Ads that blend into the feed without disappearing in it.',
  },
  {
    id: 'podcast',
    index: '06',
    title: 'Podcast Editing',
    summary: 'Clean audio, sharp conversation, more clips.',
    description:
      'We clean the audio, tighten the conversation and cut the video — then pull out the moments worth sharing. One recording session becomes an episode and a week of social content.',
    deliverables: ['Multi-track audio clean-up and mix', 'Video podcast cutting', 'Tightened conversation and pacing', 'Social clips with captions', 'Episode masters and transcripts on request'],
    benefit: 'A podcast that sounds deliberate and travels further.',
  },
  {
    id: 'social-content',
    index: '07',
    title: 'Social Media Content',
    summary: 'Consistency is a design problem.',
    description:
      'We build repeatable formats, templates and edit systems so a brand looks like itself everywhere — every week, on every platform, without starting from a blank timeline each time.',
    deliverables: ['Batch edits and content series', 'Reusable templates and motion kits', 'Platform-native formats', 'Thumbnail and cover systems', 'Asset libraries and naming conventions'],
    benefit: 'A recognisable identity that scales with output.',
  },
  {
    id: 'creative-strategy',
    index: '08',
    title: 'Creative Strategy',
    summary: 'Decide what to make before making it.',
    description:
      'Before a frame is cut, we work out what the video has to do, who it is for and why they should care. Concepts, scripts, hooks and visual direction — so production starts with a target.',
    deliverables: ['Creative direction and concepts', 'Scriptwriting and storyboards', 'Hook and angle exploration', 'Format and platform planning', 'Visual direction for video'],
    benefit: 'Less trial and error. More work that lands on purpose.',
  },
];

export type ProcessStep = {
  index: string;
  title: string;
  description: string;
};

export const PROCESS: ProcessStep[] = [
  {
    index: '01',
    title: 'Discover',
    description: 'We learn what you want to say, who you are saying it to, and what the video has to achieve.',
  },
  {
    index: '02',
    title: 'Strategize',
    description: 'Format, hook, structure and look are decided before a single frame is cut.',
  },
  {
    index: '03',
    title: 'Create',
    description: 'Edit, motion, sound and colour are shaped together, reviewed with you and refined until they land.',
  },
  {
    index: '04',
    title: 'Deliver',
    description: 'Final files are exported for every platform and ratio you need — organised and ready to publish.',
  },
];

export const PILLARS = [
  {
    title: 'Create',
    description: 'Start with a point of view, not a template. The idea comes before the edit.',
  },
  {
    title: 'Edit',
    description: 'Remove everything that does not earn its place. Rhythm is the argument.',
  },
  {
    title: 'Inspire',
    description: 'Make work people want to pass on. That is the only metric that matters.',
  },
];

export const PRINCIPLES = [
  {
    index: '01',
    title: 'Start with the point',
    description: 'Every project begins with one sentence: what should the viewer think, feel or do when the video ends?',
  },
  {
    index: '02',
    title: 'Edit for the viewer',
    description: 'We cut for someone scrolling, not for the person who filmed it. If a moment does not move the story, it goes.',
  },
  {
    index: '03',
    title: 'Design the sound',
    description: 'Half of the picture is audio. Music, silence and rhythm are treated as design decisions, not afterthoughts.',
  },
  {
    index: '04',
    title: 'Finish for the platform',
    description: 'Ratio, captions, safe areas and file specs are part of the creative — not a final export preset.',
  },
];
