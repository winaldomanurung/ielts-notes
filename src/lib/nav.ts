/* Satu sumber untuk menu hamburger dan sub-navigasi tiap bagian. */

export type Skill = 'home' | 'writing' | 'structure' | 'speaking' | 'reading' | 'listening' | 'sumber';

export type Section = {
  key: Skill;
  href: string;
  label: string;
  icon: string;
  blurb: string;
  sub?: { href: string; label: string }[];
};

export const SECTIONS: Section[] = [
  { key: 'home', href: '/', label: 'Ringkasan', icon: '✦', blurb: 'Format tes & cara skor' },
  { key: 'writing', href: '/writing', label: 'Writing', icon: '✎', blurb: 'Task 1, Task 2, kriteria', sub: [
    { href: '/writing', label: 'Task 1' },
    { href: '/writing/task-2', label: 'Task 2' },
    { href: '/writing/kriteria', label: 'Kriteria & bahasa' }
  ] },
  { key: 'structure', href: '/structure', label: 'Structure', icon: '⌘', blurb: 'Bedah kalimat kompleks' },
  { key: 'speaking', href: '/speaking', label: 'Speaking', icon: '❝', blurb: 'Part 1–3, bank soal, mock', sub: [
    { href: '/speaking', label: 'Part 1' },
    { href: '/speaking/part-2', label: 'Part 2' },
    { href: '/speaking/part-3', label: 'Part 3' },
    { href: '/speaking/bank', label: 'Bank soal' },
    { href: '/speaking/mock', label: 'Mock test' },
    { href: '/speaking/grammar', label: 'Grammar lisan' },
    { href: '/speaking/kosakata', label: 'Kosakata' },
    { href: '/speaking/band', label: 'Kriteria & band' }
  ] },
  { key: 'reading', href: '/reading', label: 'Reading', icon: '◫', blurb: 'Strategi & latihan mini', sub: [
    { href: '/reading', label: 'Strategi' },
    { href: '/reading/latihan', label: 'Latihan mini' }
  ] },
  { key: 'listening', href: '/listening', label: 'Listening', icon: '♫', blurb: 'Format & latihan mini', sub: [
    { href: '/listening', label: 'Format & strategi' },
    { href: '/listening/latihan', label: 'Latihan mini' }
  ] },
  { key: 'sumber', href: '/sumber', label: 'Sumber', icon: '↗', blurb: 'Rujukan resmi & strategi' }
];

export function sectionFor(path: string): Section {
  return SECTIONS.find((s) => s.href !== '/' && (path === s.href || path.startsWith(s.href + '/'))) || SECTIONS[0];
}
