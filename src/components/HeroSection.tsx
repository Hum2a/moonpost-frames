import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ArrowDown, ExternalLink } from 'lucide-react';
import { useRef } from 'react';
import { STUDIO_SOCIALS } from '../data/videos';
import { playStampImpact, playUiTick } from '../lib/sound';
import type { VideoEntry } from '../types/video';
import { MagnetButton } from './fx/MagnetButton';
import { MoonCanvas } from './fx/MoonCanvas';
import { DropCountdown } from './DropCountdown';
import { InstagramIcon as Instagram, YouTubeIcon as Youtube } from './icons/BrandIcons';

interface HeroSectionProps {
  videos: VideoEntry[];
  reducedMotion: boolean;
  soundEnabled: boolean;
}

export function HeroSection({ videos, reducedMotion, soundEnabled }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion) return;
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.from('.mp-hero-word', {
        yPercent: 110,
        rotate: -4,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
      })
        .from(
          '.mp-hero-slash',
          {
            scaleX: 0,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
          },
          '-=0.45',
        )
        .from(
          '.mp-hero-fighter-l',
          { x: -90, opacity: 0, duration: 0.68 },
          '-=0.5',
        )
        .from(
          '.mp-hero-fighter-r',
          { x: 90, opacity: 0, duration: 0.68 },
          '-=0.65',
        )
        .from('.mp-hero-cta', { y: 24, opacity: 0, duration: 0.5, stagger: 0.08 }, '-=0.35');

      gsap.to('.mp-hero-parallax', {
        yPercent: 16,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    },
    { scope: heroRef, dependencies: [reducedMotion] },
  );

  const marqueeItems = videos.slice(0, 10).map((v) => `${v.seriesNumber} · ${v.title.toUpperCase()}`);

  return (
    <section
      id="top"
      ref={heroRef}
      aria-label="Moonpost Frames hero"
      className="relative flex min-h-[calc(100vh-68px)] flex-col justify-between overflow-hidden border-b-4 border-[#F5B82E] bg-[#0B0A10]"
    >
      {/* Aurora background blobs (React Bits inspired) */}
      <div
        aria-hidden="true"
        className="mp-aurora-blob pointer-events-none absolute -left-24 top-8 h-[420px] w-[420px] rounded-full bg-[#F5B82E]/25 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="mp-aurora-blob-alt pointer-events-none absolute -right-20 top-20 h-[460px] w-[460px] rounded-full bg-[#7C3AED]/32 blur-[120px]"
      />

      {/* Halftone split field */}
      <div className="mp-halftone-gold pointer-events-none absolute inset-y-0 left-0 w-1/2 opacity-50" aria-hidden="true" />
      <div className="mp-halftone-violet pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-55" aria-hidden="true" />

      {/* Particle stars canvas */}
      <MoonCanvas reducedMotion={reducedMotion} />

      {/* Diagonal Persona-style center slashes */}
      <div
        aria-hidden="true"
        className="mp-hero-slash pointer-events-none absolute left-1/2 top-0 h-full w-24 -translate-x-1/2 -skew-x-[18deg] bg-[#F5B82E]/8 border-x border-[#F5B82E]/30"
      />
      <div
        aria-hidden="true"
        className="mp-hero-slash pointer-events-none absolute left-1/2 top-0 h-full w-1 -translate-x-1/2 -skew-x-[18deg] bg-[#F7F2E7]/22"
      />

      {/* Split unnamed energy silhouettes (Gold left vs Violet right) */}
      <div
        aria-hidden="true"
        className="mp-hero-parallax mp-hero-fighter-l pointer-events-none absolute bottom-12 left-0 hidden w-[260px] opacity-80 lg:block xl:w-[320px]"
      >
        <svg viewBox="0 0 320 520" fill="none" className="h-auto w-full drop-shadow-[0_0_32px_rgba(245,184,46,0.35)]">
          <polygon points="0,520 75,270 28,185 110,130 165,175 130,270 215,520" fill="#F5B82E" opacity="0.24" />
          <polygon points="0,460 155,250 185,270 40,520" fill="#F5B82E" opacity="0.48" />
          <path d="M0 165 L270 82 L248 106 L0 186 Z" fill="#F5B82E" opacity="0.88" />
          <path d="M0 202 L205 140 L188 158 L0 218 Z" fill="#F7F2E7" opacity="0.72" />
        </svg>
      </div>
      <div
        aria-hidden="true"
        className="mp-hero-parallax mp-hero-fighter-r pointer-events-none absolute bottom-12 right-0 hidden w-[260px] opacity-80 lg:block xl:w-[320px]"
      >
        <svg viewBox="0 0 320 520" fill="none" className="h-auto w-full drop-shadow-[0_0_32px_rgba(124,58,237,0.45)]">
          <polygon points="320,520 245,270 292,185 210,130 155,175 190,270 105,520" fill="#7C3AED" opacity="0.28" />
          <polygon points="320,460 165,250 135,270 280,520" fill="#A855F7" opacity="0.46" />
          <path d="M320 165 L50 82 L72 106 L320 186 Z" fill="#A855F7" opacity="0.9" />
          <path d="M320 202 L115 140 L132 158 L320 218 Z" fill="#F7F2E7" opacity="0.72" />
        </svg>
      </div>

      {/* Main Hero Stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 py-12 text-center sm:px-6">
        {/* Animated Moon + Postmark Stamp Ring */}
        <div className="relative mb-6 flex h-36 w-36 items-center justify-center sm:h-44 sm:w-44">
          <svg
            viewBox="0 0 200 200"
            className="mp-spin-slow absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <path
                id="moonStampPath"
                d="M 100, 100 m -76, 0 a 76,76 0 1,1 152,0 a 76,76 0 1,1 -152,0"
              />
            </defs>
            <circle cx="100" cy="100" r="92" fill="none" stroke="#F5B82E" strokeWidth="2.5" strokeDasharray="9 6" />
            <circle cx="100" cy="100" r="64" fill="none" stroke="#7C3AED" strokeWidth="2" />
            <text fill="#F5B82E" fontSize="11.5" fontFamily="monospace" fontWeight="700" letterSpacing="3.4">
              <textPath href="#moonStampPath" startOffset="0%">
                MOONPOST FRAMES · DAILY 19:00 LONDON ·
              </textPath>
            </text>
          </svg>
          <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#F7F2E7]/80 bg-[#0B0A10] shadow-[0_0_40px_rgba(245,184,46,0.35)] sm:h-24 sm:w-24">
            <svg viewBox="0 0 64 64" className="h-12 w-12 sm:h-14 sm:w-14" aria-hidden="true">
              <path
                d="M39 14C28 16 20 24.5 20 35C20 46 29 54 40 54C37.5 55.2 34.8 55.8 32 55.8C19.8 55.8 10 46 10 33.8C10 21.6 19.8 11.8 32 11.8C34.4 11.8 36.8 12.6 39 14Z"
                fill="#F5B82E"
              />
              <path d="M38 18 L54 14 L43 31 L56 35 L38 46" stroke="#A855F7" strokeWidth="4" fill="none" strokeLinecap="square" />
            </svg>
          </div>
        </div>

        {/* Eyebrow stamp */}
        <div className="mp-skew-badge mb-4 inline-flex items-center gap-2 border-2 border-[#F5B82E] bg-[#14121D] px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#F5B82E]">
          <span>Short-Form Animation Studio</span>
        </div>

        {/* Kinetic Split Headline */}
        <h1 className="font-display overflow-hidden text-[clamp(2.85rem,9vw,7.25rem)] leading-[0.88] tracking-[-0.03em] text-[#F7F2E7]">
          <span className="mp-hero-word block drop-shadow-[6px_6px_0_#7C3AED]">
            MOONPOST
          </span>
          <span className="mp-hero-word block text-[#F5B82E] drop-shadow-[6px_6px_0_#000000]">
            FRAMES
          </span>
        </h1>

        <p className="mt-5 max-w-2xl text-base font-medium text-[#F7F2E7]/90 sm:text-xl">
          Original <span className="font-bold text-[#F5B82E]">gold</span> vs{' '}
          <span className="font-bold text-[#C084FC]">violet</span> duels, high-impact fan fights,
          and frame-by-frame process cuts. No names. Just impact frames.
        </p>

        <DropCountdown videos={videos} reducedMotion={reducedMotion} />

        {/* Magnetic CTA buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <MagnetButton disabled={reducedMotion}>
            <a
              href={STUDIO_SOCIALS.youtubeChannelUrl}
              target="_blank"
              rel="noreferrer noopener"
              onClick={() => playStampImpact(soundEnabled)}
              className="mp-slash-btn mp-hard-shadow inline-flex min-h-[52px] items-center gap-2.5 bg-[#F5B82E] px-7 py-3 font-display text-sm uppercase tracking-wider text-[#0B0A10] transition-transform hover:scale-[1.03]"
            >
              <Youtube className="h-5 w-5" />
              Watch YouTube Shorts
              <ExternalLink className="h-4 w-4 opacity-70" />
            </a>
          </MagnetButton>

          <MagnetButton disabled={reducedMotion}>
            <a
              href={STUDIO_SOCIALS.instagramProfileUrl}
              target="_blank"
              rel="noreferrer noopener"
              onClick={() => playUiTick(soundEnabled)}
              className="mp-slash-btn mp-hard-shadow-gold inline-flex min-h-[52px] items-center gap-2.5 border-2 border-[#A855F7] bg-[#14121D] px-7 py-3 font-display text-sm uppercase tracking-wider text-[#F7F2E7] transition-colors hover:bg-[#7C3AED]"
            >
              <Instagram className="h-5 w-5 text-[#F5B82E]" />
              {STUDIO_SOCIALS.handle}
              <ExternalLink className="h-4 w-4 opacity-70" />
            </a>
          </MagnetButton>
        </div>

        {/* Scroll cue */}
        <a
          href="#featured"
          onClick={() => playUiTick(soundEnabled)}
          className="mp-hero-cta mt-10 inline-flex min-h-[44px] items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#F7F2E7]/80 transition-colors hover:text-[#F5B82E]"
        >
          <span>Scroll into the reel</span>
          <ArrowDown className={`h-4 w-4 ${reducedMotion ? '' : 'animate-bounce'}`} />
        </a>
      </div>

      {/* Kinetic Marquee Ticker */}
      <div
        className="mp-marquee relative z-10 overflow-hidden border-t-2 border-[#F5B82E] bg-[#14121D] py-3"
        aria-label="Latest animation matchups ticker"
      >
        <div className="mp-marquee-track flex items-center gap-8 font-mono text-xs font-bold tracking-[0.2em] text-[#F5B82E]">
          {[...marqueeItems, ...marqueeItems].map((label, idx) => (
            <span key={`${label}-${idx}`} className="inline-flex shrink-0 items-center gap-8">
              <span>{label}</span>
              <span className="h-2 w-2 rotate-45 bg-[#7C3AED]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
