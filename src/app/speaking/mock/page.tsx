import type { Metadata } from 'next';
import { PageHead } from '@/components/Slots';
import { MockTest } from '@/components/speaking/MockTest';

export const metadata: Metadata = { title: 'Mock test Speaking' };

export default function Page() {
  return (
    <div className="stack-lg">
      <PageHead kicker="Speaking" title="Mock test" sub="Simulasi tiga part berturut-turut dengan soal acak. Di akhir ada ringkasan waktu tiap jawaban dan checklist untuk menilai rekamanmu." />
      <MockTest />
    </div>
  );
}
