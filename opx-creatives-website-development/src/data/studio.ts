/**
 * OPX CREATIVES — studio configuration
 *
 * Everything in this file is content the studio owns. Nothing here is
 * invented for display: metrics and testimonials stay empty until real,
 * verified data is added, and the website adapts automatically.
 */
export type Stat = {
  label: string;
  /** Verified number only. Leave null until it can be verified. */
  value: number | null;
  /** Optional suffix such as "+" or "%". */
  suffix?: string;
  /** Optional short source note shown under the number. */
  note?: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

export const studio = {
  name: 'OPX CREATIVES',
  tagline: "WE DON'T FOLLOW TRENDS. WE EDIT THEM.",
  philosophy: 'CREATE. EDIT. INSPIRE.',

  /* ---------------------------------------------------------------- */
  /*  Contact details — replace with the studio's real details          */
  /* ---------------------------------------------------------------- */
  email: 'hello@opxcreatives.com',
  location: '',
  responseNote: 'We read every enquiry and reply with clear next steps.',
  socials: [] as { label: string; href: string }[],

  /**
   * Optional form endpoint (Formspree, Basin, a custom API — anything that
   * accepts a JSON POST). Example: 'https://formspree.io/f/xxxxxxx'.
   * When empty, the contact form composes a ready-to-send email instead,
   * so the form always has a working submission method.
   */
  formEndpoint: '',

  /** Currency symbol used for the budget ranges in the enquiry form. */
  currency: '$',
  budgetRanges: ['Under 1,000', '1,000 – 3,000', '3,000 – 10,000', '10,000+', 'Not sure yet'],

  /* ---------------------------------------------------------------- */
  /*  Verified metrics only — null means "not published"                */
  /* ---------------------------------------------------------------- */
  stats: [
    { label: 'Projects Completed', value: null },
    { label: 'Videos Delivered', value: null },
    { label: 'Creative Partners', value: null },
    { label: 'Industries Served', value: null },
  ] as Stat[],

  /* ---------------------------------------------------------------- */
  /*  Genuine client feedback only — empty means the collaboration      */
  /*  section is shown instead of testimonials.                         */
  /* ---------------------------------------------------------------- */
  testimonials: [] as Testimonial[],
};

export const SERVICE_OPTIONS = [
  'Video Editing',
  'Short-form Video Production',
  'Long-form Video Editing',
  'Motion Graphics',
  'UGC Advertisement Editing',
  'Podcast Editing',
  'Social Media Content',
  'Creative Strategy',
  'Multiple services',
  'Not sure yet',
];
