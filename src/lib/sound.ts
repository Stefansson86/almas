let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  if (!audioContext) {
    audioContext = new AudioCtx();
  }
  if (audioContext.state === 'suspended') {
    audioContext.resume().catch(() => {});
  }
  return audioContext;
}

function playTone(
  frequency: number,
  startOffset: number,
  duration: number,
  volume: number,
  type: OscillatorType = 'sine',
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.03);
}

export function playCorrectSound(enabled: boolean) {
  if (!enabled) return;
  playTone(523.25, 0, 0.22, 0.09, 'sine'); // C5
  playTone(659.25, 0.09, 0.28, 0.09, 'sine'); // E5
  playTone(783.99, 0.18, 0.34, 0.08, 'triangle'); // G5
}

export function playTryAgainSound(enabled: boolean) {
  if (!enabled) return;
  playTone(310, 0, 0.14, 0.05, 'sine');
}

export function playCelebrationSound(enabled: boolean) {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 880.0, 1046.5];
  notes.forEach((freq, idx) => {
    playTone(freq, idx * 0.09, 0.36, 0.085, idx === notes.length - 1 ? 'triangle' : 'sine');
  });
}

export function playSoftTapSound(enabled: boolean) {
  if (!enabled) return;
  playTone(440, 0, 0.07, 0.035, 'sine');
}
