import { SectionShell } from '@/components/Nav';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SectionShell label="Writing" items={[
      { href: '/writing', label: 'Task 1' },
      { href: '/writing/task-2', label: 'Task 2' },
      { href: '/writing/kriteria', label: 'Kriteria & bahasa' }
    ]}>{children}</SectionShell>
  );
}
