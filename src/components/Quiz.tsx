'use client';

import { Fragment, useState } from 'react';
import type { QuizItem, QuizChoice, QuizText } from '@/content/practice';

function norm(s: unknown) {
  return String(s == null ? '' : s).toLowerCase().replace(/\s+/g, ' ').trim().replace(/^£\s*/, '').replace(/\.+$/, '');
}

function QText({ t }: { t: string }) {
  const [a, b] = t.split('______');
  if (b === undefined) return <>{t}</>;
  return <>{a}<span className="blank">&nbsp;</span>{b}</>;
}

export function Quiz({ id, items }: { id: string; items: QuizItem[] }) {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);
  const qs = items.filter((it): it is QuizChoice | QuizText => !('h' in it));

  const result = (q: QuizChoice | QuizText, n: number) => {
    const given = answers[n] ?? '';
    const ok = 'o' in q ? given !== '' && Number(given) === q.a : q.a.some((a) => norm(a) === norm(given));
    return { ok, empty: norm(given) === '', ans: 'o' in q ? q.o[q.a] : q.a[0] };
  };
  const score = checked ? qs.filter((q, i) => result(q, i + 1).ok).length : 0;

  let n = 0;
  return (
    <div className="quiz">
      {items.map((it, idx) => {
        if ('h' in it) {
          return (
            <div className="qh" key={idx}>
              <h4>{it.h}</h4>
              <p>{it.d}</p>
              {it.list && <ul className="hlist">{it.list.map((l) => <li key={l[0]}><b>{l[0]}</b><span>{l[1]}</span></li>)}</ul>}
            </div>
          );
        }
        const num = ++n, qid = `${id}-q${num}`;
        const r = checked ? result(it, num) : null;
        return (
          <div className={'q' + (r ? (r.ok ? ' ok' : ' no') : '')} key={idx}>
            <div className="qn">{num}</div>
            <div>
              <p className="qt"><QText t={it.t} /></p>
              {'o' in it ? (
                <div className="opts" role="radiogroup" aria-label={`Soal ${num}`}>
                  {it.o.map((o, j) => (
                    <label className="opt" key={o} htmlFor={`${qid}-o${j}`}>
                      <input type="radio" id={`${qid}-o${j}`} name={qid} value={j}
                        checked={answers[num] === String(j)}
                        onChange={() => setAnswers({ ...answers, [num]: String(j) })} />
                      <span>{o}</span>
                    </label>
                  ))}
                </div>
              ) : (
                <input className="txt" type="text" autoComplete="off" autoCapitalize="off" spellCheck={false}
                  placeholder="Jawabanmu" aria-label={`Jawaban soal ${num}`}
                  value={answers[num] ?? ''} onChange={(e) => setAnswers({ ...answers, [num]: e.target.value })} />
              )}
              {r && (
                <p className="res">
                  <b>{r.ok ? 'Benar.' : r.empty ? 'Belum dijawab.' : 'Kurang tepat.'}</b>{' '}
                  {!r.ok && <Fragment>Jawaban: <span className="ans">{r.ans}</span>. </Fragment>}
                  {it.e}
                </p>
              )}
            </div>
          </div>
        );
      })}
      <div className="qbar">
        <button type="button" className="btn" onClick={() => setChecked(true)}>Periksa jawaban</button>
        <button type="button" className="btn ghost" onClick={() => { setAnswers({}); setChecked(false); }}>Ulangi</button>
        <span className="score" aria-live="polite">{checked ? `${score} dari ${qs.length} benar` : ''}</span>
      </div>
    </div>
  );
}
