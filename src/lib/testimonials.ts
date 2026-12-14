/**
 * Cohort 01 testimonials for /unrejectable.
 *
 * Entries marked `draft: true` hold placeholder copy, not anyone's words. They
 * render under `npm run dev` only, so the layout can be reviewed while the real
 * testimonials come in, and a production build skips them. The whole section
 * disappears while every entry is a draft.
 *
 * When someone's testimonial arrives: paste their words into `headline` (and
 * `body` if there's more worth keeping), add `youtubeId` if they sent a video,
 * then delete `draft`.
 */
export type Testimonial = {
  name: string;
  /** One short line under the name: role, company, or what they're building. */
  role: string;
  /** The line a stranger would remember. Their words, trimmed, never rewritten. */
  headline: string;
  /** Two or three sentences of context. Optional. */
  body?: string;
  /** Square photo under /public, e.g. "/testimonials/ace.jpg". Initials show without one. */
  photo?: string;
  /** The 11-character YouTube video id. Without one the card shows a "Video coming soon" frame. */
  youtubeId?: string;
  draft?: boolean;
};

export const COHORT_01_TESTIMONIALS: Testimonial[] = [
  {
    name: 'Azeez Elegbede',
    role: 'Ace · Open-source maintainer, AsyncAPI',
    headline: 'Ace’s one-line takeaway goes here, word for word.',
    body: 'Then two or three sentences from what Ace sends: where things stood before the four weeks, what changed, and what happened because of it.',
    draft: true,
  },
  {
    name: 'Juan Cruz Viotti',
    role: 'Founder, Sourcemeta',
    headline: 'Juan’s line goes here: the sentence a stranger would remember.',
    body: 'A little context from the rest of what Juan writes. Kept short, so the video does the heavy lifting when there is one.',
    // Stand-in video (YouTube's first upload) so the preview shows a playable
    // card next to an empty one. Replace with Juan's.
    youtubeId: 'jNQXAC9IVRw',
    draft: true,
  },
];
