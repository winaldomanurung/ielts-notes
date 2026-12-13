import type { Metadata } from 'next';
import { PageHead } from '@/components/Slots';

export const metadata: Metadata = { title: 'Reading' };

const TIPS = [
  ['Atur waktu', '±20 menit per teks. Teks ketiga biasanya paling sulit, jadi jangan habiskan waktu di dua teks pertama.'],
  ['Baca sekilas dulu', 'Judul dan kalimat pertama tiap paragraf, maksimal dua menit. Detail dicari setelah membaca soal.'],
  ['Cari kata kunci, bukan makna sama persis', 'Soal hampir selalu memparafrase teks. Cari angka, nama, dan kata yang sulit diganti.'],
  ['Jawaban berurutan', 'Kecuali matching headings dan matching information, jawaban muncul sesuai urutan teks.']
];

const TYPES = [
  ['True / False / Not Given', 'True: maknanya sama. False: bertentangan. Not Given: teks tidak menyebutkan. Pengetahuan sendiri tidak dipakai.'],
  ['Yes / No / Not Given', 'Sama, tetapi menilai pendapat penulis, bukan fakta.'],
  ['Matching headings', 'Baca judul dulu, cari ide utama paragraf. Satu judul biasanya pengecoh.'],
  ['Sentence / summary completion', 'Ambil kata persis dari teks. Cek batas kata dan tata bahasa kalimat.'],
  ['Multiple choice', 'Coret pilihan yang jelas salah dulu. Waspadai pilihan yang benar sebagian.'],
  ['Short answer', 'Jawab dengan kata dari teks, singkat, dan cocok dengan kata tanya.']
];

export default function Reading() {
  return (
    <div className="stack-lg">
      <PageHead kicker="Reading" title="Strategi umum" />
      <div className="grid">
        {TIPS.map((t) => <div className="card" key={t[0]}><h3>{t[0]}</h3><p>{t[1]}</p></div>)}
      </div>
      <section className="stack">
        <h2 className="h-sec">Tipe soal dan pegangan cepat</h2>
        <div className="tcard">
          <table className="tbl">
            <thead><tr><th>Tipe</th><th>Pegangan</th></tr></thead>
            <tbody>{TYPES.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
