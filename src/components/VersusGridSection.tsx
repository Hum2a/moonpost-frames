import { AnimatePresence, motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { useMemo, useState } from 'react';
import { FILTER_TAGS, filterVideos, getSeriesCounts } from '../lib/videoFilters';
import { playStampImpact, playUiTick } from '../lib/sound';
import type { FilterTag, VideoEntry } from '../types/video';
import { SpotlightTiltCard } from './fx/SpotlightTiltCard';
import { InstagramIcon as Instagram } from './icons/BrandIcons';
import { Chip } from './ui/Primitives';

type StatusFilter = 'all' | 'live' | 'queue';

interface VersusGridSectionProps {
  videos: VideoEntry[];
  onOpenVideo: (video: VideoEntry) => void;
  reducedMotion: boolean;
  soundEnabled: boolean;
}

export function VersusGridSection({
  videos,
  onOpenVideo,
  reducedMotion,
  soundEnabled,
}: VersusGridSectionProps) {
  const [activeTag, setActiveTag] = useState<FilterTag>('All');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  const counts = useMemo(() => getSeriesCounts(videos), [videos]);
  const liveCount = useMemo(
    () => videos.filter((v) => Boolean(v.youtubeId) || Boolean(v.instagramOnly)).length,
    [videos],
  );
  const queueCount = useMemo(
    () => videos.filter((v) => !v.youtubeId && !v.instagramOnly).length,
    [videos],
  );

  const visibleVideos = useMemo(() => {
    const byTag = filterVideos(videos, activeTag);
    if (statusFilter === 'live') {
      return byTag.filter((v) => Boolean(v.youtubeId) || Boolean(v.instagramOnly));
    }
    if (statusFilter === 'queue') {
      return byTag.filter((v) => !v.youtubeId && !v.instagramOnly);
    }
    return byTag;
  }, [videos, activeTag, statusFilter]);

  return (
    <section
      id="versus"
      aria-labelledby="versus-heading"
      className="relative overflow-hidden border-b-2 border-[#F5B82E]/40 bg-[#0B0A10] py-16 sm:py-24"
    >
      <div className="mp-halftone-violet pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#A855F7]">
              Catalogue · {videos.length} Frames Indexed
            </p>
            <h2
              id="versus-heading"
              className="font-display mt-2 text-3xl uppercase tracking-tight text-[#F7F2E7] sm:text-5xl"
            >
              Versus <span className="text-[#F5B82E]">Series</span>
            </h2>
          </div>

          {/* Accessible Filter Chips using @hum2a/playground */}
          <div
            role="group"
            aria-label="Filter videos by series or franchise"
            className="flex flex-wrap gap-2"
          >
            {FILTER_TAGS.map((tag) => (
              <Chip
                key={tag}
                selected={activeTag === tag}
                onClick={() => {
                  playUiTick(soundEnabled);
                  setActiveTag(tag);
                }}
                className="min-h-[44px] font-mono text-xs font-bold uppercase tracking-wider"
              >
                {tag} <span className="ml-1 opacity-70">({counts[tag]})</span>
              </Chip>
            ))}
          </div>
        </div>

        {/* Status announcement for screen readers */}
        <p className="sr-only" aria-live="polite">
          Showing {visibleVideos.length} videos for filter {activeTag}
        </p>

        {/* Live Now / Upcoming Queue toggle */}
        <div
          role="group"
          aria-label="Filter videos by release status"
          className="mb-6 flex flex-wrap items-center gap-2"
        >
          {(
            [
              { id: 'all', label: `All Status (${videos.length})` },
              { id: 'live', label: `Live Now (${liveCount})` },
              { id: 'queue', label: `Upcoming Queue (${queueCount})` },
            ] as { id: StatusFilter; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={statusFilter === item.id}
              onClick={() => {
                playUiTick(soundEnabled);
                setStatusFilter(item.id);
              }}
              className={`inline-flex min-h-[40px] cursor-pointer items-center border px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors ${
                statusFilter === item.id
                  ? 'border-[#A855F7] bg-[#7C3AED] text-[#F7F2E7]'
                  : 'border-[#F7F2E7]/20 bg-[#14121D] text-[#F7F2E7]/75 hover:border-[#F5B82E] hover:text-[#F5B82E]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Responsive 9:16 Film-Frame Grid */}
        <motion.div
          layout={!reducedMotion}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {visibleVideos.map((video, index) => (
              <motion.article
                key={video.slug}
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, scale: 0.94 }}
                transition={{ duration: reducedMotion ? 0 : 0.28, delay: reducedMotion ? 0 : Math.min(index * 0.03, 0.24) }}
              >
                <SpotlightTiltCard
                  reducedMotion={reducedMotion}
                  accentColor={
                    video.series === 'originals'
                      ? 'rgba(245, 184, 46, 0.30)'
                      : 'rgba(168, 85, 247, 0.32)'
                  }
                  className="h-full rounded-sm"
                >
                  <button
                    type="button"
                    onClick={() => {
                      playStampImpact(soundEnabled);
                      onOpenVideo(video);
                    }}
                    aria-label={`Open ${video.seriesLabel}: ${video.title}`}
                    className="group flex h-full w-full flex-col overflow-hidden border-2 border-[#F7F2E7]/20 bg-[#14121D] text-left transition-colors hover:border-[#F5B82E] focus-visible:border-[#F5B82E]"
                  >
                    {/* Cover poster 9:16 */}
                    <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#0B0A10]">
                      <img
                        src={video.coverImage}
                        alt={video.coverAlt}
                        loading="lazy"
                        decoding="async"
                        width={540}
                        height={960}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                      {/* Series badge */}
                      <span
                        className={`mp-skew-badge absolute left-3 top-3 px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${
                          video.series === 'originals'
                            ? 'bg-[#F5B82E] text-[#0B0A10]'
                            : 'bg-[#7C3AED] text-[#F7F2E7]'
                        }`}
                      >
                        <span>
                          {video.series === 'originals' ? 'OR' : 'MV'} {video.seriesNumber}
                        </span>
                      </span>

                      {video.instagramOnly && (
                        <span className="absolute right-3 top-3 inline-flex items-center gap-1 border border-[#F5B82E]/80 bg-[#0B0A10]/90 px-2 py-1 font-mono text-[10px] font-bold uppercase text-[#F5B82E]">
                          <Instagram className="h-3 w-3" /> IG
                        </span>
                      )}

                      {/* Play overlay */}
                      <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-200 group-hover:bg-black/40">
                        <span className="flex h-14 w-14 scale-75 items-center justify-center rounded-full border-2 border-[#F7F2E7] bg-[#F5B82E] text-[#0B0A10] opacity-0 transition-all duration-200 group-hover:scale-100 group-hover:opacity-100">
                          <Play className="ml-0.5 h-6 w-6 fill-current" />
                        </span>
                      </div>

                      <span className="absolute bottom-2.5 right-2.5 bg-[#0B0A10]/90 px-2 py-0.5 font-mono text-[11px] font-bold text-[#F7F2E7]">
                        {video.duration}
                      </span>
                    </div>

                    {/* Card meta */}
                    <div className="flex flex-1 flex-col justify-between gap-2 p-4">
                      <div>
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5B82E]">
                          {video.seriesLabel}
                        </p>
                        <h3 className="font-display mt-1 text-lg leading-snug text-[#F7F2E7] group-hover:text-[#FFD54F]">
                          {video.title}
                        </h3>
                      </div>

                      <div className="flex items-center justify-between border-t border-[#F7F2E7]/10 pt-2.5 font-mono text-[10px] uppercase tracking-wider text-[#F7F2E7]/70">
                        <span>{video.matchupLabel}</span>
                        <span>{video.youtubeId ? 'YouTube Live' : 'Watch on IG'}</span>
                      </div>
                    </div>
                  </button>
                </SpotlightTiltCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
