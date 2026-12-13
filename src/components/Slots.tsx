import { Fragment } from 'react';

/** Ubah {{isi}} menjadi slot isian bergaris putus-putus. */
export function Slots({ text }: { text: string }) {
  const parts = text.split(/\{\{(.+?)\}\}/g);
  return (
    <>
      {parts.map((p, i) => (i % 2 ? <span key={i} className="slot">{p}</span> : <Fragment key={i}>{p}</Fragment>))}
    </>
  );
}

/** Kartu template dengan label di atas. */
export function Tpl({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="tpl">
      <p className="tpl-label">{label}</p>
      <div className="tpl-body">{children}</div>
    </div>
  );
}

export function Chips({ items }: { items: string[] }) {
  return <div className="chips">{items.map((c, i) => <span key={i} className="chip">{c}</span>)}</div>;
}

export function Tips({ items }: { items: React.ReactNode[] }) {
  return <ul className="tips">{items.map((c, i) => <li key={i}>{c}</li>)}</ul>;
}

export function PageHead({ kicker, title, sub }: { kicker?: string; title: React.ReactNode; sub?: React.ReactNode }) {
  return (
    <header className="page-head">
      {kicker && <p className="kicker">{kicker}</p>}
      <h1 className="page-title">{title}</h1>
      {sub && <p className="sub">{sub}</p>}
    </header>
  );
}
