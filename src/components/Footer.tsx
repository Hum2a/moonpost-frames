import { ArrowUp, Rss } from 'lucide-react';
import { STUDIO_SOCIALS } from '../data/videos';
import { playStampImpact } from '../lib/sound';
import { InstagramIcon as Instagram, YouTubeIcon as Youtube } from './icons/BrandIcons';

const COPYRIGHT_YEAR = new Date().getFullYear();

interface FooterProps {
  soundEnabled: boolean;
}

export function Footer({ soundEnabled }: FooterProps) {
  const scrollToTop = () => {
    playStampImpact(soundEnabled);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B0A10] px-4 py-12 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <p className="font-display text-xl uppercase text-[#F7F2E7]">
            Moonpost <span className="text-[#F5B82E]">Frames</span>
          </p>
          <p className="text-xs text-[#F7F2E7]/80">
            AI-assisted animation, directed by hand. Unofficial fan works belong to their respective owners.
          </p>
          <p className="font-mono text-[11px] text-[#F7F2E7]/60">
            © {COPYRIGHT_YEAR} Moonpost Frames · Showcase only, not a video host.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={STUDIO_SOCIALS.instagramProfileUrl}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Moonpost Frames on Instagram"
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#F7F2E7]/25 px-4 py-2 font-mono text-xs font-bold uppercase text-[#F7F2E7] hover:border-[#F5B82E] hover:text-[#F5B82E]"
          >
            <Instagram className="h-4 w-4" /> Instagram
          </a>
          <a
            href={STUDIO_SOCIALS.youtubeChannelUrl}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Moonpost Frames on YouTube"
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#F7F2E7]/25 px-4 py-2 font-mono text-xs font-bold uppercase text-[#F7F2E7] hover:border-[#F5B82E] hover:text-[#F5B82E]"
          >
            <Youtube className="h-4 w-4" /> YouTube
          </a>
          <a
            href="/feed.json"
            aria-label="Moonpost Frames JSON Feed"
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#F7F2E7]/25 px-4 py-2 font-mono text-xs font-bold uppercase text-[#F7F2E7] hover:border-[#A855F7] hover:text-[#C084FC]"
          >
            <Rss className="h-4 w-4" /> Feed
          </a>

          {/* Back-to-top postmark stamp button */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex min-h-[52px] min-w-[52px] flex-col items-center justify-center rounded-full border-2 border-dashed border-[#F5B82E] bg-[#14121D] p-2 text-[#F5B82E] transition-transform hover:-translate-y-1 hover:bg-[#F5B82E] hover:text-[#0B0A10]"
          >
            <ArrowUp className="h-4 w-4" />
            <span className="font-mono text-[8px] font-bold uppercase">TOP</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
