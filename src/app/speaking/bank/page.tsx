import type { Metadata } from 'next';
import { PageHead } from '@/components/Slots';
import { SpeakingBank } from '@/components/speaking/SpeakingBank';

export const metadata: Metadata = { title: 'Bank soal Speaking' };

export default function Page() {
  return (
    <div className="stack-lg">
      <PageHead kicker="Speaking" title="Bank soal" sub="Latih satu soal acak dengan timer, atau buka semua soal per topik dan per kartu. Part 3 di setiap kartu nyambung dengan topik kartunya, seperti di tes asli." />
      <SpeakingBank />
    </div>
  );
}
