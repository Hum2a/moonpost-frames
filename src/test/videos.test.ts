import { describe, expect, it } from 'vitest';
import { VIDEOS, STUDIO_SOCIALS } from '../data/videos';
import {
  FILTER_TAGS,
  filterVideos,
  getInstagramEmbedUrl,
  getSeriesCounts,
  getYouTubeThumbnailUrl,
  getYouTubeWatchUrl,
} from '../lib/videoFilters';
import { localVideoSource } from '../lib/videoSource';

describe('Moonpost video data integrity', () => {
  it('contains all 15 scheduled YouTube drops plus 2 Instagram-only archive cuts', () => {
    expect(VIDEOS.length).toBe(17);
    const scheduled = VIDEOS.filter((v) => !v.instagramOnly);
    const igOnly = VIDEOS.filter((v) => v.instagramOnly);
    expect(scheduled.length).toBe(15);
    expect(igOnly.length).toBe(2);
  });

  it('gives every video a unique slug, valid cover path, title, series, and fallback link', () => {
    const slugs = new Set<string>();
    for (const video of VIDEOS) {
      expect(slugs.has(video.slug)).toBe(false);
      slugs.add(video.slug);
      expect(video.title.trim().length).toBeGreaterThan(2);
      expect(['versus', 'originals']).toContain(video.series);
      expect(video.coverImage.startsWith('/covers/')).toBe(true);
      expect(video.instagramReelUrl).toMatch(/^https:\/\/www\.instagram\.com\//);
      expect(video.coverAlt.trim().length).toBeGreaterThan(10);
      expect(video.duration).toMatch(/^\d+:\d{2}$/);
    }
  });

  it('never leaks personal creator names in public metadata or copy', () => {
    const serialized = JSON.stringify(VIDEOS).toLowerCase();
    expect(serialized).not.toContain('humza butt');
    expect(serialized).not.toContain('baseer');
  });

  it('exposes a swappable VideoSourceAdapter returning the featured entry', async () => {
    const items = await localVideoSource.fetchVideos();
    expect(items).toEqual(VIDEOS);
    const featured = localVideoSource.getFeaturedVideo(items);
    expect(featured.isFeatured).toBe(true);
    expect(STUDIO_SOCIALS.siteUrl).toBe('https://moonpost.humza.website');
  });
});

describe('Video filter and embed URL helpers', () => {
  it('returns all videos for All tag and narrows accurately by franchise/series', () => {
    expect(filterVideos(VIDEOS, 'All')).toHaveLength(17);
    expect(filterVideos(VIDEOS, 'Originals')).toHaveLength(5);
    expect(filterVideos(VIDEOS, 'Versus')).toHaveLength(12);
    expect(filterVideos(VIDEOS, 'BlazBlue')).toHaveLength(1);
    expect(filterVideos(VIDEOS, 'Naruto+MHA')).toHaveLength(1);
    expect(filterVideos(VIDEOS, 'Persona')).toHaveLength(3);
  });

  it('computes counts for every filter tag', () => {
    const counts = getSeriesCounts(VIDEOS);
    for (const tag of FILTER_TAGS) {
      expect(counts[tag]).toBe(filterVideos(VIDEOS, tag).length);
    }
  });

  it('builds valid YouTube and Instagram URLs', () => {
    expect(getYouTubeWatchUrl('abc123')).toBe('https://www.youtube.com/shorts/abc123');
    expect(getYouTubeThumbnailUrl('abc123')).toBe('https://i.ytimg.com/vi/abc123/hqdefault.jpg');
    expect(getInstagramEmbedUrl('xyz789')).toBe('https://www.instagram.com/reel/xyz789/embed/');
  });
});
