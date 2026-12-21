import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Clapperboard, Film, Send, Sparkles } from 'lucide-react';
import { useRef } from 'react';
import { PersonaSpecimenEmbed } from './fx/PersonaSpecimenEmbed';

interface ProcessSectionProps {
  reducedMotion: boolean;
}

const STEPS = [
  {
    num: '01',
    title: 'Prompt',
    subtitle: 'Beat Sheet & Framing',
    copy: 'Camera angles, silhouettes, hit-stop rhythm, and gold-vs-violet lighting contrast are planned shot by shot.',
    icon: Sparkles,
    accent: '#F5B82E',
  },
  {
    num: '02',
    title: 'Frames',
    subtitle: 'AI-Assisted Generation',
    copy: 'Key poses and motion arcs are generated with tight visual direction, then culled down to the cleanest silhouettes.',
    icon: Film,
    accent: '#A855F7',
  },
  {
    num: '03',
    title: 'Edit',
    subtitle: 'Impact Frames & Cuts',
    copy: 'Hand-timed frame trims, ink-flash impact frames, speed-line pacing, and punchy audio sync turn raw shots into fights.',
    icon: Clapperboard,
    accent: '#F5B82E',
  },
  {
    num: '04',
    title: 'Post',
    subtitle: 'Daily 19:00 Drop',
    copy: 'Exported in crisp 9:16, stamped with the Moonpost mark, scheduled for YouTube Shorts and shared on Instagram.',
    icon: Send,
    accent: '#A855F7',
  },
];

export function ProcessSection({ reducedMotion }: ProcessSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.from('.mp-process-step', {
        y: 36,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-labelledby="process-heading"
      className="relative overflow-hidden border-b-2 border-[#F5B82E]/35 bg-[#0B0A10] py-16 sm:py-24"
    >
      <div className="mp-halftone pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#A855F7]">
            Production Sheet · No Names
          </p>
          <h2
            id="process-heading"
            className="font-display mt-2 text-3xl uppercase tracking-tight text-[#F7F2E7] sm:text-5xl"
          >
            How a <span className="text-[#F5B82E]">Scene</span> Is Made
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="mp-process-step relative flex flex-col justify-between border-2 border-[#F7F2E7]/20 bg-[#14121D] p-6"
                style={{ borderTopColor: step.accent, borderTopWidth: '4px' }}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="font-display text-3xl"
                      style={{ color: step.accent }}
                    >
                      {step.num}
                    </span>
                    <Icon className="h-6 w-6 text-[#F7F2E7]/80" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mt-4 text-2xl uppercase text-[#F7F2E7]">
                    {step.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#F5B82E]">
                    {step.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#F7F2E7]/80">
                    {step.copy}
                  </p>
                </div>

                {/* Character-sheet register ticks */}
                <div className="mt-6 flex items-center justify-between border-t border-[#F7F2E7]/10 pt-3 font-mono text-[10px] uppercase tracking-widest text-[#F7F2E7]/50">
                  <span>STEP {step.num}/04</span>
                  <span>24 FPS FEEL</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live @hum2a/playground Persona Specimen Strip */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <PersonaSpecimenEmbed
            specimenId="all-out-completion-burst"
            reducedMotion={reducedMotion}
            label="Impact Burst"
          />
          <PersonaSpecimenEmbed
            specimenId="arcana-card-draw"
            reducedMotion={reducedMotion}
            label="Arcana Reveal"
          />
        </div>
      </div>
    </section>
  );
}
