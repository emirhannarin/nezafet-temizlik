import type { Metadata } from 'next';
import './globals.css';
import { siteConfig } from './site-config';

export const metadata: Metadata = {
  metadataBase: new URL('https://nezafettemizlik.example'),
  title: { default: 'Nezafet Temizlik | İstanbul Avrupa ve Anadolu Yakası Temizlik', template: '%s | Nezafet Temizlik' },
  description: siteConfig.description,
  alternates: { canonical: '/' },
  openGraph: { title: 'Nezafet Temizlik', description: siteConfig.description, type: 'website', locale: 'tr_TR' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="tr"><body>{children}</body></html>;
}
