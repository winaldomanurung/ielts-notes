/* Logo: empat ubin warna skill (Writing, Speaking, Reading, Listening) dengan centang di tengah. */
export function LogoMark({ size = 38 }: { size?: number }) {
  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <g transform="rotate(-8 20 20)">
        <rect x="3" y="3" width="16" height="16" rx="5" fill="var(--c-writing)" />
        <rect x="21" y="3" width="16" height="16" rx="5" fill="var(--c-speaking)" />
        <rect x="3" y="21" width="16" height="16" rx="5" fill="var(--c-reading)" />
        <rect x="21" y="21" width="16" height="16" rx="5" fill="var(--c-listening)" />
        <circle cx="20" cy="20" r="8.5" fill="var(--ink)" stroke="var(--bg)" strokeWidth="2.5" />
        <path d="M16.3 20.2l2.6 2.6 4.9-5.2" fill="none" stroke="var(--bg)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
