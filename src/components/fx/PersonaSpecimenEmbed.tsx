import allOutBurst from '@hum2a/playground/specimens/all-out-completion-burst';
import arcanaCardDraw from '@hum2a/playground/specimens/arcana-card-draw';
import type { Specimen, SpecimenPayload } from '@hum2a/playground';
import { useEffect, useRef, useState } from 'react';

const ALLOWED_SPECIMENS: Record<string, Specimen> = {
  'all-out-completion-burst': allOutBurst,
  'arcana-card-draw': arcanaCardDraw,
};

interface PersonaSpecimenEmbedProps {
  specimenId: keyof typeof ALLOWED_SPECIMENS;
  reducedMotion: boolean;
  label: string;
}

function buildSrcDoc(
  html: string,
  css: string,
  js: string | undefined,
  reducedMotion: boolean,
): string {
  const reducedCss = reducedMotion
    ? '*,*::before,*::after{animation-duration:0.01ms!important;animation-iteration-count:1!important;transition-duration:0.01ms!important;}'
    : '';
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;height:100%;background:#0b0a10;color:#f7f2e7;overflow:hidden;display:grid;place-items:center;font-family:system-ui,sans-serif}${css}${reducedCss}</style></head><body>${html}${js && !reducedMotion ? `<script>${js}</script>` : ''}</body></html>`;
}

/**
 * Live sandboxed embed of single portable Persona-inspired specimens from @hum2a/playground.
 * Lazy-mounts the iframe only when scrolled near the viewport (IntersectionObserver)
 * and unloads when scrolled far away to save memory & CPU.
 * Always keeps sandbox="allow-scripts" only (never allow-same-origin).
 */
export function PersonaSpecimenEmbed({
  specimenId,
  reducedMotion,
  label,
}: PersonaSpecimenEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [srcDoc, setSrcDoc] = useState<string | null>(null);
  const specimen = ALLOWED_SPECIMENS[specimenId];

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: '260px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    let active = true;
    void specimen.loadPayload().then((payload: SpecimenPayload) => {
      if (!active) return;
      setSrcDoc(
        buildSrcDoc(
          payload.files.html,
          payload.files.css,
          payload.files.js,
          reducedMotion,
        ),
      );
    });
    return () => {
      active = false;
    };
  }, [inView, specimen, reducedMotion]);

  return (
    <div ref={containerRef} className="overflow-hidden border-2 border-[#7C3AED]/70 bg-[#0B0A10]">
      <div className="flex items-center justify-between border-b border-[#F7F2E7]/10 bg-[#14121D] px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-widest text-[#F5B82E]">
        <span>@hum2a/playground · {label}</span>
        <span className="text-[#C084FC]">{specimen.ref}</span>
      </div>
      {inView && srcDoc ? (
        <iframe
          title={specimen.preview.label || specimen.title}
          sandbox="allow-scripts"
          srcDoc={srcDoc}
          loading="lazy"
          className="h-[220px] w-full border-0 bg-[#0B0A10]"
        />
      ) : (
        <div className="flex h-[220px] items-center justify-center font-mono text-xs text-[#F7F2E7]/50">
          {inView ? 'Loading specimen…' : 'Specimen ready on scroll'}
        </div>
      )}
    </div>
  );
}
