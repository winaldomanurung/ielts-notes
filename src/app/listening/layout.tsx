import { SectionShell } from '@/components/Nav';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SectionShell section="listening">{children}</SectionShell>;
}
