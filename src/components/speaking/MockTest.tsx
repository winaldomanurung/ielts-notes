'use client';

import { useEffect, useRef, useState } from 'react';
import { SPEAKING_BANK } from '@/content/speaking-bank';
import { SPEAKING_BANDS } from '@/content/speaking-band';
import { beep, fmt, getSynth, hush, say } from '@/lib/audio';
import { scrollToEl, usePersisted } from '@/lib/ui';
import { CueCard, TARGET, pick, shuffle, type Card } from './SpeakingBank';

type Step =
  | { kind: 'say'; part: 1 | 2 | 3; title: string; text: string }
  | { kind: 'q'; part: 1 | 3; topic: string; q: string }
  | { kind: 'card'; part: 2; card: Card };
type Log = { part: number; q: string; sec: number };
type Mock = { steps: Step[]; i: number; log: Log[]; notes: string; t0: number };

function plan(): Mock {
  const intro = pick(SPEAKING_BANK.p1.filter((t) => t.intro));
  const others = shuffle(SPEAKING_BANK.p1.filter((t) => !t.intro)).slice(0, 2);
  const steps: Step[] = [];
  steps.push({ kind: 'say', part: 1, title: 'Part 1 · Perkenalan', text: 'Good afternoon. In this first part, I\'d like to ask you some questions about yourself. Let\'s talk about ' + intro.name.toLowerCase() + '.' });
  intro.qs.slice(0, 4).forEach((q) => steps.push({ kind: 'q', part: 1, topic: intro.name, q }));
  others.forEach((t) => {
    shuffle(t.qs).slice(0, 3).forEach((q, i) => steps.push({ kind: 'q', part: 1, topic: t.name, q: (i === 0 ? 'Now let\'s talk about ' + t.name.toLowerCase() + '. ' : '') + q }));
  });
  const card = pick(SPEAKING_BANK.p2);
  steps.push({ kind: 'say', part: 2, title: 'Part 2 · Kartu topik', text: 'Now I\'m going to give you a topic, and I\'d like you to talk about it for one to two minutes. You have one minute to think about what you\'re going to say. You can make some notes if you wish.' });
  steps.push({ kind: 'card', part: 2, card });
  steps.push({ kind: 'say', part: 3, title: 'Part 3 · Diskusi', text: 'We\'ve been talking about ' + card.title.replace(/^Describe /, '').replace(/\.$/, '') + '. I\'d like to discuss with you some more general questions related to this. Let\'s consider ' + card.p3.topic.toLowerCase() + '.' });
  shuffle(card.p3.qs).slice(0, 5).forEach((q) => steps.push({ kind: 'q', part: 3, topic: card.p3.topic, q }));
  return { steps, i: 0, log: [], notes: '', t0: Date.now() };
}

function useTicker(active: boolean) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, [active]);
  return now;
}

function Head({ M, step }: { M: Mock; step: Step }) {
  const now = useTicker(true);
  const qs: Step[] = M.steps.filter((s) => s.kind !== 'say'), n = qs.indexOf(step) + 1;
  return (
    <div className="mhead">
      <div className="mparts">
        {[1, 2, 3].map((p) => <span key={p} className={'mpp' + (p === step.part ? ' on' : p < step.part ? ' done' : '')}>Part {p}</span>)}
      </div>
      <div className="meta">{n > 0 ? `Langkah ${n} dari ${qs.length} · ` : ''}Total <span className="tnum">{fmt((now - M.t0) / 1000)}</span></div>
    </div>
  );
}

function Controls({ goLabel, onGo, onSay, onEnd, voiceOk, sayLabel }: {
  goLabel: string; onGo: () => void; onSay?: () => void; onEnd: () => void; voiceOk: boolean; sayLabel?: string;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => { ref.current?.focus({ preventScroll: true }); }, []);
  return (
    <div className="btnrow">
      <button type="button" className="btn" ref={ref} onClick={onGo}>{goLabel}</button>
      {voiceOk && onSay && <button type="button" className="btn ghost" onClick={onSay}>{sayLabel}</button>}
      <button type="button" className="btn ghost" onClick={() => { if (window.confirm('Akhiri mock test sekarang?')) onEnd(); }}>Akhiri</button>
    </div>
  );
}

function SayStep({ s, voice, voiceOk, next, end }: { s: Extract<Step, { kind: 'say' }>; voice: boolean; voiceOk: boolean; next: () => void; end: () => void }) {
  useEffect(() => { if (voice) say(s.text); }, [s, voice]);
  return (
    <div className="card stage">
      <p className="label">{s.title}</p>
      <p className="examiner">{s.text}</p>
      <Controls goLabel="Lanjut" onGo={next} onSay={() => say(s.text)} sayLabel="Ulangi suara" onEnd={end} voiceOk={voiceOk} />
    </div>
  );
}

function QStep({ s, voice, voiceOk, done, end }: { s: Extract<Step, { kind: 'q' }>; voice: boolean; voiceOk: boolean; done: (sec: number) => void; end: () => void }) {
  const [t0] = useState(() => Date.now());
  const now = useTicker(true);
  const sec = (now - t0) / 1000;
  useEffect(() => { if (voice) say(s.q); }, [s, voice]);
  return (
    <div className="card stage">
      <p className="label">{s.topic}</p>
      <p className="sp-q">{s.q}</p>
      <div className="clockrow">
        <div className={'clock' + (sec > TARGET[s.part][1] ? ' over' : '')}>{fmt(sec)}</div>
        <p className="meta">{TARGET[s.part][2]}</p>
      </div>
      <Controls goLabel="Berikutnya" onGo={() => done((Date.now() - t0) / 1000)} onSay={() => say(s.q)} sayLabel="Ulangi pertanyaan" onEnd={end} voiceOk={voiceOk} />
    </div>
  );
}

function CardStep({ c, voice, done, end }: { c: Card; voice: boolean; done: (sec: number, notes: string) => void; end: () => void }) {
  const [phase, setPhase] = useState<'prep' | 'speak' | 'round'>('prep');
  const [deadline, setDeadline] = useState(() => Date.now() + 60_000);
  const [t1, setT1] = useState(0);
  const [spoke, setSpoke] = useState(0);
  const [notes, setNotes] = useState('');
  const now = useTicker(phase !== 'round');
  const notesRef = useRef<HTMLTextAreaElement>(null);
  const left = Math.max(0, Math.ceil((deadline - now) / 1000));

  useEffect(() => {
    if (voice) say(c.title + ' You should say: ' + c.bullets.join('. '));
    notesRef.current?.focus({ preventScroll: true });
  }, [c, voice]);

  function speak() {
    setPhase('speak'); beep(); hush();
    if (voice) say('Alright? Remember you have one to two minutes for this. I\'ll tell you when the time is up. Can you start speaking now, please?');
    setT1(Date.now()); setDeadline(Date.now() + 120_000);
  }
  function finish() {
    const s = (Date.now() - t1) / 1000;
    setSpoke(s); setPhase('round'); beep();
    if (voice) say('Thank you. ' + c.round);
  }
  useEffect(() => {
    if (phase === 'round' || now < deadline) return;
    if (phase === 'prep') speak(); else finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [now]);

  const status = phase === 'prep' ? 'Persiapan · tulis kata kunci' : phase === 'speak' ? 'Bicara · sampai waktu habis'
    : 'Waktu bicara ' + fmt(spoke) + (spoke < 90 ? ' · usahakan mendekati 2 menit' : ' · bagus');
  return (
    <div className="split">
      <CueCard c={c} />
      <div className="card stage">
        <div className="clockrow">
          <div className={'clock' + (phase === 'round' ? ' done' : '')}>{fmt(phase === 'round' ? 0 : left)}</div>
          <p className="meta">{status}</p>
        </div>
        <label className="label" htmlFor="mock-notes">Catatan</label>
        <textarea id="mock-notes" ref={notesRef} className="notes" rows={5} placeholder="Kata kunci saja, satu baris per poin"
          value={notes} onChange={(e) => setNotes(e.target.value)} />
        {phase === 'round' && <p className="meta round">Penguji: “Thank you. {c.round}” (jawab singkat, satu-dua kalimat)</p>}
        <Controls key={phase} voiceOk={false} onEnd={end}
          goLabel={phase === 'prep' ? 'Mulai bicara sekarang' : phase === 'speak' ? 'Saya sudah selesai' : 'Lanjut ke Part 3'}
          onGo={() => (phase === 'prep' ? speak() : phase === 'speak' ? finish() : done(spoke, notes))} />
      </div>
    </div>
  );
}

function Summary({ M, again, back }: { M: Mock; again: () => void; back: () => void }) {
  const [end] = useState(() => Date.now());
  const L = M.log;
  const avg = (p: number) => { const a = L.filter((x) => x.part === p); return a.length ? a.reduce((s, x) => s + x.sec, 0) / a.length : 0; };
  const flag = (x: Log) => {
    if (x.part === 2) return x.sec < 90 ? 'Kurang dari 1:30' : '';
    const t = TARGET[x.part]; return x.sec < t[0] ? 'Terlalu singkat' : x.sec > t[1] ? 'Panjang' : '';
  };
  return (
    <div className="stack-lg">
      <div className="card summary">
        <p className="label">Hasil mock test</p>
        <h3>Durasi total {fmt((end - M.t0) / 1000)}</h3>
        <div className="stats">
          <div><b>{fmt(avg(1))}</b><span>rata-rata Part 1</span></div>
          <div><b>{fmt(avg(2))}</b><span>bicara Part 2</span></div>
          <div><b>{fmt(avg(3))}</b><span>rata-rata Part 3</span></div>
        </div>
        <p className="meta">Panjang jawaban bukan nilai, tetapi jawaban yang terlalu pendek hampir selalu menahan Fluency di band 5–6.</p>
      </div>
      {L.length > 0 && (
        <div className="tcard">
          <table className="tbl">
            <thead><tr><th>Part</th><th>Pertanyaan</th><th>Waktu</th><th>Catatan</th></tr></thead>
            <tbody>
              {L.map((x, i) => { const f = flag(x); return (
                <tr key={i}><td>P{x.part}</td><td className="plain">{x.q}</td><td className="num">{fmt(x.sec)}</td><td>{f && <span className="flag">{f}</span>}</td></tr>
              ); })}
            </tbody>
          </table>
        </div>
      )}
      {M.notes && <div className="card"><p className="label">Catatan persiapan Part 2</p><pre className="pre">{M.notes}</pre></div>}
      <div>
        <h3 className="h-sec">Checklist saat mendengar rekaman</h3>
        <p className="sub">Putar rekamanmu, lalu centang yang masih jadi masalah. Itu fokus latihan berikutnya.</p>
      </div>
      <div className="grid wide">
        {SPEAKING_BANDS.map((b) => (
          <div className="card" key={b.id}>
            <h3>{b.name}</h3>
            <div className="stack-sm">
              {b.check.map((c) => <label className="opt check" key={c}><input type="checkbox" /><span>{c}</span></label>)}
            </div>
          </div>
        ))}
      </div>
      <div className="btnrow">
        <button type="button" className="btn" onClick={again}>Mock test baru</button>
        <button type="button" className="btn ghost" onClick={back}>Kembali</button>
      </div>
    </div>
  );
}

export function MockTest() {
  const [M, setM] = useState<Mock | null>(null);
  const [view, setView] = useState<'intro' | 'run' | 'summary'>('intro');
  const [voice, setVoice] = usePersisted('sp-voice', true, (v) => typeof v === 'boolean');
  const [voiceOk, setVoiceOk] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => { setVoiceOk(!!getSynth()); return () => hush(); }, []);
  useEffect(() => { scrollToEl(root.current); }, [M?.i, view]);

  const v = voice && voiceOk;
  const begin = () => { setM(plan()); setView('run'); };
  const end = () => { hush(); setView('summary'); };
  const advance = (m: Mock) => { hush(); if (m.i + 1 >= m.steps.length) { setM(m); setView('summary'); } else setM({ ...m, i: m.i + 1 }); };

  let body: React.ReactNode;
  if (view === 'intro' || !M) {
    body = (
      <div className="card mintro">
        <h3>Simulasi Speaking 11–14 menit</h3>
        <p>Soal diacak dari bank soal setiap kali mulai: satu topik pembuka dan dua topik lain di Part 1, satu cue card di Part 2, lalu lima pertanyaan Part 3 yang terkait dengan kartu itu.</p>
        <ul className="tips">
          <li>Klik <b>Berikutnya</b> setelah selesai menjawab. Waktu tiap jawaban dicatat.</li>
          <li>Part 2 berjalan otomatis: 1 menit persiapan, bunyi penanda, lalu 2 menit bicara.</li>
          <li>Rekam dirimu dengan perekam suara di HP selama mock, lalu dengarkan ulang dengan checklist di akhir.</li>
        </ul>
        {voiceOk ? (
          <label className="opt"><input type="checkbox" checked={voice} onChange={(e) => setVoice(e.target.checked)} /><span>Bacakan pertanyaan dengan suara penguji (teks juga tetap tampil)</span></label>
        ) : <p className="meta">Browser ini tidak mendukung suara, jadi pertanyaan hanya tampil sebagai teks.</p>}
        <div className="btnrow"><button type="button" className="btn" onClick={begin}>Mulai mock test</button></div>
      </div>
    );
  } else if (view === 'summary') {
    body = <Summary M={M} again={begin} back={() => { setM(null); setView('intro'); }} />;
  } else {
    const s = M.steps[M.i];
    body = (
      <div className="stack">
        <Head M={M} step={s} />
        {s.kind === 'say' && <SayStep key={M.i} s={s} voice={v} voiceOk={voiceOk} next={() => advance(M)} end={end} />}
        {s.kind === 'q' && <QStep key={M.i} s={s} voice={v} voiceOk={voiceOk} end={end}
          done={(sec) => advance({ ...M, log: [...M.log, { part: s.part, q: s.q, sec }] })} />}
        {s.kind === 'card' && <CardStep key={M.i} c={s.card} voice={v} end={end}
          done={(sec, notes) => advance({ ...M, notes, log: [...M.log, { part: 2, q: s.card.title, sec }] })} />}
      </div>
    );
  }
  return <div ref={root}>{body}</div>;
}
