import type { Metadata } from 'next';
import { PageHead } from '@/components/Slots';
import { SpeakingBands } from '@/components/speaking/Language';

export const metadata: Metadata = { title: 'Kriteria & band Speaking' };

export default function Page() {
  return (
    <div className="stack-lg">
      <PageHead kicker="Speaking" title="Kriteria & band" sub="Empat kriteria dengan bobot sama. Deskripsi di bawah adalah parafrase bebas dari band descriptors resmi, supaya beda antar band lebih mudah dilihat." />
      <SpeakingBands />
    </div>
  );
}
