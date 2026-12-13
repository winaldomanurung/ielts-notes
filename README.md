# Catatan IELTS

Catatan belajar IELTS Academic pribadi. Dibangun dengan Next.js (App Router) dan siap di-deploy ke Vercel. Tanpa database: semua konten ada di file TypeScript di `src/content/`.

## Menjalankan

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # cek build sebelum push
```

## Deploy ke Vercel

1. Buka vercel.com → **Add New… → Project** → impor repo `winaldomanurung/ielts-notes`.
2. Framework terdeteksi otomatis sebagai Next.js. Tidak perlu environment variable.
3. Klik **Deploy**. Setiap push ke `main` akan di-deploy ulang otomatis.

## Struktur

```
src/
  app/                      halaman (satu folder = satu URL)
    page.tsx                /                 Ringkasan
    writing/                /writing          Task 1, /task-2, /kriteria
    structure/              /structure        kalimat kompleks (khusus Writing)
    speaking/               /speaking         Part 1, /part-2, /part-3, /bank, /mock, /grammar, /kosakata, /band
    reading/                /reading          strategi, /latihan
    listening/              /listening        format, /latihan
    sumber/                 /sumber           rujukan
    globals.css             semua gaya
  content/                  SEMUA KONTEN ada di sini
    writing-task2.ts        Writing Task 2: contoh soal, framework berpikir, template menulis, esai contoh
    structure.ts            tab Structure: kalimat kompleks yang dibedah jadi kerangka
    speaking-bank.ts        bank soal Part 1 (per topik) dan Part 2 + Part 3 (per kartu)
    speaking-language.ts    grammar lisan, gaya tulis vs ucap, kesalahan umum, kosakata
    speaking-band.ts        kriteria Speaking per band 5–9 dan checklist rekaman
    practice.ts             latihan mini Reading (teks + kuis) dan Listening (dialog + kuis)
  components/               komponen interaktif (kuis, timer, mock test, dll.)
```

Konten statis yang pendek (misalnya kartu strategi Reading atau template Task 1) ada langsung di `page.tsx` halaman masing-masing.

## Menambah esai Task 2

Buka `src/content/writing-task2.ts`, cari jenis soalnya (`opinion`, `discussion`, `problem`, `advdis`, `twopart`), lalu tambahkan objek baru di array `essays`:

```ts
{
  q: 'Pertanyaan esai',
  plan: ['Hasil tahap 1: posisi', 'Alasan 1', 'Alasan 2', 'Konsesi'],
  paras: [
    { r: 'Intro', t: '...' },
    { r: 'Body 1', t: '...' },
    { r: 'Body 2', t: '...' },
    { r: 'Penutup', t: '...' }
  ],
  why: ['Catatan 1', 'Catatan 2']
}
```

Jumlah kata dihitung otomatis. Saat ini ada 5 esai per jenis soal (25 total). Tombol esai di halaman mengikuti jumlah objek di `essays`.

## Template Menulis

Tahap "2 · Menulis" memakai skrip baku per kalimat (Intro 2–3 kalimat, tiap Body 5 kalimat, Penutup 2 kalimat). Ubah di array `writing` pada tiap jenis soal; bagian `{{...}}` tampil sebagai slot isian.

## Menambah kalimat Structure

Buka `src/content/structure.ts`, tambahkan objek di array `items` pada grup yang sesuai. `k(teks, [alternatif], label)` untuk bagian kerangka yang tetap, `c(label, teks)` untuk isi yang diganti dengan idemu.

## Menambah soal Speaking

Buka `src/content/speaking-bank.ts`.

- Topik Part 1: tambahkan `{ id, name, qs: [...] }` di array `p1`. Beri `intro: true` kalau topik itu pembuka (work, studies, home); mock test selalu memulai dari salah satu topik pembuka.
- Cue card: tambahkan objek di array `p2`:

```ts
{
  id: 'slug', cat: 'Orang / Tempat / Benda / Kejadian / Kegiatan / Rencana',
  title: 'Describe ...',
  bullets: ['poin 1', 'poin 2', 'poin 3', 'and explain ...'],
  round: 'Pertanyaan penutup singkat setelah 2 menit',
  p3: { topic: 'Nama topik diskusi', qs: ['Pertanyaan Part 3', '...'] }
}
```

Mock test memakai 1 topik pembuka + 2 topik lain di Part 1, 1 cue card acak, lalu 5 pertanyaan Part 3 dari kartu itu.

## Catatan

Semua esai dan kerangka di repositori ini ditulis sendiri untuk belajar. Esai contoh ditulis mengacu pada deskriptor Band 9, tetapi bukan penilaian resmi. Esai resmi dari IELTS.org, British Council, IDP, dan Cambridge berhak cipta, jadi hanya ditautkan.

Versi lama (satu file `index.html` untuk GitHub Pages) masih ada di riwayat git sebelum migrasi ke Next.js.
