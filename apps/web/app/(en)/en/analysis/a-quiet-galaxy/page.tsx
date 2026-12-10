import type {Metadata} from 'next';
import article from '../../../../../content/quiet-galaxy/article.json';
import './article.css';

const canonical='https://dobrov.org/en/analysis/a-quiet-galaxy';
const assets='/publications/a-quiet-galaxy/v1/';
export const metadata:Metadata={
  title:'A Quiet Galaxy: Rare Origins, Practical Limits and Detectability',
  description:'A hypothesis and perspective on rare origins of life, practical limits to energy growth, and the difficulty of detecting technological civilizations.',
  alternates:{canonical},robots:{index:true,follow:true},
  openGraph:{type:'article',url:canonical,title:article.title,description:'An explicit conditional model with assumptions, counterarguments and tests. No external peer review or new observational data is claimed.',images:[{url:assets+'figures/figure1-population-degeneracy.png',alt:'Sensitivity calculation of an illustrative civilization population'}]},
};
export default function Page(){return <main id="main-content" className="quiet-galaxy" lang="en">
  <nav aria-label="Article navigation"><a href="/en/analysis">← Analysis</a><a href={assets+'A-Quiet-Galaxy-Dobrov-Academy.pdf'}>Download PDF · 11 pages</a><a href={assets+'A-Quiet-Galaxy-Dobrov-Academy.docx'}>Word version</a></nav>
  {/* Static, source-hashed owner-approved HTML; no request data or runtime ingestion. */}
  <article dangerouslySetInnerHTML={{__html:article.html}}/>
  <aside className="quiet-galaxy-disclosure"><h2>About this publication</h2><p>Prepared with AI assistance and published with the owner’s authorization. Agent source checks and editorial review are not external scientific peer review. The figures illustrate stated assumptions rather than measured civilization populations.</p><p><a href={assets+'calculations.json'}>Download calculation values</a> · <a href="https://www.youtube.com/watch?v=qZGKwGqHEzE">Watch Episode 5: Why Can’t We Find Aliens?</a></p></aside>
</main>;}
