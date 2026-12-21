import { ExternalLink } from 'lucide-react';
import { STUDIO_SOCIALS } from '../data/videos';
import { InstagramIcon as Instagram, YouTubeIcon as Youtube } from './icons/BrandIcons';
import { Card, Notice, Stat } from './ui/Primitives';

interface AboutSectionProps {
  totalVideos: number;
  originalsCount: number;
  versusCount: number;
}

export function AboutSection({ totalVideos, originalsCount, versusCount }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-b-2 border-[#7C3AED]/40 bg-[#14121D] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div className="space-y-6">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#F5B82E]">
                About the Studio
              </p>
              <h2
                id="about-heading"
                className="font-display mt-2 text-3xl uppercase tracking-tight text-[#F7F2E7] sm:text-5xl"
              >
                Moonpost <span className="text-[#C084FC]">Frames</span>
              </h2>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-[#F7F2E7]/85 sm:text-lg">
              Moonpost Frames is a faceless, no-name short-form animation studio built around sharp silhouettes, high-contrast pacing, and daily 9:16 drops. We showcase original gold-vs-violet duels, unofficial fan fight concepts, and how each sequence comes together.
            </p>

            <div className="grid grid-cols-3 gap-3">
              <Stat label="Indexed Cuts" value={String(totalVideos)} tone="charge" />
              <Stat label="Versus" value={String(versusCount)} tone="caution" />
              <Stat label="Originals" value={String(originalsCount)} tone="health" />
            </div>

            <div className="space-y-3">
              <Notice tone="note">
                <strong>AI Disclosure:</strong> AI-assisted animation, directed by hand. Prompts, shot selection, editing rhythm, impact timing, and finishing are directed manually.
              </Notice>
              <Notice tone="caution">
                <strong>Fan Works Notice:</strong> Crossover and franchise matchups are unofficial fan animations. All characters, names, and trademarks belong to their respective owners. Not affiliated with or endorsed by any rights holder.
              </Notice>
            </div>
          </div>

          {/* Profile Link Cards (never fake follower/play counts) */}
          <div className="space-y-5">
            <Card variant="ticket" className="border-2 border-[#F5B82E] bg-[#0B0A10] p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5B82E]">
                    Instagram Reels
                  </p>
                  <h3 className="font-display mt-1 text-2xl text-[#F7F2E7]">
                    {STUDIO_SOCIALS.handle}
                  </h3>
                  <p className="mt-2 text-sm text-[#F7F2E7]/75">
                    Home to live reels, archive cuts, and quick-hit animation drops.
                  </p>
                </div>
                <Instagram className="h-8 w-8 shrink-0 text-[#F5B82E]" aria-hidden="true" />
              </div>
              <a
                href={STUDIO_SOCIALS.instagramProfileUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#F5B82E] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#0B0A10] hover:bg-[#FFD54F]"
              >
                Open Instagram Profile
                <ExternalLink className="h-4 w-4" />
              </a>
            </Card>

            <Card variant="ticket" className="border-2 border-[#7C3AED] bg-[#0B0A10] p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#C084FC]">
                    YouTube Shorts Queue
                  </p>
                  <h3 className="font-display mt-1 text-2xl text-[#F7F2E7]">
                    Daily 19:00 London
                  </h3>
                  <p className="mt-2 text-sm text-[#F7F2E7]/75">
                    Publishing daily from Tuesday 22 December 2026. This showcase links directly to every Short as it goes live.
                  </p>
                </div>
                <Youtube className="h-8 w-8 shrink-0 text-[#C084FC]" aria-hidden="true" />
              </div>
              <a
                href={STUDIO_SOCIALS.youtubeChannelUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 border-2 border-[#A855F7] bg-[#7C3AED]/20 px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#F7F2E7] hover:bg-[#7C3AED]"
              >
                Visit YouTube Channel
                <ExternalLink className="h-4 w-4" />
              </a>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
