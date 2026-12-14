/**
 * Optional, muted-by-default Web Audio Chladni plate resonator.
 * Maps square-plate eigenmode numbers (m, n) via f ~ (m^2 + n^2) into a soft,
 * damped two-partial metallic ping. AudioContext is created lazily on user opt-in.
 */

export interface PlateAudio {
  isEnabled: () => boolean;
  setEnabled: (enabled: boolean) => boolean;
  playMode: (m: number, n: number) => void;
  playExcite: (m: number, n: number) => void;
  dispose: () => void;
}

function modeToFreq(m: number, n: number): number {
  // Real square-plate modes scale with m^2 + n^2 (our catalog spans 13..45).
  // Compress softly into 175 Hz..440 Hz so higher modes stay warm rather than shrill.
  const eigen = m * m + n * n;
  const normalized = Math.max(0, Math.min(1, (eigen - 12) / 36));
  return 175 * Math.pow(2.45, normalized);
}

export function createPlateAudio(): PlateAudio {
  let ctx: AudioContext | null = null;
  let enabled = false;
  let lastTriggerAt = 0;

  const ensureContext = (): AudioContext | null => {
    if (ctx) {
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      return ctx;
    }
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
    return ctx;
  };

  const scheduleStrike = (audio: AudioContext, m: number, n: number, intensity: number) => {
    const t = audio.currentTime;
    const f0 = modeToFreq(m, n);
    // Slight inharmonic overtone ratio typical of a stiff thin metal plate
    const f1 = f0 * (1.52 + ((m + n) % 4) * 0.045);

    const master = audio.createGain();
    master.gain.setValueAtTime(0.0001, t);
    master.gain.exponentialRampToValueAtTime(0.055 * intensity, t + 0.016);
    master.gain.exponentialRampToValueAtTime(0.0001, t + (intensity > 1 ? 0.85 : 0.58));
    master.connect(audio.destination);

    const osc1 = audio.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(f0, t);

    const osc2 = audio.createOscillator();
    const g2 = audio.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(f1, t);
    g2.gain.setValueAtTime(0.22, t);
    g2.gain.exponentialRampToValueAtTime(0.001, t + 0.32);

    osc1.connect(master);
    osc2.connect(g2);
    g2.connect(master);

    osc1.start(t);
    osc2.start(t);
    osc1.stop(t + 0.9);
    osc2.stop(t + 0.4);
  };

  const strike = (m: number, n: number, intensity: number) => {
    if (!enabled || document.hidden) return;
    const nowMs = performance.now();
    if (nowMs - lastTriggerAt < 75) return;
    lastTriggerAt = nowMs;

    const audio = ensureContext();
    if (!audio) return;

    if (audio.state === 'running') {
      scheduleStrike(audio, m, n, intensity);
    } else if (audio.state === 'suspended') {
      void audio.resume().then(() => {
        if (enabled && audio.state === 'running') {
          scheduleStrike(audio, m, n, intensity);
        }
      });
    }
  };

  return {
    isEnabled() {
      return enabled;
    },
    setEnabled(next: boolean) {
      if (next) {
        const audio = ensureContext();
        if (!audio) {
          enabled = false;
          return false;
        }
        enabled = true;
        return true;
      }
      enabled = false;
      return false;
    },
    playMode(m: number, n: number) {
      strike(m, n, 0.9);
    },
    playExcite(m: number, n: number) {
      strike(m, n, 1.25);
    },
    dispose() {
      enabled = false;
      if (ctx && ctx.state !== 'closed') {
        void ctx.close();
      }
      ctx = null;
    },
  };
}
