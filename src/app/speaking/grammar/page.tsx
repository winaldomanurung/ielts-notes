import type { Metadata } from 'next';
import { PageHead } from '@/components/Slots';
import { SpeakingGrammar } from '@/components/speaking/Language';

export const metadata: Metadata = { title: 'Grammar lisan' };

export default function Page() {
  return (
    <div className="stack-lg">
      <PageHead kicker="Speaking" title="Grammar lisan" sub="Pola kalimat yang natural diucapkan, terpisah dari tab Structure yang khusus Writing. Tiap pola punya slot isian, contoh jawaban, dan catatan jebakan." />
      <SpeakingGrammar />
    </div>
  );
}
