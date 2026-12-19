import {NewsArticle} from '../../../../components/news-public';
import {articleMetadata,articleData} from '../../../../lib/news';
export const dynamic='force-dynamic';
export async function generateMetadata({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;const {release:r}=await articleData('es',slug);
  return r?{...articleMetadata(r),...(r.language!=='es'||r.slug!==slug)?{robots:{index:false,follow:true}}:{}}:{robots:{index:false}};
}
export default async function Page({params}:{params:Promise<{slug:string}>}){return <NewsArticle language="es" slug={(await params).slug}/>;}
