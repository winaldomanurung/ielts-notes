'use client';

import { useEffect, useRef, useState } from 'react';
import { fmt } from '@/lib/audio';

export function Part2Timer() {
  const [left, setLeft] = useState(60);
  const [label, setLabel] = useState('Siap dimulai');
  const [done, setDone] = useState(false);
  const tid = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => () => { if (tid.current) clearInterval(tid.current); }, []);

  function start(sec: number, name: string) {
    if (tid.current) clearInterval(tid.current);
    setDone(false);
    if (sec === 0) { setLeft(60); setLabel(name); return; }
    setLabel(name + ' berjalan');
    setLeft(sec);
    const end = Date.now() + sec * 1000;
    tid.current = setInterval(() => {
      const s = Math.ceil((end - Date.now()) / 1000);
      setLeft(Math.max(s, 0));
      if (s <= 0) { if (tid.current) clearInterval(tid.current); setDone(true); setLabel(name + ' selesai'); }
    }, 250);
  }

  return (
    <div className="card">
      <p className="label">Pengatur waktu latihan</p>
      <div className="timer">
        <div className={'clock' + (done ? ' done' : '')} role="timer" aria-live="off">{fmt(left)}</div>
        <div>
          <p className="meta">{label}</p>
          <div className="btnrow">
            <button className="btn" type="button" onClick={() => start(60, 'Persiapan')}>Persiapan 1:00</button>
            <button className="btn" type="button" onClick={() => start(120, 'Bicara')}>Bicara 2:00</button>
            <button className="btn ghost" type="button" onClick={() => start(0, 'Siap dimulai')}>Reset</button>
          </div>
        </div>
      </div>
    </div>
  );
}
