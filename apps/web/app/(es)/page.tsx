import {brandCopy} from '../../lib/brand';
import {NewsHome} from '../../components/news-listing';
import {newsMetadata,newsDirectory} from '../../lib/news';
export const dynamic='force-dynamic';
export async function generateMetadata(){return (await newsDirectory()).length?newsMetadata('es',brandCopy.es.title,brandCopy.es.description,{en:'/en',es:'/'}):{robots:{index:false,follow:false}};}
export default function Page(){return <NewsHome language="es"/>;}
