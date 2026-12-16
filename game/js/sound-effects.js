// Tiny WebAudio chimes, created on the first user gesture so the
// browser autoplay policy never blocks or errors.
let audioContext = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function ensureContext() {
  if (!audioContext) {
    const Factory = window.AudioContext || window.webkitAudioContext;
    if (!Factory) return null;
    audioContext = new Factory();
  }
  if (audioContext.state === "suspended") audioContext.resume();
  return audioContext;
}

function tone(frequency, startOffset, duration, type = "sine", volume = 0.16) {
  if (muted) return;
  const context = ensureContext();
  if (!context) return;
  const start = context.currentTime + startOffset;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
  oscillator.connect(gain).connect(context.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
}

export function playFound(combo) {
  const lift = Math.min(combo, 8) * 40;
  tone(660 + lift, 0, 0.16, "triangle", 0.2);
  tone(990 + lift, 0.09, 0.22, "triangle", 0.18);
}

export function playMiss() {
  tone(190, 0, 0.22, "sawtooth", 0.07);
  tone(150, 0.1, 0.26, "sawtooth", 0.06);
}

export function playHint() {
  tone(520, 0, 0.14, "sine", 0.14);
  tone(780, 0.12, 0.2, "sine", 0.14);
}

export function playClear() {
  [523, 659, 784, 1047].forEach((note, index) => tone(note, index * 0.13, 0.34, "triangle", 0.2));
}

export function playTimeUp() {
  [392, 330, 262].forEach((note, index) => tone(note, index * 0.18, 0.36, "triangle", 0.18));
}

export function playTick() {
  tone(1180, 0, 0.06, "square", 0.045);
}
