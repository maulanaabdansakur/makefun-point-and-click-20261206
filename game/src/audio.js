// Tiny synthesized sound: harbour wind, gull cries and puzzle chimes.
// No audio files, no network; everything is WebAudio oscillators and noise.

let ctx = null;
let master = null;

export function toggleSound() {
  if (ctx) {
    const next = ctx.state === 'running' ? 'suspended' : 'running';
    if (next === 'suspended') ctx.suspend(); else ctx.resume();
    return next === 'running';
  }
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return false;
  ctx = new AudioCtor();
  master = ctx.createGain();
  master.gain.value = 0.16;
  master.connect(ctx.destination);
  startWind();
  startWaves();
  return true;
}

function noiseBuffer(seconds) {
  const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i++) {
    const white = Math.random() * 2 - 1;
    last = last * 0.96 + white * 0.04; // brown-ish, soft like wind
    data[i] = last * 3.2;
  }
  return buffer;
}

function startWind() {
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer(4);
  src.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass'; filter.frequency.value = 420; filter.Q.value = 0.6;
  const gain = ctx.createGain(); gain.gain.value = 0.5;
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07;
  const lfoGain = ctx.createGain(); lfoGain.gain.value = 0.22;
  lfo.connect(lfoGain); lfoGain.connect(gain.gain);
  src.connect(filter); filter.connect(gain); gain.connect(master);
  src.start(); lfo.start();
}

function startWaves() {
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer(6);
  src.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass'; filter.frequency.value = 320;
  const gain = ctx.createGain(); gain.gain.value = 0.34;
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.11;
  const lfoGain = ctx.createGain(); lfoGain.gain.value = 0.18;
  lfo.connect(lfoGain); lfoGain.connect(gain.gain);
  src.connect(filter); filter.connect(gain); gain.connect(master);
  src.start(); lfo.start();
}

function tone(freq, at, dur, type = 'sine', vol = 0.5) {
  if (!ctx || ctx.state !== 'running') return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type; osc.frequency.value = freq;
  const start = ctx.currentTime + at;
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(vol, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
  osc.connect(gain); gain.connect(master);
  osc.start(start); osc.stop(start + dur + 0.05);
}

export function playClick() { tone(660, 0, 0.09, 'triangle', 0.25); }
export function playPickup() { tone(784, 0, 0.16, 'sine', 0.4); tone(1175, 0.09, 0.22, 'sine', 0.35); }
export function playUnlock() { tone(392, 0, 0.18, 'square', 0.16); tone(587, 0.12, 0.3, 'triangle', 0.35); }
export function playWin() {
  [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.16, 0.55, 'sine', 0.42));
}
export function playGull() {
  if (!ctx || ctx.state !== 'running') return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sawtooth';
  const start = ctx.currentTime;
  osc.frequency.setValueAtTime(1450, start);
  osc.frequency.exponentialRampToValueAtTime(920, start + 0.32);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(0.05, start + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.36);
  osc.connect(gain); gain.connect(master);
  osc.start(start); osc.stop(start + 0.4);
}
