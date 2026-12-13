'use client';

import { useEffect, useState } from 'react';

/** Simpan pilihan kecil (tab dalam, target band) di localStorage supaya tetap saat halaman dibuka lagi. */
export function usePersisted<T>(key: string, initial: T, valid?: (v: T) => boolean) {
  const [value, setValue] = useState<T>(initial);
  useEffect(() => {
    try {
      const raw = localStorage.getItem('catatan-ielts-' + key);
      if (raw == null) return;
      const v = JSON.parse(raw) as T;
      if (!valid || valid(v)) setValue(v);
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const set = (v: T) => {
    setValue(v);
    try { localStorage.setItem('catatan-ielts-' + key, JSON.stringify(v)); } catch {}
  };
  return [value, set] as const;
}

/** Deretan tombol pilihan (pengganti .subnav.inner di versi lama). */
export function Pills({ items, value, onChange, label, size }: {
  items: string[]; value: number; onChange: (i: number) => void; label: string; size?: 'sm';
}) {
  return (
    <div className={'pills' + (size ? ' pills-sm' : '')} role="group" aria-label={label}>
      {items.map((x, i) => (
        <button key={x + i} type="button" className="pill" aria-pressed={i === value} onClick={() => onChange(i)}>{x}</button>
      ))}
    </div>
  );
}

export function scrollToEl(el: HTMLElement | null) {
  if (!el) return;
  const t = el.getBoundingClientRect().top + window.scrollY - 90;
  if (window.scrollY > t) window.scrollTo(0, t);
}
