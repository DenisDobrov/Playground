import {brandCopy} from '../../lib/brand';
import type { Metadata } from 'next';
import { SiteShell } from '../../components/site-shell';
import { brand } from '../../lib/brand';
import '../globals.css';
import '../brand.css';
import '../editorial.css';
import '../publication.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://dobrov.org'),
  title: { default: `${brand.name} · ${brandCopy.es.title}`, template: `%s · ${brand.name}` },
  description: brand.descriptionEs,
  applicationName: brand.name,
  openGraph: { title: brand.name, description: brand.descriptionEs, siteName: brand.name, locale: 'es_ES', type: 'website' },
  twitter: { card: 'summary_large_image', title: brand.name, description: brand.descriptionEs },
  robots: { index: false, follow: false }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell locale="es">{children}</SiteShell>;
}
