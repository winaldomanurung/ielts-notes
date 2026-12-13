'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { SECTIONS, sectionFor, type Skill } from '@/lib/nav';
import { LogoMark } from './Logo';

export function SiteNav() {
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const cur = sectionFor(path);

  // Tautan lama dari GitHub Pages (…/#writing) diarahkan ke halaman barunya.
  useEffect(() => {
    const h = window.location.hash.replace('#', '');
    if (path === '/' && h && h !== 'ringkasan' && SECTIONS.some((s) => s.href === '/' + h)) router.replace('/' + h);
  }, [path, router]);

  // Warna halaman mengikuti skill yang sedang dibuka.
  useEffect(() => { document.documentElement.dataset.skill = cur.key; }, [cur.key]);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    document.body.classList.toggle('locked', open);
    if (!open) return;
    panel.current?.querySelector<HTMLElement>('.close')?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className={'topbar' + (scrolled ? ' scrolled' : '')}>
        <div className="wrap topbar-in">
          <Link href="/" className="brand" aria-label="Catatan IELTS, ke Ringkasan">
            <LogoMark />
            <span className="brand-name">catatan<b>IELTS</b></span>
          </Link>
          {cur.key !== 'home' && <span className="crumb"><i aria-hidden>{cur.icon}</i>{cur.label}</span>}
          <button type="button" className="burger" aria-expanded={open} aria-controls="menu"
            aria-label="Buka menu" onClick={() => setOpen(true)}>
            <span /><span /><span />
          </button>
        </div>
      </header>

      <div className={'scrim' + (open ? ' show' : '')} onClick={() => setOpen(false)} aria-hidden />
      <div id="menu" ref={panel} className={'drawer' + (open ? ' show' : '')} role="dialog" aria-modal="true" aria-label="Menu" inert={!open}>
        <div className="drawer-head">
          <p className="drawer-hi">Mau belajar apa hari ini?</p>
          <button type="button" className="close" aria-label="Tutup menu" onClick={() => setOpen(false)}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>
          </button>
        </div>
        <nav className="drawer-list" aria-label="Bagian catatan">
          {SECTIONS.map((s) => {
            const active = s.key === cur.key;
            return (
              <div key={s.key} className={'dsec' + (active ? ' on' : '')} data-skill={s.key}>
                <Link href={s.href} className="dlink" aria-current={path === s.href ? 'page' : undefined}>
                  <span className="dicon" aria-hidden>{s.icon}</span>
                  <span className="dtext"><b>{s.label}</b><small>{s.blurb}</small></span>
                </Link>
                {s.sub && active && (
                  <div className="dsub">
                    {s.sub.map((x) => (
                      <Link key={x.href} href={x.href} aria-current={path === x.href ? 'page' : undefined}>{x.label}</Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
        <p className="drawer-foot">Catatan pribadi · IELTS Academic</p>
      </div>
    </>
  );
}

/** Sub-navigasi berbentuk pil di atas isi halaman. */
export function SubNav({ section }: { section: Skill }) {
  const path = usePathname();
  const box = useRef<HTMLDivElement>(null);
  const s = SECTIONS.find((x) => x.key === section);
  useEffect(() => {
    const el = box.current?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!el || !box.current || box.current.scrollWidth <= box.current.clientWidth) return;
    box.current.scrollLeft = el.offsetLeft - (box.current.clientWidth - el.offsetWidth) / 2;
  }, [path]);
  if (!s?.sub) return null;
  return (
    <nav className="subnav" aria-label={s.label}>
      <div className="subnav-list" ref={box}>
        {s.sub.map((it) => (
          <Link key={it.href} href={it.href} className="sublink" aria-current={path === it.href ? 'page' : undefined}>{it.label}</Link>
        ))}
      </div>
    </nav>
  );
}

export function SectionShell({ section, children }: { section: Skill; children: React.ReactNode }) {
  return (
    <div className="wrap section" data-skill={section}>
      <SubNav section={section} />
      <div className="section-body">{children}</div>
    </div>
  );
}
