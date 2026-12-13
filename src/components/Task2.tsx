'use client';

import { WRITING_T2 } from '@/content/writing-task2';
import { Pills, usePersisted } from '@/lib/ui';
import { Chips, Slots, Tips } from './Slots';

type T = (typeof WRITING_T2)[number];

function words(e: T['essays'][number]) {
  return e.paras.map((p) => p.t).join(' ').split(/\s+/).filter(Boolean).length;
}

function ViewQ({ T }: { T: T }) {
  return (
    <>
      <div className="qlist">
        {T.questions.map((q, i) => (
          <div className="qitem" key={i}><span className="qi">{i + 1}</span><p>{q}</p></div>
        ))}
      </div>
      <div className="card">
        <p className="label">Cara berlatih</p>
        <Tips items={[
          'Pilih satu soal dan kerjakan tahap 1 selama 5 menit, tanpa menulis kalimat utuh.',
          'Ubah peta ide menjadi esai memakai template di tahap 2 (30 menit).',
          'Bandingkan dengan esai contoh. Lihat posisi, struktur paragraf, dan contoh yang dipakai.'
        ]} />
      </div>
    </>
  );
}

function ViewThink({ T }: { T: T }) {
  return (
    <>
      <div className="frame wide">
        {T.thinking.map((s, i) => (
          <div className="fr" key={i}>
            <div className="fl">{i + 1} · {s.t}<small>±{s.m}</small></div>
            <div className="fd"><Tips items={s.q} /></div>
          </div>
        ))}
      </div>
      <div className="card">
        <p className="label">Hasil tahap ini</p>
        <p>Peta empat baris, satu untuk tiap paragraf, lengkap dengan posisi, alasan, contoh, dan konsesi. Peta itulah yang dimasukkan ke slot template di tahap 2.</p>
      </div>
    </>
  );
}

function ViewWrite({ T }: { T: T }) {
  return (
    <>
      {T.writing.map((b) => (
        <div className="tpl" key={b.label}>
          <p className="tpl-label">{b.label}</p>
          {b.lines.map((l) => (
            <div className="ln" key={l[0]}><span className="fn">{l[0]}</span><span><Slots text={l[1]} /></span></div>
          ))}
          <p className="from">{b.from}</p>
        </div>
      ))}
      {T.phrases && T.phrases.length > 0 && (
        <div className="grid wide">
          {T.phrases.map((g) => (
            <div className="card" key={g.t}><p className="group-title">{g.t}</p><Chips items={g.c} /></div>
          ))}
        </div>
      )}
    </>
  );
}

function ViewEssay({ T, i }: { T: T; i: number }) {
  const e = T.essays[i];
  return (
    <>
      <div className="card">
        <p className="label">Soal · esai {i + 1}</p>
        <p className="eq">{e.q}</p>
      </div>
      <div className="essaygrid">
        <div className="card g-plan"><p className="label">Hasil tahap 1 · peta ide</p><Tips items={e.plan} /></div>
        <div className="g-essay">
          <div className="frame essay">
            {e.paras.map((p, j) => (
              <div className="fr" key={j}><div className="fl">{p.r}</div><div className="fd"><p>{p.t}</p></div></div>
            ))}
          </div>
          <p className="meta essay-meta">{words(e)} kata · ditulis mengacu pada deskriptor Band 9, bukan penilaian resmi</p>
        </div>
        <div className="card g-why"><p className="label">Mengapa kuat</p><Tips items={e.why} /></div>
      </div>
    </>
  );
}

export function Task2() {
  const [st, setSt] = usePersisted('t2', { t: 0, v: 0 }, (s) =>
    !!s && typeof s.t === 'number' && s.t >= 0 && s.t < WRITING_T2.length && typeof s.v === 'number' && s.v >= 0);
  const T = WRITING_T2[st.t];
  const views = ['Contoh soal', '1 · Berpikir', '2 · Menulis', ...T.essays.map((_, i) => 'Esai ' + (i + 1))];
  const v = st.v < views.length ? st.v : 0;

  return (
    <div className="t2">
      <div className="typebar" role="group" aria-label="Jenis soal">
        {WRITING_T2.map((d, i) => (
          <button type="button" key={d.id} className="tbtn" aria-pressed={i === st.t}
            onClick={() => setSt({ t: i, v: v >= 3 && v - 3 >= WRITING_T2[i].essays.length ? 3 : v })}>
            <b>{d.name}</b><span>{d.sub}</span>
          </button>
        ))}
      </div>
      <div className="typehead">
        <p>{T.about}</p>
        <p className="cue-line">{T.cue}</p>
        <div className="map">
          {T.map.map((m) => <div key={m[0]}><b>{m[0]}</b><span>{m[1]}</span></div>)}
        </div>
      </div>
      <Pills items={views} value={v} onChange={(i) => setSt({ t: st.t, v: i })} label={'Isi ' + T.name} size="sm" />
      <div className="view">
        {v === 0 ? <ViewQ T={T} /> : v === 1 ? <ViewThink T={T} /> : v === 2 ? <ViewWrite T={T} /> : <ViewEssay T={T} i={v - 3} />}
      </div>
    </div>
  );
}
