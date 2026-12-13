import type { Metadata } from 'next';
import { PageHead } from '@/components/Slots';

export const metadata: Metadata = { title: 'Sumber' };

const SRC = [
  { t: 'IELTS.org', b: 'Resmi', d: 'Format tes, deskripsi band, contoh soal, dan informasi pendaftaran terbaru.', u: 'https://ielts.org', l: 'ielts.org' },
  { t: 'British Council IELTS', b: 'Resmi', d: 'Informasi tes dan materi persiapan gratis dari salah satu penyelenggara resmi.', u: 'https://takeielts.britishcouncil.org', l: 'takeielts.britishcouncil.org' },
  { t: 'IDP IELTS', b: 'Resmi', d: 'Penyelenggara resmi lain. Berguna untuk jadwal tes dan materi latihan.', u: 'https://ielts.idp.com', l: 'ielts.idp.com' },
  { t: 'IELTS Liz', b: 'Strategi', d: 'Pelajaran gratis dan contoh jawaban, terutama kuat untuk Writing dan Speaking.', u: 'https://ieltsliz.com', l: 'ieltsliz.com' },
  { t: 'IELTS Advantage', b: 'Strategi', d: 'Pelajaran terstruktur per tipe soal, termasuk kerangka esai dan deskripsi grafik.', u: 'https://www.ieltsadvantage.com', l: 'ieltsadvantage.com' },
  { t: 'Magoosh IELTS', b: 'Strategi', d: 'Blog berisi strategi tiap skill, kosakata, dan rencana belajar.', u: 'https://magoosh.com/ielts/', l: 'magoosh.com/ielts' },
  { t: 'Cambridge IELTS (buku)', b: 'Latihan', d: 'Seri buku tes asli dari tahun-tahun sebelumnya. Cocok untuk latihan dengan waktu penuh. Dibeli sendiri, tidak disalin ke halaman ini.' }
];

export default function Sumber() {
  return (
    <div className="wrap section-solo stack-lg" data-skill="sumber">
      <PageHead kicker="Sumber" title="Rujukan" sub="Catatan di halaman ini adalah ringkasan dengan kata-kata sendiri. Untuk tulisan lengkap dan latihan resmi, buka sumber aslinya. Tautan mengarah ke beranda, jadi cari topiknya di situs masing-masing." />
      <div className="grid wide">
        {SRC.map((s) => (
          <div className="card src" key={s.t}>
            <h3>{s.t}</h3><span className="badge">{s.b}</span>
            <p>{s.d}</p>
            {s.u && <a href={s.u} target="_blank" rel="noopener noreferrer">{s.l}</a>}
          </div>
        ))}
      </div>
    </div>
  );
}
