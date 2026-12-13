import type { Metadata } from 'next';
import { PageHead } from '@/components/Slots';

export const metadata: Metadata = { title: 'Listening' };

const PARTS = [
  ['1', 'Percakapan dua orang, konteks sehari-hari (misalnya reservasi)', 'Form, note, atau table completion'],
  ['2', 'Monolog sehari-hari (pengumuman, tur)', 'Multiple choice, peta atau denah'],
  ['3', 'Diskusi hingga empat pembicara, konteks pendidikan', 'Multiple choice, matching'],
  ['4', 'Kuliah akademik, satu pembicara', 'Sentence atau summary completion']
];

const TIPS = [
  ['Pakai waktu preview', 'Garis bawahi kata kunci dan tebak jenis jawabannya: angka, nama, tempat, atau waktu.'],
  ['Waspadai koreksi diri', '“Actually”, “sorry, I mean”, “no wait”: jawaban yang dipakai biasanya yang terakhir.'],
  ['Jawaban berurutan', 'Urutan soal mengikuti urutan audio. Kalau terlewat satu, lepaskan dan lanjut ke soal berikutnya.'],
  ['Ejaan dan bentuk', 'Perhatikan jamak, batas kata, dan format angka. Nama yang dieja biasanya harus tepat per huruf.']
];

export default function Listening() {
  return (
    <div className="stack-lg">
      <PageHead kicker="Listening" title="Empat bagian, makin sulit" />
      <div className="tcard">
        <table className="tbl">
          <thead><tr><th>Bagian</th><th>Isi</th><th>Soal yang sering muncul</th></tr></thead>
          <tbody>{PARTS.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
        </table>
      </div>
      <div className="grid">
        {TIPS.map((t) => <div className="card" key={t[0]}><h3>{t[0]}</h3><p>{t[1]}</p></div>)}
      </div>
    </div>
  );
}
