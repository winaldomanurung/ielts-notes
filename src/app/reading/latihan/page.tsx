import type { Metadata } from 'next';
import { PageHead } from '@/components/Slots';
import { Quiz } from '@/components/Quiz';
import { READING_PASSAGE, READING_QUIZ } from '@/content/practice';

export const metadata: Metadata = { title: 'Latihan Reading' };

export default function ReadingPractice() {
  return (
    <div className="stack-lg">
      <PageHead kicker="Reading" title="Latihan mini" sub="Teks dan soal di bawah ditulis sendiri untuk melatih format, bukan salinan soal resmi. Untuk latihan waktu penuh, pakai tes resmi atau buku Cambridge IELTS." />
      <div className="split">
        <div className="paper passage">
          <p className="label">Reading Passage · {READING_PASSAGE.title}</p>
          {READING_PASSAGE.paras.map(([l, t]) => <p key={l}><span className="pl">{l}</span>{t}</p>)}
        </div>
        <Quiz id="rq" items={READING_QUIZ} />
      </div>
    </div>
  );
}
