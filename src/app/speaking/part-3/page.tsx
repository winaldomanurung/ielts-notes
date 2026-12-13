import type { Metadata } from 'next';
import { PageHead, Slots, Tpl } from '@/components/Slots';

export const metadata: Metadata = { title: 'Speaking Part 3' };

const PHRASES = [
  ['Mengulur waktu', ['That’s an interesting question…', 'Let me think for a second…', 'Well, it really depends on…']],
  ['Menyampaikan opini', ['I’d say that…', 'From my perspective…', 'As far as I’m concerned…']],
  ['Membandingkan', ['Compared to the past…', 'Back then… whereas now…', 'It used to be… but these days…']],
  ['Menebak masa depan', ['I suppose it might…', 'It’s likely that…', 'I wouldn’t be surprised if…']],
  ['Lupa satu kata', ['What I mean is…', 'It’s a kind of…', 'Sorry, I mean…']]
] as const;

export default function SpeakingPart3() {
  return (
    <div className="stack-lg">
      <PageHead kicker="Speaking" title="Part 3 · Diskusi" sub="4–5 menit, topik meluas ke masyarakat. Jawaban lebih panjang dan beralasan, bukan cerita pribadi." />
      <Tpl label="Pola P · E · E · L"><Slots text="{{Point: pendapat}}. {{Explain: kenapa}}. {{Example: contoh umum}}. {{Link: sisi lain atau kesimpulan}}." /></Tpl>
      <div className="card">
        <p className="label">Contoh · “Why do some people find it hard to manage their time?”</p>
        <p className="sample"><span className="s-a">I’d say the biggest factor is digital distraction.</span> <span className="s-r">Notifications constantly pull our attention away, so tasks take much longer than planned.</span> <span className="s-e">For example, someone might open their phone to check one message and end up scrolling for half an hour.</span> <span className="s-r">That said, some people struggle simply because they take on too much, so it isn’t only about technology.</span></p>
        <div className="key"><span className="s-a">Point</span><span className="s-r">Explain / Link</span><span className="s-e">Example</span></div>
      </div>
      <div className="grid">
        {PHRASES.map(([t, ps]) => (
          <div className="card" key={t}>
            <p className="group-title">{t}</p>
            <div className="stack-sm phrases">{ps.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
