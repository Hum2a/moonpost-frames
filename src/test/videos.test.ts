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
    expect(featured.slug).toBe('mudkip-vs-kid-buu-extended-cut');
    expect(featured.youtubeId).toBe('i9WiEdUkkRg');
    expect(STUDIO_SOCIALS.siteUrl).toBe('https://moonpost.humza.website');
  });

  it('wires only verified live YouTube Shorts IDs from @Squarebracketslol', () => {
    const bySlug = Object.fromEntries(VIDEOS.map((video) => [video.slug, video]));

    expect(bySlug['mudkip-vs-kid-buu-extended-cut']?.youtubeId).toBe('i9WiEdUkkRg');
    expect(bySlug['mudkip-vs-kid-buu-extended-cut']?.scheduleLabel).toBe(
      'Tue 22 Dec 2026 · 20:05 London',
    );
    expect(bySlug['mudkip-vs-darkrai']?.youtubeId).toBe('nQsx5mm0njc');
    expect(bySlug['mudkip-vs-darkrai']?.scheduleLabel).toBe('Live · Tue 22 Dec 2026');

    const liveIds = VIDEOS.filter((video) => video.youtubeId !== null).map((video) => ({
      slug: video.slug,
      youtubeId: video.youtubeId,
    }));
    expect(liveIds).toEqual([
      { slug: 'mudkip-vs-darkrai', youtubeId: 'nQsx5mm0njc' },
      { slug: 'mudkip-vs-kid-buu-extended-cut', youtubeId: 'i9WiEdUkkRg' },
    ]);
  });

  it('aligns remaining Buffer queue labels and keeps unpublished Shorts unembedded', () => {
    const bySlug = Object.fromEntries(VIDEOS.map((video) => [video.slug, video]));
    const expectedQueue: Record<string, string> = {
      'endeavour-vs-utakata': 'Wed 23 Dec 2026 · 19:00 London',
      'anime-chase-across-every-biome': 'Fri 25 Dec 2026 · 19:00 London',
      'mountain-duel': 'Sat 26 Dec 2026 · 19:00 London',
      'infinity-kick': 'Sun 27 Dec 2026 · 19:00 London',
      'rooftop-spar': 'Mon 28 Dec 2026 · 19:00 London',
      'ren-amamiya-vs-makoto-yuki': 'Tue 29 Dec 2026 · 19:00 London',
      'persona-5-x-vs-beheeyem': 'Wed 30 Dec 2026 · 19:00 London',
      'ann-takamaki-vs-jubei': 'Thu 31 Dec 2026 · 19:00 London',
    };

    for (const [slug, label] of Object.entries(expectedQueue)) {
      expect(bySlug[slug]?.scheduleLabel).toBe(label);
      expect(bySlug[slug]?.youtubeId).toBeNull();
    }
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
    expect(getYouTubeWatchUrl('nQsx5mm0njc')).toBe('https://www.youtube.com/shorts/nQsx5mm0njc');
    expect(getYouTubeWatchUrl('i9WiEdUkkRg')).toBe('https://www.youtube.com/shorts/i9WiEdUkkRg');
  });
});
