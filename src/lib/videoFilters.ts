import type { FilterTag, VideoEntry } from '../types/video';

export const FILTER_TAGS: FilterTag[] = [
  'All',
  'Versus',
  'Originals',
  'Pokémon',
  'Persona',
  'Dragon Ball',
  'Naruto+MHA',
  'BlazBlue',
];

export function filterVideos(videos: VideoEntry[], activeTag: FilterTag): VideoEntry[] {
  if (activeTag === 'All') {
    return videos;
  }
  return videos.filter((video) => video.filterTags.includes(activeTag));
}

export function getSeriesCounts(videos: VideoEntry[]): Record<FilterTag, number> {
  return FILTER_TAGS.reduce(
    (acc, tag) => {
      acc[tag] = filterVideos(videos, tag).length;
      return acc;
    },
    {} as Record<FilterTag, number>,
  );
}

export function getYouTubeWatchUrl(youtubeId: string): string {
  return `https://www.youtube.com/shorts/${youtubeId}`;
}

export function getYouTubeThumbnailUrl(youtubeId: string): string {
  return `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
}

export function getInstagramEmbedUrl(reelId: string): string {
  return `https://www.instagram.com/reel/${reelId}/embed/`;
}
