import type { Metadata } from 'next';
import { PageHead, Tips } from '@/components/Slots';
import { Part2Timer } from '@/components/Part2Timer';

export const metadata: Metadata = { title: 'Speaking Part 2' };

export default function SpeakingPart2() {
  return (
    <div className="stack-lg">
      <PageHead kicker="Speaking" title="Part 2 · Kartu topik" sub="Satu menit menyiapkan catatan, lalu bicara satu sampai dua menit tanpa terputus. Tulis kata kunci saja, bukan kalimat." />
      <Part2Timer />
      <div className="paper cue">
        <p className="label">Cue card · contoh</p>
        <h3>Describe a skill you learned that you find useful.</h3>
        <Tips items={['what the skill is', 'when and how you learned it', 'why you decided to learn it', 'and explain why it is useful to you']} />
      </div>
      <div className="grid">
        <div className="card"><h3>Kerangka satu menit</h3>
          <Tips items={['Buka dengan kalimat topik.', 'Satu kata kunci per poin di kartu.', 'Tambahkan satu detail atau perasaan per poin.', 'Tutup dengan satu kalimat rangkuman.']} /></div>
        <div className="card"><h3>Kalau kehabisan ide</h3>
          <Tips items={['Jawab: siapa, kapan, di mana, mengapa, bagaimana rasanya.', 'Bandingkan masa lalu dan sekarang.', 'Berhenti hanya saat penguji menghentikan.']} /></div>
      </div>
      <details>
        <summary>Lihat contoh jawaban (±1,5 menit)</summary>
        <div className="in prose">
          <p>I’d like to talk about learning how to manage my time with a weekly planner. It sounds simple, but it has honestly changed how I work.</p>
          <p>I picked it up about three years ago, when my schedule suddenly became much busier. At first I just copied advice from a few videos, then I adjusted it by trial and error until it suited me. Every Sunday evening I list my tasks, estimate how long each will take, and put them into a calendar.</p>
          <p>The reason I decided to learn it was that I kept missing small deadlines, and that was making me feel stressed all the time.</p>
          <p>These days, I think it’s useful for two main reasons. Firstly, I get my important work done earlier, so I’m not rushing at the last minute. Secondly, I actually have free time that I can enjoy without feeling guilty. All in all, it’s a small habit, but it gives me a lot more control over my week.</p>
        </div>
      </details>
    </div>
  );
}
