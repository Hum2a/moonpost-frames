import { Calendar, Film, Play } from 'lucide-react';
import { playStampImpact, playUiTick } from '../lib/sound';
import type { VideoEntry } from '../types/video';
import { InstagramIcon as Instagram, YouTubeIcon as Youtube } from './icons/BrandIcons';
import { Badge, Button, Card } from './ui/Primitives';

interface FeaturedReelSectionProps {
  video: VideoEntry;
  onOpenVideo: (video: VideoEntry) => void;
  soundEnabled: boolean;
}

export function FeaturedReelSection({ video, onOpenVideo, soundEnabled }: FeaturedReelSectionProps) {
  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className="relative overflow-hidden border-b-2 border-[#7C3AED]/40 bg-[#14121D] py-16 sm:py-24"
    >
      <div className="mp-halftone pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#F5B82E]">
              Lead Broadcast · Auto-Synced
            </p>
            <h2
              id="featured-heading"
              className="font-display mt-2 text-3xl uppercase tracking-tight text-[#F7F2E7] sm:text-5xl"
            >
              Featured <span className="text-[#F5B82E]">Reel</span>
            </h2>
          </div>
          <Badge tone={video.youtubeId ? 'ready' : 'caution'}>
            {video.youtubeId ? 'Live on YouTube Shorts' : 'Scheduled Queue · Watch on IG'}
          </Badge>
        </div>

        {/* Film-frame featured showcase */}
        <Card variant="ticket" className="border-2 border-[#F5B82E] bg-[#0B0A10] p-0 mp-hard-shadow">
          <div className="mp-film-rail-h h-5 w-full border-b border-[#F5B82E]/30 bg-[#0B0A10]" aria-hidden="true" />

          <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,320px)_1fr] lg:items-center">
            {/* 9:16 Vertical Poster Facade */}
            <button
              type="button"
              onClick={() => {
                playStampImpact(soundEnabled);
                onOpenVideo(video);
              }}
              aria-label={`Open featured reel: ${video.title}`}
              className="group relative mx-auto aspect-[9/16] w-full max-w-[300px] overflow-hidden border-2 border-[#F5B82E] bg-[#14121D] text-left focus-visible:outline-[#F5B82E]"
            >
              <img
                src={video.coverImage}
                alt={video.coverAlt}
                width={540}
                height={960}
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/35 transition-colors group-hover:bg-black/20">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#F7F2E7] bg-[#F5B82E] text-[#0B0A10] shadow-[0_0_30px_rgba(245,184,46,0.6)] transition-transform group-hover:scale-110">
                  <Play className="ml-1 h-7 w-7 fill-current" />
                </span>
              </div>
              <span className="absolute bottom-3 right-3 bg-[#0B0A10]/90 px-2 py-1 font-mono text-xs font-bold text-[#F5B82E]">
                {video.duration}
              </span>
            </button>

            {/* Details */}
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mp-skew-badge bg-[#F5B82E] px-3 py-1 font-mono text-xs font-bold uppercase text-[#0B0A10]">
                  <span>{video.seriesLabel}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 border border-[#A855F7]/70 bg-[#7C3AED]/20 px-3 py-1 font-mono text-xs font-bold uppercase text-[#E9D5FF]">
                  <Film className="h-3.5 w-3.5" />
                  {video.matchupLabel}
                </span>
              </div>

              <h3 className="font-display text-3xl leading-tight text-[#F7F2E7] sm:text-5xl">
                {video.title}
              </h3>

              <p className="max-w-xl text-base leading-relaxed text-[#F7F2E7]/85 sm:text-lg">
                {video.description}
              </p>

              <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#F5B82E]">
                <Calendar className="h-4 w-4" />
                <span>{video.scheduleLabel}</span>
              </div>

              {video.isFanWork && (
                <p className="border-l-4 border-[#A855F7] bg-[#1A1626] px-4 py-2 text-xs text-[#F7F2E7]/80">
                  Unofficial fan animation. Rights belong to respective franchise owners. Not affiliated or endorsed.
                </p>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  variant="charge"
                  onClick={() => {
                    playStampImpact(soundEnabled);
                    onOpenVideo(video);
                  }}
                  className="min-h-[48px] font-mono text-xs uppercase tracking-wider"
                >
                  <Play className="mr-2 inline h-4 w-4" />
                  Launch Player
                </Button>
                <a
                  href={video.instagramReelUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  onClick={() => playUiTick(soundEnabled)}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded border-2 border-[#F5B82E] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#F5B82E] transition-colors hover:bg-[#F5B82E] hover:text-[#0B0A10]"
                >
                  <Instagram className="h-4 w-4" />
                  Watch on Instagram
                </a>
                {video.youtubeId && (
                  <a
                    href={`https://www.youtube.com/shorts/${video.youtubeId}`}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded border-2 border-[#F7F2E7]/40 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#F7F2E7] hover:border-[#F7F2E7]"
                  >
                    <Youtube className="h-4 w-4" />
                    YouTube Short
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="mp-film-rail-h h-5 w-full border-t border-[#F5B82E]/30 bg-[#0B0A10]" aria-hidden="true" />
        </Card>
      </div>
    </section>
  );
}
