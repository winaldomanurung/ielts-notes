import { SectionShell } from '@/components/Nav';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SectionShell label="Reading" items={[
      { href: '/reading', label: 'Strategi' },
      { href: '/reading/latihan', label: 'Latihan mini' }
    ]}>{children}</SectionShell>
  );
}
