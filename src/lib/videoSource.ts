import { VIDEOS } from '../data/videos';
import type { VideoEntry, VideoSourceAdapter } from '../types/video';

/**
 * Local static adapter backed by `src/data/videos.ts`.
 * Designed so it can later be replaced with a Projects Content Library API fetch
 * without touching UI components.
 */
export const localVideoSource: VideoSourceAdapter = {
  async fetchVideos(): Promise<VideoEntry[]> {
    return VIDEOS;
  },
  getFeaturedVideo(videos: VideoEntry[]): VideoEntry {
    return videos.find((v) => v.isFeatured) ?? videos[0];
  },
};

export function createApiVideoSource(endpointUrl: string): VideoSourceAdapter {
  return {
    async fetchVideos(): Promise<VideoEntry[]> {
      const response = await fetch(endpointUrl);
      if (!response.ok) {
        throw new Error(`Failed to fetch Moonpost video catalogue (${response.status})`);
      }
      return (await response.json()) as VideoEntry[];
    },
    getFeaturedVideo(videos: VideoEntry[]): VideoEntry {
      return videos.find((v) => v.isFeatured) ?? videos[0];
    },
  };
}
