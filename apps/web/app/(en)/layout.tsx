import {brandCopy} from '../../lib/brand';
import type { Metadata } from 'next';
import { SiteShell } from '../../components/site-shell';
import '../globals.css';
import '../brand.css';
import '../editorial.css';
import '../publication.css';
export const metadata: Metadata = {
  metadataBase: new URL('https://dobrov.org'),
  title: { default: `Dobrov Academy · ${brandCopy.en.title}`, template: '%s · Dobrov Academy' },
  description: brandCopy.en.description,
  openGraph: { title: 'Dobrov Academy', locale: 'en_US', type: 'website' }, robots: { index: false, follow: false }
};
export default function EnglishLayout({ children }: { children: React.ReactNode }) { return <SiteShell locale="en">{children}</SiteShell>; }
