import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import '@fontsource-variable/fraunces/opsz.css';
import './globals.css';
import { SiteNav } from '@/components/Nav';

export const metadata: Metadata = {
  title: { default: 'Catatan IELTS', template: '%s · Catatan IELTS' },
  description: 'Catatan belajar IELTS Academic pribadi: kerangka, template, bank soal, dan latihan mini untuk Writing, Speaking, Reading, dan Listening.'
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F3EFE6' },
    { media: '(prefers-color-scheme: dark)', color: '#14130F' }
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <a href="#isi" className="skip">Lewati ke isi</a>
        <SiteNav />
        <main id="isi">{children}</main>
        <footer className="wrap site-foot">
          <p>Catatan ini bersifat pribadi dan bukan materi resmi IELTS. IELTS dimiliki bersama oleh British Council, IDP IELTS, dan Cambridge University Press &amp; Assessment.</p>
        </footer>
      </body>
    </html>
  );
}
