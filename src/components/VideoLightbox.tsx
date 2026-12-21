import { Calendar, Check, ChevronLeft, ChevronRight, ExternalLink, Link2, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import { STUDIO_SOCIALS } from '../data/videos';
import { getInstagramEmbedUrl, getYouTubeWatchUrl } from '../lib/videoFilters';
import type { VideoEntry } from '../types/video';
import { InstagramIcon as Instagram, YouTubeIcon as Youtube } from './icons/BrandIcons';
import { Badge, Dialog, Notice } from './ui/Primitives';

interface VideoLightboxProps {
  video: VideoEntry | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  currentIndex?: number;
  totalCount?: number;
}

/**
 * Lightbox player with:
 * 1) lite-youtube-embed facade (thumbnail + play button; iframe mounted ONLY on click)
 * 2) Official Instagram reel embed when `instagramReelId` is provided, with safe fallback card
 * 3) Shareable deep-link copy button + ArrowLeft/ArrowRight reel navigation.
 */
export function VideoLightbox({
  video,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}: VideoLightboxProps) {
  const [ytActive, setYtActive] = useState(false);
  const [igEmbedLoaded, setIgEmbedLoaded] = useState(false);
  const [showIgEmbed, setShowIgEmbed] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!video) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && onPrev) {
        e.preventDefault();
        onPrev();
      } else if (e.key === 'ArrowRight' && onNext) {
        e.preventDefault();
        onNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [video, onPrev, onNext]);

  if (!video) return null;

  const shareUrl = `${STUDIO_SOCIALS.siteUrl}/?v=${encodeURIComponent(video.slug)}`;

  const handleCopyLink = () => {
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(shareUrl);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Dialog open={Boolean(video)} onClose={onClose} title={video.title}>
      <div className="max-w-3xl space-y-5 text-[#F7F2E7]">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={video.series === 'originals' ? 'ready' : 'caution'}>
            {video.seriesLabel}
          </Badge>
          <span className="font-mono text-xs text-[#F7F2E7]/70">{video.matchupLabel}</span>
          <span className="ml-auto inline-flex items-center gap-1 font-mono text-xs text-[#F5B82E]">
            <Calendar className="h-3.5 w-3.5" />
            {video.scheduleLabel}
          </span>
        </div>

        {/* Media facade / embed area */}
        <div className="grid gap-5 md:grid-cols-[minmax(0,260px)_1fr] md:items-start">
          <div className="relative mx-auto aspect-[9/16] w-full max-w-[260px] overflow-hidden border-2 border-[#F5B82E] bg-[#0B0A10]">
            {video.youtubeId && ytActive ? (
              <iframe
                title={video.title}
                src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            ) : video.instagramReelId && showIgEmbed ? (
              <div className="relative h-full w-full">
                {!igEmbedLoaded && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#14121D] p-4 text-center">
                    <span className="font-mono text-xs text-[#F5B82E]">Loading Instagram reel…</span>
                    <a
                      href={video.instagramReelUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-3 text-xs underline"
                    >
                      Open directly instead
                    </a>
                  </div>
                )}
                <iframe
                  title={`${video.title} Instagram reel`}
                  src={getInstagramEmbedUrl(video.instagramReelId)}
                  loading="lazy"
                  onLoad={() => setIgEmbedLoaded(true)}
                  className="h-full w-full border-0"
                />
              </div>
            ) : (
              <div className="relative h-full w-full">
                <img
                  src={video.coverImage}
                  alt={video.coverAlt}
                  width={540}
                  height={960}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/55 p-4 text-center">
                  {video.youtubeId ? (
                    <button
                      type="button"
                      onClick={() => setYtActive(true)}
                      className="flex min-h-[48px] items-center gap-2 rounded-full border-2 border-[#F7F2E7] bg-[#F5B82E] px-5 py-2 font-mono text-xs font-bold uppercase text-[#0B0A10]"
                    >
                      <Play className="h-4 w-4 fill-current" />
                      Play Short
                    </button>
                  ) : video.instagramReelId ? (
                    <button
                      type="button"
                      onClick={() => setShowIgEmbed(true)}
                      className="flex min-h-[48px] items-center gap-2 rounded-full border-2 border-[#F5B82E] bg-[#14121D] px-5 py-2 font-mono text-xs font-bold uppercase text-[#F7F2E7]"
                    >
                      <Instagram className="h-4 w-4 text-[#F5B82E]" />
                      Load IG Embed
                    </button>
                  ) : (
                    <div className="space-y-3">
                      <span className="inline-block border border-[#F5B82E] bg-[#0B0A10]/90 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#F5B82E]">
                        {video.instagramOnly ? 'Instagram Reel' : 'YouTube Queue'}
                      </span>
                      <a
                        href={video.instagramReelUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex min-h-[44px] items-center gap-2 bg-[#F5B82E] px-4 py-2 font-mono text-xs font-bold uppercase text-[#0B0A10]"
                      >
                        <Instagram className="h-4 w-4" />
                        Watch on Instagram
                      </a>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-[#F7F2E7]/90 sm:text-base">
              {video.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {video.hashtags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-[#7C3AED]/50 bg-[#1A1626] px-2.5 py-1 font-mono text-[11px] text-[#E9D5FF]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {!video.youtubeId && !video.instagramOnly && (
              <Notice tone="note">
                YouTube Shorts ID is pending scheduled release ({video.scheduleLabel}). Watch or follow live reels on Instagram right now.
              </Notice>
            )}

            {video.isFanWork && (
              <Notice tone="caution">
                Unofficial fan animation. Characters and IP belong to their respective owners. Not affiliated with or endorsed by any franchise holder.
              </Notice>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={video.instagramReelUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#F5B82E] px-4 py-2 font-mono text-xs font-bold uppercase text-[#0B0A10]"
              >
                <Instagram className="h-4 w-4" />
                Watch on Instagram
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <a
                href={
                  video.youtubeId
                    ? getYouTubeWatchUrl(video.youtubeId)
                    : STUDIO_SOCIALS.youtubeChannelUrl
                }
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#F7F2E7]/40 px-4 py-2 font-mono text-xs font-bold uppercase text-[#F7F2E7] hover:border-[#F5B82E] hover:text-[#F5B82E]"
              >
                <Youtube className="h-4 w-4" />
                {video.youtubeId ? 'Open YouTube Short' : 'YouTube Channel'}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-[#7C3AED]/70 bg-[#14121D] px-4 py-2 font-mono text-xs font-bold uppercase text-[#E9D5FF] hover:border-[#F5B82E] hover:text-[#F5B82E]"
              >
                {copied ? <Check className="h-4 w-4 text-[#F5B82E]" /> : <Link2 className="h-4 w-4" />}
                {copied ? 'Link Copied' : 'Copy Link'}
              </button>
            </div>
          </div>
        </div>

        {/* Prev / Next reel navigation */}
        {(onPrev || onNext) && (
          <div className="flex items-center justify-between border-t border-[#F7F2E7]/15 pt-4">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous video"
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border border-[#F7F2E7]/25 bg-[#14121D] px-4 py-2 font-mono text-xs font-bold uppercase text-[#F7F2E7] hover:border-[#F5B82E] hover:text-[#F5B82E]"
            >
              <ChevronLeft className="h-4 w-4" />
              Prev
            </button>
            {typeof currentIndex === 'number' && typeof totalCount === 'number' && (
              <span className="font-mono text-xs text-[#F7F2E7]/65">
                {currentIndex + 1} / {totalCount}
              </span>
            )}
            <button
              type="button"
              onClick={onNext}
              aria-label="Next video"
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border border-[#F7F2E7]/25 bg-[#14121D] px-4 py-2 font-mono text-xs font-bold uppercase text-[#F7F2E7] hover:border-[#F5B82E] hover:text-[#F5B82E]"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </Dialog>
  );
}
