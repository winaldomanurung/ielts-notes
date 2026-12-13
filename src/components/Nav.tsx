'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

export const SECTIONS = [
  { href: '/', label: 'Ringkasan' },
  { href: '/writing', label: 'Writing' },
  { href: '/structure', label: 'Structure' },
  { href: '/speaking', label: 'Speaking' },
  { href: '/reading', label: 'Reading' },
  { href: '/listening', label: 'Listening' },
  { href: '/sumber', label: 'Sumber' }
];

function isActive(path: string, href: string) {
  return href === '/' ? path === '/' : path === href || path.startsWith(href + '/');
}

export function SiteNav() {
  const path = usePathname();
  const router = useRouter();
  const box = useRef<HTMLDivElement>(null);

  // Tautan lama dari GitHub Pages (…/#writing) diarahkan ke halaman barunya.
  useEffect(() => {
    const h = window.location.hash.replace('#', '');
    if (path === '/' && h && h !== 'ringkasan' && SECTIONS.some((s) => s.href === '/' + h)) router.replace('/' + h);
  }, [path, router]);

  useEffect(() => {
    const el = box.current?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!el || !box.current) return;
    const b = box.current.getBoundingClientRect(), r = el.getBoundingClientRect();
    if (r.left < b.left || r.right > b.right) el.scrollIntoView({ inline: 'center', block: 'nearest' });
  }, [path]);

  return (
    <nav className="sitenav" aria-label="Bagian catatan">
      <div className="wrap sitenav-in">
        <Link href="/" className="brand" aria-label="Catatan IELTS, ke Ringkasan">
          <span className="brand-mark">IE</span>
          <span className="brand-name">Catatan IELTS</span>
        </Link>
        <div className="sitenav-scroll" ref={box}>
          {SECTIONS.map((s) => (
            <Link key={s.href} href={s.href} className="navlink" aria-current={isActive(path, s.href) ? 'page' : undefined}>
              {s.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

export function SubNav({ label, items }: { label: string; items: { href: string; label: string }[] }) {
  const path = usePathname();
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!el || !box.current || box.current.scrollWidth <= box.current.clientWidth) return;
    box.current.scrollLeft = el.offsetLeft - (box.current.clientWidth - el.offsetWidth) / 2;
  }, [path]);
  return (
    <nav className="subnav" aria-label={label}>
      <p className="subnav-title">{label}</p>
      <div className="subnav-list" ref={box}>
        {items.map((it) => (
          <Link key={it.href} href={it.href} className="sublink" aria-current={path === it.href ? 'page' : undefined}>
            {it.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function SectionShell({ label, items, children }: {
  label: string; items: { href: string; label: string }[]; children: React.ReactNode;
}) {
  return (
    <div className="wrap section">
      <SubNav label={label} items={items} />
      <div className="section-body">{children}</div>
    </div>
  );
}
