import type { Metadata } from 'next';
import { PageHead, Slots, Tpl } from '@/components/Slots';

export const metadata: Metadata = { title: 'Speaking Part 1' };

export default function SpeakingPart1() {
  return (
    <div className="stack-lg">
      <PageHead kicker="Speaking" title="Part 1 · Perkenalan" sub="4–5 menit, topik akrab: pekerjaan atau studi, rumah, hobi, makanan, rutinitas. Jawab dalam dua sampai tiga kalimat." />
      <Tpl label="Pola A · R · E"><Slots text="{{Jawaban langsung}}. {{Alasan, mulai dengan because / mainly since}}. {{Contoh atau detail kecil}}." /></Tpl>
      <div className="card">
        <p className="label">Contoh · “Do you enjoy cooking?”</p>
        <p className="sample"><span className="s-a">Yes, I do,</span> <span className="s-r">mostly because it helps me relax after a long day.</span> <span className="s-e">I usually make simple dishes like fried rice or soup, but at weekends I like trying new recipes from videos online.</span></p>
        <div className="key"><span className="s-a">Answer</span><span className="s-r">Reason</span><span className="s-e">Example</span></div>
      </div>
    </div>
  );
}
