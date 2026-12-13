import type { Metadata } from 'next';
import { Chips, PageHead, Tips } from '@/components/Slots';

export const metadata: Metadata = { title: 'Kriteria Writing' };

const CRIT = [
  ['Task Achievement / Response', 'Semua bagian soal terjawab. Task 1 punya overview; Task 2 punya posisi yang jelas dan contoh yang spesifik.'],
  ['Coherence & Cohesion', 'Satu ide utama per paragraf. Pakai this, these, such agar tidak mengulang kata benda.'],
  ['Lexical Resource', 'Sinonim yang akurat dan kolokasi yang tepat (make a decision, bukan do a decision). Periksa ejaan.'],
  ['Grammatical Range & Accuracy', 'Campur kalimat sederhana dan kompleks. Kontrol tense, artikel, dan kesesuaian subjek-kata kerja.']
];

export default function WritingKriteria() {
  return (
    <div className="stack-lg">
      <PageHead kicker="Writing" title="Empat kriteria" />
      <div className="grid">
        {CRIT.map((c) => (
          <div className="card" key={c[0]}><p className="label">25%</p><h3>{c[0]}</h3><p>{c[1]}</p></div>
        ))}
      </div>

      <section className="stack">
        <h2 className="h-sec">Penghubung yang wajar dipakai</h2>
        <div className="grid wide">
          <div className="card"><Chips items={['In addition', 'Furthermore', 'For instance', 'A case in point is', 'As a result', 'Consequently']} /></div>
          <div className="card"><Chips items={['However', 'In contrast', 'Nevertheless', 'Although', 'Admittedly', 'To sum up']} /></div>
        </div>
        <p className="sub">Tidak perlu penghubung di awal setiap kalimat. Penghubung berlebihan malah menurunkan Coherence and Cohesion.</p>
      </section>

      <section className="stack">
        <h2 className="h-sec">Cek lima menit terakhir</h2>
        <div className="card">
          <Tips items={[
            'Semua bagian soal sudah dijawab?',
            'Jumlah kata melewati batas minimum?',
            'Tidak ada singkatan seperti don’t atau it’s?',
            'Setiap paragraf punya satu ide dan satu contoh atau data?',
            'Subjek-kata kerja, artikel (a / the), dan tense sudah dibaca ulang?'
          ]} />
        </div>
      </section>
    </div>
  );
}
