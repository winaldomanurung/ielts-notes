import type { Metadata } from 'next';
import { PageHead } from '@/components/Slots';
import { Quiz } from '@/components/Quiz';
import { ListeningPlayer } from '@/components/ListeningPlayer';
import { LISTENING_QUIZ } from '@/content/practice';

export const metadata: Metadata = { title: 'Latihan Listening' };

export default function ListeningPractice() {
  return (
    <div className="stack-lg">
      <PageHead kicker="Listening" title="Latihan mini · Bagian 1" sub="Dialog di bawah ditulis sendiri. Suaranya dari pembaca teks di browser, jadi aksennya tidak sama dengan tes asli. Di tes asli audio hanya diputar sekali." />
      <ListeningPlayer />
      <Quiz id="lq" items={LISTENING_QUIZ} />
    </div>
  );
}
