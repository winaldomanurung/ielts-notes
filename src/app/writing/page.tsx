import type { Metadata } from 'next';
import { Chips, PageHead, Slots, Tpl } from '@/components/Slots';

export const metadata: Metadata = { title: 'Writing Task 1' };

const FRAME = [
  { l: 'Intro', d: <>Parafrase soal dalam satu kalimat: apa yang ditampilkan, di mana, kapan.</>, w: 15, n: '≈25 kata' },
  { l: 'Overview', d: <>Dua gambaran terbesar tanpa angka rinci: tren utama, perbedaan terbesar, atau tahapan awal dan akhir. <span className="hl">Jangan dilewatkan.</span></>, w: 20, n: '≈35 kata' },
  { l: 'Detail 1', d: <>Kelompokkan data yang mirip, lalu sebut angka pembanding.</>, w: 32, n: '≈55 kata' },
  { l: 'Detail 2', d: <>Kelompok data kedua, dengan angka dan perbandingan.</>, w: 33, n: '≈55 kata' }
];

const TYPES = [
  ['Line graph', 'Perubahan dari waktu ke waktu', 'rise, fall, peak, fluctuate, level off'],
  ['Bar chart / table', 'Perbandingan antar kategori', 'the highest, whereas, compared with'],
  ['Pie chart', 'Proporsi dari keseluruhan', 'account for, make up, a quarter of'],
  ['Process', 'Urutan tahapan', 'passive voice, first, then, finally'],
  ['Map', 'Perubahan lokasi sebelum dan sesudah', 'to the north of, was replaced by, remained']
];

export default function WritingTask1() {
  return (
    <div className="stack-lg">
      <PageHead kicker="Writing" title="Task 1 · Academic" sub="Tugasnya melaporkan, bukan beropini. Lebar bar menunjukkan perkiraan porsi kata dari total ±170." />

      <div className="frame">
        {FRAME.map((f) => (
          <div className="fr" key={f.l}>
            <div className="fl">{f.l}</div>
            <div className="fd">
              <p>{f.d}</p>
              <div className="fbar"><b><i style={{ width: f.w + '%' }} /></b><span>{f.n}</span></div>
            </div>
          </div>
        ))}
      </div>

      <div className="stack-sm">
        <Tpl label="Intro"><Slots text="The {{line graph}} illustrates how {{subject}} changed in {{place}} between {{year}} and {{year}}." /></Tpl>
        <Tpl label="Overview"><Slots text="Overall, {{main trend A}}, whereas {{main trend B}}. {{Item X}} remained the most {{popular / expensive / common}} throughout the period." /></Tpl>
        <Tpl label="Detail"><Slots text="In {{year}}, {{item}} stood at {{figure}}, before climbing sharply to {{figure}} by {{year}}. By contrast, {{item}} fell gradually from {{figure}} to {{figure}}." /></Tpl>
      </div>

      <section className="stack">
        <h2 className="h-sec">Pilih gaya sesuai jenis data</h2>
        <div className="tcard">
          <table className="tbl">
            <thead><tr><th>Jenis</th><th>Fokus</th><th>Bahasa utama</th></tr></thead>
            <tbody>{TYPES.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <div className="grid wide">
        <div className="card">
          <p className="group-title">Naik dan turun</p>
          <Chips items={['rose / climbed / grew', 'fell / declined / dipped', 'remained stable', 'levelled off', 'peaked at', 'bottomed out at', 'fluctuated around']} />
          <p className="group-title">Besar kecilnya perubahan</p>
          <Chips items={['slight', 'moderate', 'sharp', 'dramatic', 'steady', 'gradual']} />
        </div>
        <div className="card">
          <p className="group-title">Mendekati angka</p>
          <Chips items={['approximately', 'roughly', 'just under', 'just over', 'nearly']} />
          <p className="group-title">Perbandingan dan proporsi</p>
          <Chips items={['whereas', 'in contrast', 'compared with', 'twice as high as', 'account for', 'make up']} />
        </div>
      </div>
    </div>
  );
}
