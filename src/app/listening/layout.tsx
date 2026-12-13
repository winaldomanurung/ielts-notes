import { SectionShell } from '@/components/Nav';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SectionShell label="Listening" items={[
      { href: '/listening', label: 'Format & strategi' },
      { href: '/listening/latihan', label: 'Latihan mini' }
    ]}>{children}</SectionShell>
  );
}
