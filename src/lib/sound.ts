/**
 * Original synthesized Web Audio API UI sound effects.
 * Muted by default. Zero external or copyrighted audio assets.
 * Disconnects oscillator & gain nodes cleanly in `onended` to prevent audio graph leaks.
 */
let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx || audioCtx.state === 'closed') {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

function playTone(
  enabled: boolean,
  type: OscillatorType,
  startFreq: number,
  endFreq: number,
  peakGain: number,
  durationSec: number,
): void {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const now = ctx.currentTime;

  osc.type = type;
  osc.frequency.setValueAtTime(startFreq, now);
  osc.frequency.exponentialRampToValueAtTime(endFreq, now + durationSec);

  gain.gain.setValueAtTime(peakGain, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec + 0.005);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.onended = () => {
    osc.disconnect();
    gain.disconnect();
  };

  osc.start(now);
  osc.stop(now + durationSec + 0.01);
}

export function playUiTick(enabled: boolean): void {
  playTone(enabled, 'triangle', 520, 220, 0.06, 0.055);
}

export function playStampImpact(enabled: boolean): void {
  playTone(enabled, 'sine', 165, 42, 0.14, 0.14);
}
