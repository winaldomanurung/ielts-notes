import Link from 'next/link';
import { Tips } from '@/components/Slots';
import { SECTIONS } from '@/lib/nav';

const DAY = [
  { k: 'listening', name: 'Listening', meta: '30 mnt · 40 soal', flex: 30 },
  { k: 'reading', name: 'Reading', meta: '60 mnt · 40 soal', flex: 60 },
  { k: 'writing', name: 'Writing', meta: '60 mnt · 2 tugas', flex: 60 },
  { k: 'speaking', name: 'Speaking', meta: '11–14 mnt · 3 bagian', flex: 14 }
];

const SKILLS = [
  { n: 1, key: 'writing', name: 'Writing', href: '/writing', d: 'Task 1 (≥150 kata, ±20 mnt) dan Task 2 (≥250 kata, ±40 mnt). Task 2 bobotnya dua kali Task 1.' },
  { n: 2, key: 'speaking', name: 'Speaking', href: '/speaking', d: 'Part 1 perkenalan, Part 2 kartu topik (1 mnt siap, 1–2 mnt bicara), Part 3 diskusi abstrak. Ada bank soal, mock test, grammar lisan, kosakata, dan kriteria per band.' },
  { n: 3, key: 'reading', name: 'Reading', href: '/reading', d: '3 teks, 40 soal, 60 menit tanpa waktu tambahan untuk memindahkan jawaban.' },
  { n: 4, key: 'listening', name: 'Listening', href: '/listening', d: '4 bagian, audio diputar sekali. Versi kertas memberi 10 menit untuk menyalin jawaban.' }
];

const RULES = [
  ['Ejaan dihitung', 'Di Listening dan Reading, jawaban salah eja atau salah bentuk jamak dianggap salah.'],
  ['Patuhi batas kata', '“No more than two words” berarti tiga kata sudah salah, walau isinya benar.'],
  ['Jangan kosongkan jawaban', 'Tidak ada pengurangan untuk jawaban salah. Tebak jika waktu habis.'],
  ['Kata minimum Writing', 'Di bawah 150 atau 250 kata dikenai penalti pada kriteria pertama.'],
  ['Jangan menghafal di Speaking', 'Jawaban hafalan terdengar datar dan bisa dikenali penguji. Hafalkan kerangka, bukan kalimat utuh.']
];

const icon = (k: string) => SECTIONS.find((s) => s.key === k)?.icon;

export default function Home() {
  return (
    <div data-skill="home">
      <header className="hero wrap">
        <div className="hero-copy">
          <p className="kicker">Catatan pribadi · IELTS Academic</p>
          <h1 className="hero-title">Catatan <span className="hero-pop">IELTS</span></h1>
          <p className="lede">Kerangka, template, dan contoh latihan yang ditulis ulang dari strategi sumber-sumber rujukan. Dibuka sebelum latihan atau sehari sebelum tes.</p>
          <div className="btnrow">
            <Link href="/speaking/mock" className="btn big">Coba mock Speaking</Link>
            <Link href="/writing/task-2" className="btn big ghost">Buka Task 2</Link>
          </div>
        </div>
        <div className="deck" role="list" aria-label="Pintasan per skill">
          <Link href="/writing" className="dcard" data-skill="writing" role="listitem">
            <span className="dcard-top"><i aria-hidden>✎</i>Writing<em>Task 1</em></span>
            <p className="dcard-body">Overall, <span className="slot">main trend A</span>, whereas <span className="slot">main trend B</span>.</p>
            <span className="dcard-foot">≥150 + ≥250 kata</span>
          </Link>
          <Link href="/speaking/part-2" className="dcard" data-skill="speaking" role="listitem">
            <span className="dcard-top"><i aria-hidden>❝</i>Speaking<em>Part 2</em></span>
            <p className="dcard-body">Describe a skill you learned that you find useful.</p>
            <span className="dcard-foot"><b>1:00</b> siap · <b>2:00</b> bicara</span>
          </Link>
          <Link href="/reading/latihan" className="dcard" data-skill="reading" role="listitem">
            <span className="dcard-top"><i aria-hidden>◫</i>Reading<em>Latihan</em></span>
            <p className="dcard-body dcard-chips"><span>True</span><span>False</span><span>Not Given</span></p>
            <span className="dcard-foot">3 teks · 40 soal · 60 mnt</span>
          </Link>
          <Link href="/listening/latihan" className="dcard" data-skill="listening" role="listitem">
            <span className="dcard-top"><i aria-hidden>♫</i>Listening<em>Bagian 1</em></span>
            <p className="dcard-body">Actually, it starts at <span className="slot">two thirty</span>.</p>
            <span className="dcard-foot">Audio diputar sekali</span>
          </Link>
        </div>
      </header>

      <div className="wrap stack-xl home-body">
        <section className="grid skills">
          {SKILLS.map((s) => (
            <Link key={s.n} href={s.href} className="tile" data-skill={s.key}>
              <span className="tile-icon" aria-hidden>{icon(s.key)}</span>
              <p className="label">Skill {s.n}</p>
              <h3>{s.name}</h3>
              <p className="tile-d">{s.d}</p>
              <span className="more">Buka catatan {s.name} →</span>
            </Link>
          ))}
        </section>

        <section className="stack">
          <h2 className="h-sec">Satu hari tes</h2>
          <p className="sub">Listening, Reading, dan Writing berurutan dalam satu sesi. Speaking dijadwalkan terpisah. Lebar blok di bawah mengikuti lama waktunya.</p>
          <div className="card">
            <div className="daybar" role="img" aria-label="Listening 30 menit, Reading 60 menit, Writing 60 menit, Speaking 11 sampai 14 menit">
              {DAY.map((d) => <span key={d.k} className="seg" data-skill={d.k} style={{ flex: d.flex }}><b>{d.name}</b></span>)}
            </div>
            <ul className="legend">
              {DAY.map((d) => <li key={d.k} data-skill={d.k}><i /><div><b>{d.name}</b><span>{d.meta}</span></div></li>)}
            </ul>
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
                    <tr><td>7.0 · 6.5 · 6.0 · 6.5</td><td>6.50</td><td><b className="pillnum">6.5</b></td></tr>
                    <tr><td>7.0 · 6.5 · 6.0 · 6.0</td><td>6.375</td><td><b className="pillnum">6.5</b></td></tr>
                    <tr><td>7.0 · 7.0 · 6.5 · 6.5</td><td>6.75</td><td><b className="pillnum">7.0</b></td></tr>
                    <tr><td>6.5 · 6.0 · 6.0 · 6.0</td><td>6.125</td><td><b className="pillnum">6.0</b></td></tr>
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
          <div className="rules">
            {RULES.map((r, i) => (
              <div className="rule" key={r[0]}><span className="rule-n">{i + 1}</span><h3>{r[0]}</h3><p>{r[1]}</p></div>
            ))}
          </div>
        </section>

        <p className="foot">Format di atas adalah yang umum berlaku. Sebelum mendaftar, cek ielts.org atau penyelenggara tes untuk detail terbaru.</p>
      </div>
    </div>
  );
}
