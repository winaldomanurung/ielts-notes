import { SectionShell } from '@/components/Nav';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SectionShell label="Speaking" items={[
      { href: '/speaking', label: 'Part 1' },
      { href: '/speaking/part-2', label: 'Part 2' },
      { href: '/speaking/part-3', label: 'Part 3' },
      { href: '/speaking/bank', label: 'Bank soal' },
      { href: '/speaking/mock', label: 'Mock test' },
      { href: '/speaking/grammar', label: 'Grammar lisan' },
      { href: '/speaking/kosakata', label: 'Kosakata' },
      { href: '/speaking/band', label: 'Kriteria & band' }
    ]}>{children}</SectionShell>
  );
}
