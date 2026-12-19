import {topicOf} from './news-presentation';
import type {Language} from './news-languages';
import type {NewsRelease} from './news-seo';

export type IndexRow=Pick<NewsRelease,'id'|'story_id'|'language'|'slug'|'published_at'>&{
  title:string;topic?:NewsRelease['content']['article']['topic']|null;first_published_at?:string;
};

export function releaseIndex(input:IndexRow[]){
  const rows=[...input].sort((a,b)=>a.published_at.localeCompare(b.published_at)||a.id.localeCompare(b.id));
  const byEdition=new Map<string,IndexRow>(),paths=new Map<string,Map<Language,string>>();
  for(const row of rows){
    const key=row.story_id+':'+row.language;
    const first=byEdition.get(key)?.first_published_at??row.published_at;
    byEdition.set(key,{...row,first_published_at:first});
    const editions=paths.get(row.story_id)??new Map<Language,string>();
    editions.set(row.language,row.slug);
    paths.set(row.story_id,editions);
  }
  return {rows,latest:[...byEdition.values()],paths};
}

export function selectArticle(latest:IndexRow[],language:Language,slug:string){
  const seed=latest.find(r=>r.language===language&&r.slug===slug)??latest.find(r=>r.slug===slug);
  if(!seed)return;
  const target=latest.find(r=>r.story_id===seed.story_id&&r.language===language)
    ??latest.find(r=>r.story_id===seed.story_id&&r.language==='es')??seed;
  const topic=(r:IndexRow)=>topicOf({title:r.title,topic:r.topic??undefined},r.slug);
  const category=topic(target);
  const related=latest.filter(r=>r.language===target.language&&r.story_id!==target.story_id&&topic(r)===category)
    .sort((a,b)=>(b.first_published_at??b.published_at).localeCompare(a.first_published_at??a.published_at)||a.slug.localeCompare(b.slug)).slice(0,3);
  return {language:target.language,storyId:target.story_id,stories:new Set([target.story_id,...related.map(r=>r.story_id)])};
}

export function* releaseBlocks(rows:IndexRow[]){
  for(let offset=0;offset<rows.length;offset+=32)yield rows.slice(offset,offset+32).map(row=>row.id);
}
export function selectRows(ids:string[],rows:NewsRelease[]){
  const byId=new Map(rows.map(row=>[row.id,row]));
  return ids.map(id=>{
    const row=byId.get(id);
    if(!row?.content?.article)throw new Error('Incomplete public release block');
    return row;
  });
}
