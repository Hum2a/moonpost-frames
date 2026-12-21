import { Eye } from 'lucide-react';
import { Card, Dialogue, Meter } from './ui/Primitives';

const PALETTE_SWATCHES = [
  { name: 'Gold', hex: '#F5B82E', role: 'Impact / First Strike' },
  { name: 'Violet', hex: '#7C3AED', role: 'Counter / Afterimage' },
  { name: 'Charcoal', hex: '#14121D', role: 'Ink Ground' },
  { name: 'Cream', hex: '#F7F2E7', role: 'Flash Frame' },
];

export function OriginalsSection() {
  return (
    <section
      id="originals"
      aria-labelledby="originals-heading"
      className="relative overflow-hidden border-b-2 border-[#7C3AED]/40 bg-[#14121D] py-16 sm:py-24"
    >
      <div className="mp-halftone-gold pointer-events-none absolute inset-y-0 left-0 w-1/2 opacity-20" aria-hidden="true" />
      <div className="mp-halftone-violet pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-25" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#F5B82E]">
              Original Series · Unnamed Combatants
            </p>
            <h2
              id="originals-heading"
              className="font-display mt-2 text-3xl uppercase tracking-tight text-[#F7F2E7] sm:text-5xl"
            >
              First to <span className="text-[#F5B82E]">Blink</span>{' '}
              <span className="text-[#C084FC]">Loses</span>
            </h2>
          </div>

          <span className="inline-flex items-center gap-2 border-2 border-[#F5B82E] bg-[#0B0A10] px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest text-[#F5B82E]">
            <Eye className="h-4 w-4" /> Gold vs Violet
          </span>
        </div>

        {/* Two unnamed character teaser cards */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card variant="panel" className="border-2 border-[#F5B82E] bg-[#0B0A10] p-6 mp-hard-shadow-gold">
            <div className="grid gap-6 sm:grid-cols-[160px_1fr] sm:items-center">
              <div className="relative mx-auto flex h-56 w-40 items-center justify-center overflow-hidden border border-[#F5B82E]/50 bg-[#14121D]">
                <svg viewBox="0 0 180 240" className="h-full w-full" aria-label="Abstract turnaround silhouette of the gold fighter">
                  <rect width="180" height="240" fill="#14121D" />
                  <line x1="0" y1="60" x2="180" y2="60" stroke="#F5B82E" strokeOpacity="0.2" />
                  <line x1="0" y1="120" x2="180" y2="120" stroke="#F5B82E" strokeOpacity="0.2" />
                  <line x1="0" y1="180" x2="180" y2="180" stroke="#F5B82E" strokeOpacity="0.2" />
                  <polygon points="48,230 72,135 55,86 90,52 125,86 108,135 132,230" fill="#F5B82E" />
                  <polygon points="72,135 154,108 140,126 108,135" fill="#F7F2E7" />
                  <circle cx="90" cy="76" r="6" fill="#0B0A10" />
                </svg>
                <span className="absolute bottom-2 left-2 bg-[#F5B82E] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#0B0A10]">
                  UNIT 01
                </span>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-2xl uppercase text-[#F5B82E]">
                  The Gold Fighter
                </h3>
                <Dialogue speaker="Archive Note">
                  Relentless forward tempo. Opens with diagonal rising strikes and zero hesitation on impact frames.
                </Dialogue>
                <div className="space-y-2.5">
                  <Meter label="Strike Speed" value={92} max={100} variant="charge" />
                  <Meter label="Impact Weight" value={84} max={100} variant="caution" />
                </div>
              </div>
            </div>
          </Card>

          <Card variant="panel" className="border-2 border-[#7C3AED] bg-[#0B0A10] p-6 mp-hard-shadow">
            <div className="grid gap-6 sm:grid-cols-[160px_1fr] sm:items-center">
              <div className="relative mx-auto flex h-56 w-40 items-center justify-center overflow-hidden border border-[#7C3AED]/60 bg-[#14121D]">
                <svg viewBox="0 0 180 240" className="h-full w-full" aria-label="Abstract turnaround silhouette of the violet fighter">
                  <rect width="180" height="240" fill="#14121D" />
                  <line x1="0" y1="60" x2="180" y2="60" stroke="#A855F7" strokeOpacity="0.25" />
                  <line x1="0" y1="120" x2="180" y2="120" stroke="#A855F7" strokeOpacity="0.25" />
                  <line x1="0" y1="180" x2="180" y2="180" stroke="#A855F7" strokeOpacity="0.25" />
                  <polygon points="48,230 72,135 55,86 90,52 125,86 108,135 132,230" fill="#7C3AED" />
                  <polygon points="108,135 26,108 40,126 72,135" fill="#F7F2E7" />
                  <circle cx="90" cy="76" r="6" fill="#0B0A10" />
                </svg>
                <span className="absolute bottom-2 left-2 bg-[#7C3AED] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#F7F2E7]">
                  UNIT 02
                </span>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-2xl uppercase text-[#C084FC]">
                  The Violet Fighter
                </h3>
                <Dialogue speaker="Archive Note">
                  Reads the gap before the blink. Punishes over-extension with sharp afterimage counters and gravity snaps.
                </Dialogue>
                <div className="space-y-2.5">
                  <Meter label="Counter Timing" value={96} max={100} variant="health" />
                  <Meter label="Aerial Control" value={88} max={100} variant="charge" />
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Palette Swatches */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {PALETTE_SWATCHES.map((swatch) => (
            <div
              key={swatch.name}
              className="flex items-center gap-3 border border-[#F7F2E7]/15 bg-[#0B0A10] p-3"
            >
              <span
                className="h-10 w-10 shrink-0 border border-[#F7F2E7]/30"
                style={{ backgroundColor: swatch.hex }}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="font-display text-sm uppercase text-[#F7F2E7]">{swatch.name}</p>
                <p className="font-mono text-[11px] text-[#F5B82E]">{swatch.hex}</p>
                <p className="truncate font-mono text-[10px] text-[#F7F2E7]/60">{swatch.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
