import {NewsListing} from '../../../../components/news-listing';
import {listingMetadata} from '../../../../lib/news-listing-seo';
export const dynamic='force-dynamic';
type Props={searchParams:Promise<{q?:string;page?:string;range?:string}>};
export async function generateMetadata({searchParams}:Props){return listingMetadata('en','analysis',await searchParams);}
export default async function Page({searchParams}:Props){return <NewsListing language="en" kind="analysis" searchParams={await searchParams} feature={<article className="publication-card"><div className="publication-card-body"><p className="publication-category">Dobrov Academy · Hypothesis and perspective</p><h2><a href="/en/analysis/a-quiet-galaxy">A Quiet Galaxy</a></h2><p className="publication-lead">Rare origins, practical limits, and the detectability of technological civilizations. A full English perspective with explicit assumptions, calculations, counterarguments and proposed tests.</p><p className="publication-meta">10 December 2026 · 11-page PDF · No external peer review</p><a href="/en/analysis/a-quiet-galaxy">Read the article →</a></div></article>}/>;}
