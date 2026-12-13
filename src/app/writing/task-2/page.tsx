import type { Metadata } from 'next';
import { PageHead } from '@/components/Slots';
import { Task2 } from '@/components/Task2';
import { WRITING_REFS } from '@/content/writing-task2';

export const metadata: Metadata = { title: 'Writing Task 2' };

export default function WritingTask2() {
  return (
    <div className="stack-lg">
      <PageHead kicker="Writing" title="Task 2 · Esai" sub="Pilih jenis soal, lalu buka tahapnya satu per satu: contoh soal, berpikir, menulis, dan esai contoh. Waktu kerja 40 menit." />
      <div>
        <div className="timebar" role="img" aria-label="5 menit berpikir, 30 menit menulis, 5 menit memeriksa">
          <span className="s1" style={{ flex: 5 }} /><span className="s2" style={{ flex: 30 }} /><span className="s3" style={{ flex: 5 }} />
        </div>
        <div className="tleg"><span>5 mnt · tahap 1 berpikir</span><span>30 mnt · tahap 2 menulis</span><span>5 mnt · memeriksa</span></div>
      </div>
      <details className="refs">
        <summary>Esai dan panduan resmi untuk dibandingkan</summary>
        <div className="in">
          <p className="sub">Esai resmi berhak cipta, jadi tidak disalin ke sini. Baca langsung di sumbernya lalu bandingkan strukturnya dengan esai di halaman ini.</p>
          <ul className="reflist">
            {WRITING_REFS.map((r) => (
              <li key={r.t}>
                {r.u ? <a href={r.u} target="_blank" rel="noopener noreferrer">{r.t}</a> : <b>{r.t}</b>}
                <p>{r.n}</p>
              </li>
            ))}
          </ul>
        </div>
      </details>
      <Task2 />
    </div>
  );
}
