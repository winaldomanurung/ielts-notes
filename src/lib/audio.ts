/* Suara (Web Speech API) dan bunyi penanda waktu. Semua aman dipanggil walau browser tidak mendukung. */

export function getSynth(): SpeechSynthesis | null {
  try {
    if (typeof window !== 'undefined' && window.speechSynthesis && typeof window.SpeechSynthesisUtterance !== 'undefined') return window.speechSynthesis;
  } catch {}
  return null;
}

/** Bacakan satu teks dengan suara penguji (utamakan en-GB). */
export function say(text: string) {
  const synth = getSynth();
  if (!synth) return;
  try {
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text), vs = synth.getVoices();
    const v = vs.find((x) => /^en-GB/i.test(x.lang)) || vs.find((x) => /^en/i.test(x.lang));
    if (v) u.voice = v;
    u.lang = v ? v.lang : 'en-GB';
    u.rate = 0.95;
    synth.speak(u);
  } catch {}
}

export function hush() {
  try { getSynth()?.cancel(); } catch {}
}

let actx: AudioContext | null = null;
export function beep() {
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    actx = actx || new AC();
    const o = actx.createOscillator(), g = actx.createGain();
    o.frequency.value = 880; g.gain.value = 0.08;
    o.connect(g); g.connect(actx.destination);
    o.start(); o.stop(actx.currentTime + 0.25);
  } catch {}
}

export function fmt(s: number) {
  s = Math.max(0, Math.round(s));
  return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
}
