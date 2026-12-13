'use client';

import { useEffect, useRef, useState } from 'react';
import { SPEAKING_BANK } from '@/content/speaking-bank';
import { beep, fmt, getSynth, hush, say } from '@/lib/audio';
import { Pills, usePersisted } from '@/lib/ui';
import { Tips } from '../Slots';

export const TARGET: Record<number, [number, number, string]> = {
  1: [15, 30, 'Target 15–30 detik'],
  3: [35, 75, 'Target 35–75 detik']
};

export function paceNote(part: number, sec: number) {
  const t = TARGET[part];
  if (!t) return '';
  if (sec < t[0]) return 'Terlalu singkat. Tambahkan alasan atau contoh.';
  if (sec > t[1]) return 'Cukup panjang. Pastikan tetap menjawab pertanyaan.';
  return 'Panjang jawaban pas.';
}

export function pick<T>(a: T[]): T { return a[Math.floor(Math.random() * a.length)]; }
export function shuffle<T>(a: T[]): T[] {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

export type Card = (typeof SPEAKING_BANK.p2)[number];
const CATS = SPEAKING_BANK.p2.map((c) => c.cat).filter((c, i, a) => a.indexOf(c) === i);

type Drill = { part: 1 | 3; q: string; topic: string } | { part: 2; card: Card };

function newDrill(part: number): Drill {
  if (part === 1) { const t = pick(SPEAKING_BANK.p1); return { part: 1, q: pick(t.qs), topic: t.name }; }
  if (part === 2) return { part: 2, card: pick(SPEAKING_BANK.p2) };
  const c = pick(SPEAKING_BANK.p2);
  return { part: 3, q: pick(c.p3.qs), topic: c.p3.topic };
}

export function CueCard({ c }: { c: Card }) {
  return (
    <div className="paper cue">
      <p className="label">Cue card · {c.cat}</p>
      <h3>{c.title}</h3>
      <p className="meta">You should say:</p>
      <Tips items={c.bullets} />
    </div>
  );
}

function DrillCard() {
  const [part, setPart] = usePersisted('sp-drill-part', 1, (v) => v === 1 || v === 2 || v === 3);
  const [drill, setDrill] = useState<Drill | null>(null);
  const [clock, setClock] = useState(0);
  const [status, setStatus] = useState('');
  const [mode, setMode] = useState<'idle' | 'running' | 'card'>('idle');
  const [over, setOver] = useState(false);
  const [done, setDone] = useState(false);
  const [voiceOk, setVoiceOk] = useState(false);
  const [ran, setRan] = useState(false);
  const tid = useRef<ReturnType<typeof setInterval> | null>(null);
  const t0 = useRef(0);

  function stop() { if (tid.current) clearInterval(tid.current); tid.current = null; }
  function reset(d: Drill) {
    stop(); hush();
    setDrill(d); setMode('idle'); setRan(false); setOver(false); setDone(false);
    setClock(d.part === 2 ? 60 : 0);
    setStatus(d.part === 2 ? '1 menit persiapan, lalu 2 menit bicara' : TARGET[d.part][2]);
  }

  useEffect(() => { setVoiceOk(!!getSynth()); }, []);
  useEffect(() => { reset(newDrill(part)); return () => { stop(); hush(); }; }, [part]);

  function countdown(sec: number, then: () => void) {
    stop();
    const end = Date.now() + sec * 1000;
    const step = () => {
      const left = (end - Date.now()) / 1000;
      setClock(Math.max(0, Math.ceil(left)));
      if (left <= 0) { stop(); then(); }
    };
    tid.current = setInterval(step, 250); step();
  }

  function start() {
    if (!drill) return;
    setDone(false);
    if (drill.part === 2) {
      const card = drill.card;
      setMode('card');
      setStatus('Persiapan: tulis kata kunci saja');
      countdown(60, () => {
        beep(); setStatus('Bicara sekarang, sampai waktu habis');
        countdown(120, () => { beep(); setDone(true); setStatus('Selesai. Penguji akan bertanya: ' + card.round); });
      });
    } else if (mode === 'running') {
      stop();
      const used = (Date.now() - t0.current) / 1000;
      setMode('idle'); setRan(true);
      setStatus(fmt(used) + ' · ' + paceNote(drill.part, used));
    } else {
      const p = drill.part;
      setMode('running');
      setStatus(TARGET[p][2]);
      t0.current = Date.now();
      setClock(0); setOver(false);
      tid.current = setInterval(() => {
        const s = (Date.now() - t0.current) / 1000;
        setClock(s); setOver(s > TARGET[p][1]);
      }, 250);
    }
  }

  if (!drill) return <div className="card drill" />;
  const startLabel = drill.part === 2 ? (mode === 'card' ? 'Ulang dari awal' : 'Mulai') : mode === 'running' ? 'Selesai menjawab' : ran ? 'Mulai lagi' : 'Mulai';

  return (
    <div className="card drill">
      <div className="drill-top">
        <p className="label">Latihan acak</p>
        <Pills items={['Part 1', 'Part 2', 'Part 3']} value={part - 1} onChange={(i) => setPart(i + 1)} label="Pilih part" size="sm" />
      </div>
      {drill.part === 2 ? <CueCard c={drill.card} /> : (
        <div><p className="meta">{drill.topic}</p><p className="sp-q">{drill.q}</p></div>
      )}
      <div className="clockrow">
        <div className={'clock' + (over ? ' over' : '') + (done ? ' done' : '')} role="timer" aria-live="off">{fmt(clock)}</div>
        <div>
          <p className="meta">{status}</p>
          <div className="btnrow">
            <button type="button" className="btn" onClick={start}>{startLabel}</button>
            <button type="button" className="btn ghost" onClick={() => reset(newDrill(part))}>Soal lain</button>
            {voiceOk && (
              <button type="button" className="btn ghost" onClick={() =>
                say(drill.part === 2 ? drill.card.title + ' You should say: ' + drill.card.bullets.join('. ') : drill.q)}>Bacakan</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Browse() {
  const [browse, setBrowse] = usePersisted('sp-browse', 0, (v) => v === 0 || v === 1);
  const [cat, setCat] = useState(-1);
  return (
    <section className="stack">
      <h2 className="h-sec">Semua soal</h2>
      <Pills items={['Part 1 · per topik', 'Part 2 & 3 · per kartu']} value={browse} onChange={setBrowse} label="Jenis soal" size="sm" />
      {browse === 0 ? (
        <>
          <div className="acc">
            {SPEAKING_BANK.p1.map((t) => (
              <details key={t.id}>
                <summary>{t.name}{t.intro && <span className="tag">pembuka</span>}</summary>
                <div className="in"><ol className="olist">{t.qs.map((q) => <li key={q}>{q}</li>)}</ol></div>
              </details>
            ))}
          </div>
          <p className="sub">Topik bertanda <b>pembuka</b> (work, studies, home) hampir selalu jadi topik pertama Part 1.</p>
        </>
      ) : (
        <>
          <div className="chips">
            <button type="button" className="chip chip-btn" aria-pressed={cat === -1} onClick={() => setCat(-1)}>Semua ({SPEAKING_BANK.p2.length})</button>
            {CATS.map((c, i) => (
              <button type="button" key={c} className="chip chip-btn" aria-pressed={cat === i} onClick={() => setCat(i)}>
                {c} ({SPEAKING_BANK.p2.filter((x) => x.cat === c).length})
              </button>
            ))}
          </div>
          <div className="acc">
            {SPEAKING_BANK.p2.filter((c) => cat < 0 || c.cat === CATS[cat]).map((c) => (
              <details key={c.id}>
                <summary>{c.title}<span className="tag">{c.cat}</span></summary>
                <div className="in">
                  <p className="meta">You should say:</p>
                  <Tips items={c.bullets} />
                  <p className="meta">Pertanyaan penutup: {c.round}</p>
                  <p className="label label-gap">Part 3 · {c.p3.topic}</p>
                  <ol className="olist">{c.p3.qs.map((q) => <li key={q}>{q}</li>)}</ol>
                </div>
              </details>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export function SpeakingBank() {
  return (
    <div className="stack-lg">
      <DrillCard />
      <Browse />
    </div>
  );
}
