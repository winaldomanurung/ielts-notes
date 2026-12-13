'use client';

import { useRef } from 'react';
import { SPEAKING_ERRORS, SPEAKING_GRAMMAR, SPEAKING_TONE, SPEAKING_VOCAB } from '@/content/speaking-language';
import { SPEAKING_BAND_NOTES, SPEAKING_BAND_SOURCE, SPEAKING_BANDS } from '@/content/speaking-band';
import { Pills, scrollToEl, usePersisted } from '@/lib/ui';
import { Chips, Slots } from '../Slots';

function Table({ head, rows }: { head: [string, string]; rows: [string, string][] }) {
  return (
    <div className="tcard">
      <table className="tbl">
        <thead><tr><th>{head[0]}</th><th>{head[1]}</th></tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}><td>{r[0]}</td><td>{r[1]}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

export function SpeakingGrammar() {
  const [cur, setCur] = usePersisted('sp-grammar', 0, (v) => typeof v === 'number' && v >= 0 && v < SPEAKING_GRAMMAR.length);
  const root = useRef<HTMLDivElement>(null);
  const g = SPEAKING_GRAMMAR[cur];
  return (
    <div className="stack-lg">
      <div className="stack-lg" ref={root}>
        <Pills items={SPEAKING_GRAMMAR.map((x) => x.name)} value={cur} label="Fungsi" onChange={(i) => { setCur(i); scrollToEl(root.current); }} />
        <div>
          <h2 className="gname">{g.name} <span>{g.items.length} pola</span></h2>
          <p className="sub">{g.about}</p>
        </div>
        <div className="stack">
          {g.items.map((it, i) => (
            <article className="scard" key={it.fn}>
              <header><span className="sn">{i + 1}</span><h3>{it.fn}</h3><span className="tag tag-end">{it.part}</span></header>
              <div className="tpl"><p className="tpl-label">Pola</p><p className="tpl-body"><Slots text={it.p} /></p></div>
              <p className="sent example">{it.ex}</p>
              <p className="note"><b>Catatan:</b> {it.n}</p>
            </article>
          ))}
        </div>
      </div>

      <section className="stack">
        <h2 className="h-sec">Gaya tulis vs gaya ucap</h2>
        <p className="sub">Kalimat ala esai terdengar seperti hafalan saat diucapkan. Di Speaking, pakai versi lisannya.</p>
        <Table head={['Gaya Writing', 'Gaya Speaking']} rows={SPEAKING_TONE as [string, string][]} />
      </section>

      <section className="stack">
        <h2 className="h-sec">Kesalahan umum penutur bahasa Indonesia</h2>
        <p className="sub">Kesalahan dasar yang berulang menahan Grammar di band 6. Dengarkan rekamanmu dan cari pola-pola ini.</p>
        <div className="grid wide">
          {SPEAKING_ERRORS.map((e) => (
            <div className="card err" key={e.e}>
              <h3>{e.e}</h3>
              <p className="wrong">{e.w}</p>
              <p className="right">{e.r}</p>
              <p className="meta">{e.why}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function SpeakingVocab() {
  const [cur, setCur] = usePersisted('sp-vocab', 0, (v) => typeof v === 'number' && v >= 0 && v < SPEAKING_VOCAB.topics.length);
  const t = SPEAKING_VOCAB.topics[cur];
  return (
    <div className="stack-lg">
      <section className="stack">
        <h2 className="h-sec">Kosakata per topik</h2>
        <p className="sub">Kolokasi yang natural untuk topik yang sering keluar. Pakai yang benar-benar cocok dengan ceritamu, jangan dipaksakan.</p>
        <Pills items={SPEAKING_VOCAB.topics.map((x) => x.name)} value={cur} onChange={setCur} label="Topik" size="sm" />
        <Table head={['Frasa', 'Contoh dalam jawaban']} rows={t.items as [string, string][]} />
      </section>
      <section className="stack">
        <h2 className="h-sec">Jangan ulang kata penguji</h2>
        <p className="sub">Parafrase pertanyaan di kalimat pertama jawaban. Ini cara termudah menunjukkan Lexical Resource.</p>
        <Table head={['Penguji bertanya', 'Kamu menjawab']} rows={SPEAKING_VOCAB.paraphrase.map((r) => [r.q, r.a])} />
      </section>
      <section className="stack">
        <h2 className="h-sec">Naikkan kata yang terlalu umum</h2>
        <Table head={['Kata umum', 'Alternatif (pilih yang paling tepat)']} rows={SPEAKING_VOCAB.upgrades as [string, string][]} />
      </section>
      <section className="stack">
        <h2 className="h-sec">Discourse marker lisan</h2>
        <p className="sub">Penanda alur yang terdengar natural saat bicara. Variasikan supaya tidak and then terus.</p>
        <div className="grid">
          {SPEAKING_VOCAB.markers.map((m) => (
            <div className="card" key={m.g}><p className="group-title">{m.g}</p><Chips items={m.w} /></div>
          ))}
        </div>
      </section>
    </div>
  );
}

const LEVELS = [9, 8, 7, 6, 5] as const, TARGETS = [6, 7, 8];

export function SpeakingBands() {
  const [target, setTarget] = usePersisted('sp-target', 7, (v) => TARGETS.includes(v));
  const upKey = `${target - 1}→${target}`;
  return (
    <div className="stack-lg">
      <ul className="tips narrow">{SPEAKING_BAND_NOTES.map((n) => <li key={n}>{n}</li>)}</ul>
      <div className="card">
        <p className="label">Target band</p>
        <Pills items={TARGETS.map((t) => 'Band ' + t)} value={TARGETS.indexOf(target)} onChange={(i) => setTarget(TARGETS[i])} label="Target band" size="sm" />
        <p className="meta">Baris band {target} disorot di tiap kriteria, beserta cara naik dari band {target - 1}.</p>
      </div>
      <div className="bands">
        {SPEAKING_BANDS.map((b) => {
          const bands = b.bands as Record<number, string>, up = b.up as Record<string, string>;
          return (
            <article className="card crit" key={b.id}>
              <p className="label">25% · {b.short}</p>
              <h3>{b.name}</h3>
              <div className="blist">
                {LEVELS.map((l) => (
                  <div className={'brow' + (l === target ? ' on' : '')} key={l}><b>{l}</b><p>{bands[l]}</p></div>
                ))}
              </div>
              <div className="up"><p className="label">Naik {upKey}</p><p>{up[upKey] || ''}</p></div>
            </article>
          );
        })}
      </div>
      <p className="meta">Sumber resmi: <a href={SPEAKING_BAND_SOURCE.u} target="_blank" rel="noopener noreferrer">{SPEAKING_BAND_SOURCE.t}</a>. Baca versi aslinya sebelum tes.</p>
    </div>
  );
}
