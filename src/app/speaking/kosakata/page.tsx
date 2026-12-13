import type { Metadata } from 'next';
import { PageHead } from '@/components/Slots';
import { SpeakingVocab } from '@/components/speaking/Language';

export const metadata: Metadata = { title: 'Kosakata Speaking' };

export default function Page() {
  return (
    <div className="stack-lg">
      <PageHead kicker="Speaking" title="Kosakata" />
      <SpeakingVocab />
    </div>
  );
}
