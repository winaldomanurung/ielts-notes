'use client';

import { useEffect, useState } from 'react';
import { LISTENING_DIALOG } from '@/content/practice';
import { getSynth } from '@/lib/audio';

export function ListeningPlayer() {
  const [supported, setSupported] = useState(true);
  const [note, setNote] = useState('');
  const [showTr, setShowTr] = useState(false);

  useEffect(() => {
    if (!getSynth()) {
      setSupported(false);
      setNote('Browser ini tidak bisa memutar suara. Buka transkrip, lalu baca sambil menjawab.');
    }
    return () => { try { getSynth()?.cancel(); } catch {} };
  }, []);

  function play() {
    const synth = getSynth();
    if (!synth) return;
    try {
      synth.cancel();
      const voices = synth.getVoices().filter((v) => /^en/i.test(v.lang));
      let i = 0;
      const next = () => {
        if (i >= LISTENING_DIALOG.length) return;
        const l = LISTENING_DIALOG[i++], u = new SpeechSynthesisUtterance(l.s || l.x);
        u.lang = 'en-GB';
        if (voices.length) u.voice = voices[l.w === 'C' && voices.length > 1 ? 1 : 0];
        u.pitch = l.w === 'C' ? 1.2 : 0.9;
        u.rate = 0.95;
        u.onend = next; u.onerror = next;
        synth.speak(u);
      };
      next();
    } catch {
      setNote('Audio tidak bisa diputar di sini. Buka transkrip saja.');
    }
  }

  return (
    <div className="card">
      <p className="label">Audio</p>
      <div className="btnrow">
        <button className="btn" type="button" onClick={play} disabled={!supported}>Putar audio</button>
        <button className="btn ghost" type="button" onClick={() => { try { getSynth()?.cancel(); } catch {} }} disabled={!supported}>Berhenti</button>
        <button className="btn ghost" type="button" aria-expanded={showTr} aria-controls="tr" onClick={() => setShowTr(!showTr)}>
          {showTr ? 'Sembunyikan transkrip' : 'Tampilkan transkrip'}
        </button>
      </div>
      {note && <p className="meta">{note}</p>}
      {showTr && (
        <div id="tr" className="transcript">
          {LISTENING_DIALOG.map((l, i) => <p key={i}><b>{l.w}</b><span>{l.x}</span></p>)}
          <p className="meta transcript-key">R = receptionist, C = caller</p>
        </div>
      )}
    </div>
  );
}
