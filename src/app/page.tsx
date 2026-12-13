import Link from 'next/link';
import { Tips } from '@/components/Slots';

const DAY = [
  { k: 's1', name: 'Listening', meta: '30 mnt · 40 soal', flex: 30 },
  { k: 's2', name: 'Reading', meta: '60 mnt · 40 soal', flex: 60 },
  { k: 's3', name: 'Writing', meta: '60 mnt · 2 tugas', flex: 60 },
  { k: 's4', name: 'Speaking', meta: '11–14 mnt · 3 bagian', flex: 14 }
];

const SKILLS = [
  { n: 1, name: 'Writing', href: '/writing', d: 'Task 1 (≥150 kata, ±20 mnt) dan Task 2 (≥250 kata, ±40 mnt). Task 2 bobotnya dua kali Task 1.' },
  { n: 2, name: 'Speaking', href: '/speaking', d: 'Part 1 perkenalan, Part 2 kartu topik (1 mnt siap, 1–2 mnt bicara), Part 3 diskusi abstrak. Ada bank soal, mock test, grammar lisan, kosakata, dan kriteria per band.' },
  { n: 3, name: 'Reading', href: '/reading', d: '3 teks, 40 soal, 60 menit tanpa waktu tambahan untuk memindahkan jawaban.' },
  { n: 4, name: 'Listening', href: '/listening', d: '4 bagian, audio diputar sekali. Versi kertas memberi 10 menit untuk menyalin jawaban.' }
];

const RULES = [
  ['Ejaan dihitung', 'Di Listening dan Reading, jawaban salah eja atau salah bentuk jamak dianggap salah.'],
  ['Patuhi batas kata', '“No more than two words” berarti tiga kata sudah salah, walau isinya benar.'],
  ['Jangan kosongkan jawaban', 'Tidak ada pengurangan untuk jawaban salah. Tebak jika waktu habis.'],
  ['Kata minimum Writing', 'Di bawah 150 atau 250 kata dikenai penalti pada kriteria pertama.'],
  ['Jangan menghafal di Speaking', 'Jawaban hafalan terdengar datar dan bisa dikenali penguji. Hafalkan kerangka, bukan kalimat utuh.']
];

export default function Home() {
  return (
    <>
      <header className="hero wrap">
        <p className="kicker">Catatan pribadi · IELTS Academic</p>
        <h1 className="hero-title">Catatan <span className="hl">IELTS</span></h1>
        <p className="lede">Kerangka, template, dan contoh latihan yang ditulis ulang dari strategi sumber-sumber rujukan. Dibuka sebelum latihan atau sehari sebelum tes.</p>
      </header>

      <div className="wrap stack-xl">
        <section className="stack">
          <h2 className="h-sec">Satu hari tes</h2>
          <p className="sub">Listening, Reading, dan Writing berurutan dalam satu sesi. Speaking dijadwalkan terpisah. Lebar blok di bawah mengikuti lama waktunya.</p>
          <div className="card">
            <div className="daybar" role="img" aria-label="Listening 30 menit, Reading 60 menit, Writing 60 menit, Speaking 11 sampai 14 menit">
              {DAY.map((d) => <span key={d.k} className={'seg ' + d.k} style={{ flex: d.flex }} />)}
            </div>
            <ul className="legend">
              {DAY.map((d) => <li key={d.k}><i className={d.k} /><div><b>{d.name}</b><span>{d.meta}</span></div></li>)}
            </ul>
          </div>
          <div className="grid">
            {SKILLS.map((s) => (
              <Link key={s.n} href={s.href} className="card skill">
                <p className="label">Skill {s.n}</p>
                <h3>{s.name}</h3>
                <p>{s.d}</p>
                <span className="more">Buka catatan {s.name} →</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="stack">
          <h2 className="h-sec">Cara skor dihitung</h2>
          <div className="grid wide">
            <div className="card">
              <h3>Band 0–9, kelipatan 0.5</h3>
              <p>Listening dan Reading dinilai dari jumlah jawaban benar (1 benar = 1 poin), lalu dikonversi ke band. Writing dan Speaking dinilai berdasarkan empat kriteria yang bobotnya sama, masing-masing 25%.</p>
              <p>Skor keseluruhan adalah rata-rata empat skill. Rata-rata yang berakhir <span className="hl">.25</span> dibulatkan naik ke .5, dan yang berakhir <span className="hl">.75</span> dibulatkan naik ke bilangan bulat berikutnya.</p>
            </div>
            <div className="card">
              <h3>Contoh pembulatan</h3>
              <div className="scroll">
                <table className="tbl compact">
                  <thead><tr><th>L · R · W · S</th><th>Rata-rata</th><th>Overall</th></tr></thead>
                  <tbody>
                    <tr><td>7.0 · 6.5 · 6.0 · 6.5</td><td>6.50</td><td><b>6.5</b></td></tr>
                    <tr><td>7.0 · 6.5 · 6.0 · 6.0</td><td>6.375</td><td><b>6.5</b></td></tr>
                    <tr><td>7.0 · 7.0 · 6.5 · 6.5</td><td>6.75</td><td><b>7.0</b></td></tr>
                    <tr><td>6.5 · 6.0 · 6.0 · 6.0</td><td>6.125</td><td><b>6.0</b></td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        <section className="stack">
          <h2 className="h-sec">Academic atau General Training</h2>
          <p className="sub">Listening dan Speaking sama untuk keduanya. Yang berbeda adalah Reading dan Writing.</p>
          <div className="grid wide">
            <div className="card">
              <h3>Academic</h3>
              <Tips items={['Reading: tiga teks akademik, gaya jurnal atau majalah ilmiah.', 'Writing Task 1: mendeskripsikan grafik, tabel, peta, atau proses.']} />
            </div>
            <div className="card">
              <h3>General Training</h3>
              <Tips items={['Reading: teks sehari-hari, pekerjaan, dan bacaan umum.', 'Writing Task 1: surat (formal, semi-formal, atau informal).']} />
            </div>
          </div>
        </section>

        <section className="stack">
          <h2 className="h-sec">Lima aturan yang sering menyelamatkan skor</h2>
          <ol className="rules">
            {RULES.map((r, i) => (
              <li key={r[0]}><span className="rule-n">{String(i + 1).padStart(2, '0')}</span><div><h3>{r[0]}</h3><p>{r[1]}</p></div></li>
            ))}
          </ol>
        </section>

        <p className="foot">Format di atas adalah yang umum berlaku. Sebelum mendaftar, cek ielts.org atau penyelenggara tes untuk detail terbaru.</p>
      </div>
    </>
  );
}
