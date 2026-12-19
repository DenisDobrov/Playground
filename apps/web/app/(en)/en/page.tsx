import {brandCopy} from '../../../lib/brand';
import {NewsHome} from '../../../components/news-listing';
import {newsMetadata,newsDirectory} from '../../../lib/news';
import {languages,homePath} from '../../../lib/news-languages';
export const dynamic='force-dynamic';
export async function generateMetadata(){const rows=await newsDirectory();return rows.some(r=>r.language==='en')?newsMetadata('en',brandCopy.en.title,brandCopy.en.description,Object.fromEntries(languages.filter(l=>rows.some(r=>r.language===l)).map(l=>[l,homePath(l)]))):{robots:{index:false,follow:false}};}
export default function Page(){return <NewsHome language="en"/>;}
