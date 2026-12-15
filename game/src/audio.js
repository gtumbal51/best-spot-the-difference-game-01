// Tiny procedural sounds: a bright chime for a find, a soft thud for a miss,
// a little fanfare when a scene is cleared. No audio files, all WebAudio.
let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function tone(freq, start, dur, type = 'sine', gain = 0.16) {
  if (muted) return;
  ctx ??= new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  const t = ctx.currentTime + start;
  osc.type = type; osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, t);
  amp.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t); osc.stop(t + dur + 0.02);
}

export function playFound() { tone(880, 0, 0.18); tone(1318, 0.09, 0.26); }
export function playMiss() { tone(196, 0, 0.22, 'triangle', 0.2); }
export function playHint() { tone(1046, 0, 0.16, 'sine', 0.1); tone(1046, 0.2, 0.16, 'sine', 0.1); }
export function playClear() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.34, 'triangle', 0.18));
}
