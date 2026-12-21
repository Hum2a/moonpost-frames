export type VideoSeries = 'versus' | 'originals';

export type FilterTag =
  | 'All'
  | 'Versus'
  | 'Originals'
  | 'Pokémon'
  | 'Persona'
  | 'Dragon Ball'
  | 'Naruto+MHA'
  | 'BlazBlue';

export interface VideoPalette {
  primary: string;
  secondary: string;
  accent: string;
}

export interface VideoEntry {
  slug: string;
  title: string;
  series: VideoSeries;
  /** e.g. "01", "02" */
  seriesNumber: string;
  /** Display label e.g. "Moonpost Versus 01" or "Originals 01" */
  seriesLabel: string;
  franchises: string[];
  filterTags: Exclude<FilterTag, 'All'>[];
  /** Nullable until published on YouTube Shorts */
  youtubeId: string | null;
  /** Official Instagram reel URL (or profile fallback until individual reel ID is wired) */
  instagramReelUrl: string;
  /** Nullable numeric/shortcode reel ID for official iframe embed */
  instagramReelId: string | null;
  /** Relative cover asset path (or generated SVG data/path) */
  coverImage: string;
  /** Alt text with zero personal names */
  coverAlt: string;
  duration: string;
  /** ISO date string (Europe/London release time) */
  publishDate: string;
  /** Human-readable release note */
  scheduleLabel: string;
  description: string;
  hashtags: string[];
  isFanWork: boolean;
  isFeatured?: boolean;
  matchupLabel: string;
  palette: VideoPalette;
  /** Optional platform note when IG-only */
  instagramOnly?: boolean;
}

export interface VideoSourceAdapter {
  fetchVideos(): Promise<VideoEntry[]>;
  getFeaturedVideo(videos: VideoEntry[]): VideoEntry;
}
