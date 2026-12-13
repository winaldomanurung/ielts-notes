import type { Metadata } from 'next';
import { PageHead } from '@/components/Slots';
import { StructureExplorer } from '@/components/Structure';

export const metadata: Metadata = { title: 'Structure' };

export default function StructurePage() {
  return (
    <div className="wrap section-solo stack-lg" data-skill="structure">
      <PageHead kicker="Khusus Writing" title="Structure · kalimat kompleks"
        sub="Tiap kalimat dibedah menjadi kerangka: bagian yang tetap, bagian yang kamu ganti dengan idemu, dan pilihan kata pengganti. Pilih fungsi kalimat di bawah." />
      <div className="key">
        <span><span className="sk">kerangka</span> tetap, bisa diganti alternatif</span>
        <span><span className="sc">isi</span> diganti dengan idemu</span>
      </div>
      <StructureExplorer />
    </div>
  );
}
