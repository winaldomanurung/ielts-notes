'use client';

import { Fragment, useRef } from 'react';
import { STRUCTURE, type Part } from '@/content/structure';
import { Pills, scrollToEl, usePersisted } from '@/lib/ui';
import { Chips } from './Slots';

type Item = (typeof STRUCTURE)[number]['items'][number];

function split(t: string): [string, string] {
  const m = t.match(/^(.*?)([,.;:]*)$/);
  return m ? [m[1], m[2]] : [t, ''];
}

function join(parts: Part[], fn: (x: Part, i: number) => React.ReactNode) {
  return parts.map((x, i) => <Fragment key={i}>{i > 0 && ' '}{fn(x, i)}</Fragment>);
}

function Card({ it, n }: { it: Item; n: number }) {
  const p = it.p as Part[];
  return (
    <article className="scard">
      <header><span className="sn">{n}</span><h3>{it.fn}</h3></header>
      <p className="use">{it.use}</p>
      <div className="sform">
        {join(p, (x) => { const s = split(x.t); return x.k ? <><b>{s[0]}</b>{s[1]}</> : <>[{x.l}]{s[1]}</>; })}
      </div>
      <p className="sent">{join(p, (x) => <span className={x.k ? 'sk' : 'sc'}>{x.t}</span>)}</p>
      <div className="dis">
        <div className="dh"><span>Bagian</span><span>Teks di contoh</span><span>Bisa diganti dengan</span></div>
        {p.map((x, i) => (
          <div className="dr" key={i}>
            <div className="dl">{x.l}</div>
            <div className="dt"><span className={x.k ? 'sk' : 'sc'}>{x.t}</span></div>
            <div className="da">
              {x.k && x.a && x.a.length ? <Chips items={x.a} /> : <span className="dim">{x.k ? 'tetap' : 'ganti dengan idemu'}</span>}
            </div>
          </div>
        ))}
      </div>
      <div className="tpl">
        <p className="tpl-label">Template siap pakai</p>
        <p className="tpl-body">
          {join(p, (x) => { const s = split(x.t); return x.k ? x.t : <><span className="slot">{x.l}</span>{s[1]}</>; })}
        </p>
      </div>
      <p className="note"><b>Catatan:</b> {it.n}</p>
      <p className="note"><b>Variasi:</b> {it.ex2}</p>
    </article>
  );
}

export function StructureExplorer() {
  const [cur, setCur] = usePersisted('str', 0, (v) => typeof v === 'number' && v >= 0 && v < STRUCTURE.length);
  const root = useRef<HTMLDivElement>(null);
  const g = STRUCTURE[cur];
  return (
    <div className="stack-lg" ref={root}>
      <Pills items={STRUCTURE.map((x) => x.name)} value={cur} label="Fungsi kalimat"
        onChange={(i) => { setCur(i); scrollToEl(root.current); }} />
      <div>
        <h2 className="gname">{g.name} <span>{g.items.length} kalimat</span></h2>
        <p className="sub">{g.about}</p>
      </div>
      <div className="stack">{g.items.map((it, i) => <Card key={it.fn} it={it} n={i + 1} />)}</div>
      <div>
        <h3 className="group-title">Kosakata pengganti untuk fungsi ini</h3>
        <Chips items={g.lex} />
      </div>
    </div>
  );
}
