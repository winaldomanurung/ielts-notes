/*
  Latihan mini Reading dan Listening. Teks, dialog, dan soal ditulis sendiri untuk melatih format,
  bukan salinan soal resmi.

  Item kuis:
    { h, d, list? }        = judul kelompok soal (list = daftar pilihan, misalnya heading i–iv)
    { t, o, a, e }         = pilihan ganda; a = indeks jawaban di o
    { t, a: [...], e }     = isian; a = semua jawaban yang diterima
  ______ di teks soal tampil sebagai garis isian.
*/

export type QuizHead = { h: string; d: string; list?: [string, string][] };
export type QuizChoice = { t: string; o: string[]; a: number; e: string };
export type QuizText = { t: string; a: string[]; e: string };
export type QuizItem = QuizHead | QuizChoice | QuizText;

const TFNG = ['True', 'False', 'Not Given'];
const HD = ['i', 'ii', 'iii', 'iv'];

export const READING_PASSAGE = {
  title: 'Rooftop Farming in Dense Cities',
  paras: [
    ['A', 'As city populations grow, space for traditional agriculture has all but disappeared. In response, a number of urban planners have begun to look upward. Rooftop farms, which grow vegetables on the flat tops of office blocks and apartment buildings, first appeared in small numbers in the 1990s, but their number has risen sharply over the past decade.'],
    ['B', 'Supporters point to several benefits. Food grown on a roof travels only a few metres to reach customers, which cuts the fuel used in transport. A layer of soil and plants also acts as insulation, keeping the building cooler in summer and reducing the need for air conditioning. Moreover, rainwater that would otherwise run into drains is absorbed by the plants.'],
    ['C', 'Critics, however, note that rooftop farming is not suited to every building. Older structures often cannot bear the weight of wet soil, and installing a farm can cost far more than planting on ordinary farmland. A 2019 survey of one city found that fewer than a third of the farms studied made a profit, although many were run by community groups whose main aim was education rather than income.']
  ] as [string, string][]
};

export const READING_QUIZ: QuizItem[] = [
  { h: 'Soal 1–3 · True / False / Not Given', d: 'True jika sesuai teks, False jika bertentangan, Not Given jika teks tidak menyebutkannya.' },
  { t: 'Rooftop farms first appeared in cities in the 1990s.', o: TFNG, a: 0,
    e: 'Paragraf A menyebut rooftop farm pertama muncul dalam jumlah kecil pada 1990-an, jadi True.' },
  { t: 'Rooftop farms are more common in Asian cities than in European ones.', o: TFNG, a: 2,
    e: 'Teks tidak membandingkan wilayah mana pun. Tidak ada informasi berarti Not Given, jangan pakai pengetahuan sendiri.' },
  { t: 'More than half of the farms in the 2019 survey made a profit.', o: TFNG, a: 1,
    e: 'Paragraf C: kurang dari sepertiga yang untung. Itu bertentangan dengan pernyataan, jadi False.' },

  { h: 'Soal 4–5 · Sentence completion', d: 'Lengkapi kalimat dengan SATU kata dari teks.' },
  { t: 'Food grown on a roof reaches customers after travelling only a few ______.', a: ['metres', 'meters'],
    e: 'Paragraf B: “only a few metres”. Ejaan British dan US sama-sama diterima di tes.' },
  { t: 'Plants on the roof absorb ______ that would otherwise run into the drains.', a: ['rainwater'],
    e: 'Paragraf B memakai passive (“is absorbed by the plants”), sedangkan soal memakai active. Kata bendanya tetap rainwater, satu kata.' },

  { h: 'Soal 6–8 · Matching headings', d: 'Pilih judul yang paling cocok untuk tiap paragraf. Satu judul tidak dipakai.',
    list: [['i', 'Hidden costs and practical limits'], ['ii', 'A growing response to limited space'], ['iii', 'Benefits for food, buildings and water'], ['iv', 'Why farmers left the countryside']] },
  { t: 'Paragraph A', o: HD, a: 1,
    e: 'Judul ii: ruang pertanian hilang dan perencana kota mulai “looking upward”. Judul iv pengecoh karena paragraf tidak membahas alasan petani meninggalkan desa.' },
  { t: 'Paragraph B', o: HD, a: 2,
    e: 'Judul iii: transportasi lebih hemat, bangunan lebih sejuk, air hujan terserap.' },
  { t: 'Paragraph C', o: HD, a: 0,
    e: 'Judul i: struktur lama tidak kuat menahan tanah basah dan biaya pemasangan tinggi.' }
];

/* w = pembicara (R = receptionist, C = caller), x = teks transkrip, s = teks untuk suara jika berbeda */
export type DialogLine = { w: 'R' | 'C'; x: string; s?: string };

export const LISTENING_DIALOG: DialogLine[] = [
  { w: 'R', x: 'Good morning, Harbour Street Community Centre, how can I help?' },
  { w: 'C', x: 'Hi, I’d like to join the pottery workshop, please.' },
  { w: 'R', x: 'Of course. It runs on Saturdays. Would you prefer the morning or the afternoon session?' },
  { w: 'C', x: 'The afternoon, please. That’s at two o’clock, isn’t it?' },
  { w: 'R', x: 'Actually, it starts at two thirty.' },
  { w: 'C', x: 'Oh, two thirty is fine for me.' },
  { w: 'R', x: 'Lovely. Can I take your surname?' },
  { w: 'C', x: 'Yes, it’s Hartley. That’s H-A-R-T-L-E-Y.', s: 'Yes, it’s Hartley. That’s H, A, R, T, L, E, Y.' },
  { w: 'R', x: 'Thank you, Ms Hartley. The fee is usually forty pounds, but as a first-time student you only pay thirty-five.' },
  { w: 'C', x: 'That’s great. Do I need to bring anything?' },
  { w: 'R', x: 'Just an apron. And please arrive a few minutes early, because the studio is on the second floor.' }
];

export const LISTENING_QUIZ: QuizItem[] = [
  { h: 'Booking form · Pottery workshop', d: 'Lengkapi dengan SATU kata dan/atau SATU angka.' },
  { t: 'Day of workshop: ______', a: ['saturday', 'saturdays'], e: 'Receptionist menyebut “It runs on Saturdays”.' },
  { t: 'Start time: ______', a: ['2.30', '2:30', '2.30pm', '2:30pm', '14.30', '14:30', '230', 'two thirty', 'half past two'],
    e: 'Pengecoh: penelepon menyebut two o’clock, lalu dikoreksi menjadi two thirty. Ambil jawaban akhir.' },
  { t: 'Surname: ______', a: ['hartley'], e: 'Dieja H-A-R-T-L-E-Y. Ejaan harus tepat.' },
  { t: 'Fee: £ ______', a: ['35', 'thirty-five', 'thirty five', 'thirtyfive'],
    e: 'Pengecoh: biasanya forty pounds, tetapi siswa baru membayar thirty-five.' },
  { t: 'Item to bring: ______', a: ['apron', 'an apron'], e: '“Just an apron.”' },
  { t: 'The studio is on the ______ floor.', a: ['second', '2nd'], e: '“…the studio is on the second floor.”' }
];
