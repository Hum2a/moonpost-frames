import { Volume2, VolumeX, Sparkles, PauseCircle } from 'lucide-react';
import { playUiTick } from '../lib/sound';

interface NavbarProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  reducedMotion: boolean;
  userCalmMode: boolean;
  onToggleCalmMode: () => void;
}

const NAV_LINKS = [
  { href: '#featured', label: 'Featured' },
  { href: '#versus', label: 'Versus' },
  { href: '#originals', label: 'Originals' },
  { href: '#process', label: 'Process' },
  { href: '#about', label: 'About' },
];

export function Navbar({
  soundEnabled,
  onToggleSound,
  reducedMotion,
  userCalmMode,
  onToggleCalmMode,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-[#F5B82E]/35 bg-[#0B0A10]/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a
          href="#top"
          className="group flex min-h-[44px] items-center gap-2.5 focus-visible:outline-[#F5B82E]"
          aria-label="Moonpost Frames home"
          onClick={() => playUiTick(soundEnabled)}
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full border-2 border-dashed border-[#F5B82E] bg-[#14121D] transition-transform duration-300 group-hover:rotate-12">
            <span className="h-4 w-4 rounded-full bg-[#F5B82E] shadow-[-3px_0_0_#7C3AED]" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-sm tracking-tight text-[#F7F2E7] sm:text-base">
              MOONPOST
            </span>
            <span className="font-mono text-[10px] font-bold tracking-[0.28em] text-[#F5B82E]">
              FRAMES
            </span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => playUiTick(soundEnabled)}
              className="mp-slash-btn inline-flex min-h-[44px] items-center px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#F7F2E7]/85 transition-colors hover:bg-[#F5B82E] hover:text-[#0B0A10]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              playUiTick(!soundEnabled);
              onToggleSound();
            }}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Mute synthesized UI sounds' : 'Enable synthesized UI sounds'}
            title={soundEnabled ? 'Sound on (synthesized UI FX)' : 'Sound off (muted by default)'}
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded border px-3 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors ${
              soundEnabled
                ? 'border-[#F5B82E] bg-[#F5B82E] text-[#0B0A10]'
                : 'border-[#F7F2E7]/25 bg-[#14121D] text-[#F7F2E7]/85 hover:border-[#F5B82E]'
            }`}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            <span className="hidden sm:inline">{soundEnabled ? 'SFX ON' : 'SFX OFF'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playUiTick(soundEnabled);
              onToggleCalmMode();
            }}
            aria-pressed={userCalmMode}
            aria-label={reducedMotion ? 'Calm motion mode enabled' : 'Enable calm reduced-motion mode'}
            title={reducedMotion ? 'Calm mode active' : 'Switch to calm mode'}
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded border px-3 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors ${
              reducedMotion
                ? 'border-[#A855F7] bg-[#7C3AED] text-[#F7F2E7]'
                : 'border-[#F7F2E7]/25 bg-[#14121D] text-[#F7F2E7]/85 hover:border-[#A855F7]'
            }`}
          >
            {reducedMotion ? <PauseCircle className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
            <span className="hidden sm:inline">{reducedMotion ? 'CALM' : 'HYPE'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
