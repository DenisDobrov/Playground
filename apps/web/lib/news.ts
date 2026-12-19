import 'server-only';
import {cache} from 'react';
import {unstable_cache} from 'next/cache';
import {createClient} from '@supabase/supabase-js';
import {editorialConfig,editorialEnabled} from './editorial-config';
import {latestNewsReleases,newsPath,type NewsRelease} from './news-seo';
import {isYouTubeId,type NewsMedia} from './youtube-links';
import {languages,type Language} from './news-languages';
import {releaseBlocks,releaseIndex,selectArticle,selectRows,type IndexRow} from './release-index';
export * from './news-seo';

// Only anonymous reads of published records. No cookies, editorial sessions or service keys.
function publicClient(){
  const {url,key}=editorialConfig();
  return createClient(url,key,{db:{schema:'academy'},auth:{persistSession:false,autoRefreshToken:false},
    global:{fetch:(input,init)=>fetch(input,{...init,cache:'no-store',signal:AbortSignal.timeout(5000)})}});
}
const unavailable=()=>new Error('Published news is temporarily unavailable');
const indexPage=unstable_cache(async (_origin:string,offset:number)=>{
  const result=await publicClient().from('news_releases')
    .select('id,story_id,language,slug,published_at,title:content->article->>title,topic:content->article->>topic')
    .order('published_at').order('id').range(offset,offset+499);
  if(result.error)throw unavailable();
  return result.data as IndexRow[];
},['public-index-v1'],{tags:['public-news-index'],revalidate:120});

const directory=cache(async()=>{
  const rows:IndexRow[]=[];
  if(editorialEnabled()){
    const {url}=editorialConfig();
    for(;;){
      const page=await indexPage(url,rows.length);
      rows.push(...page);
      if(page.length<500)break;
    }
  }
  return releaseIndex(rows);
});
export const newsDirectory=cache(async()=> (await directory()).latest);

// Release IDs are immutable. Publishing changes the index, not the older ID-keyed blocks.
const readBlock=unstable_cache(async (_origin:string,ids:string[])=>{
  const result=await publicClient().from('news_releases')
    .select('id,package_id,story_id,language,slug,published_at,content').in('id',ids);
  if(result.error)throw unavailable();
  return selectRows(ids,result.data as NewsRelease[]);
},['public-releases-v1'],{revalidate:86400});

async function materialize(language?:Language,stories?:Set<string>){
  const {rows,paths}=await directory();
  const selected=rows.filter(r=>(!language||r.language===language)&&(!stories||stories.has(r.story_id)));
  if(!selected.length)return [];
  const {url}=editorialConfig(),full:NewsRelease[]=[];
  // Bound concurrent cold reads even for the multilingual sitemap.
  for(const ids of releaseBlocks(selected))full.push(...await readBlock(url,ids));
  return latestNewsReleases(full).map(row=>{
    const editions=paths.get(row.story_id)!;
    return {...row,availableLanguages:languages.filter(l=>editions.has(l)),
      languagePaths:Object.fromEntries([...editions].map(([l,slug])=>[l,newsPath(l,slug)]))};
  });
}
export const newsReleases=cache(async(language?:Language)=>materialize(language));

export const articleData=cache(async(language:Language,slug:string)=>{
  const selection=selectArticle(await newsDirectory(),language,slug);
  if(!selection)return {release:undefined,releases:[]};
  const releases=await materialize(selection.language,selection.stories);
  return {release:releases.find(r=>r.story_id===selection.storyId),releases};
});

async function readMedia(_origin:string,storyId:string):Promise<NewsMedia|null>{
  const {data,error}=await publicClient().from('news_public_media').select('youtube_id,youtube_language,youtube_configured').eq('story_id',storyId).maybeSingle();
  if(error)throw Error('Related video metadata is temporarily unavailable');
  if(!data)return null;
  if(typeof data.youtube_configured!=='boolean'||(data.youtube_id!==null&&!isYouTubeId(data.youtube_id))||(data.youtube_language!==null&&!languages.includes(data.youtube_language))||(data.youtube_id===null&&data.youtube_language!==null))throw Error('Invalid related video metadata');
  return data as NewsMedia;
}
const cachedMedia=unstable_cache(readMedia,['public-news-media-v1'],{tags:['public-news-media'],revalidate:120});
export const publishedNewsMedia=cache(async(storyId:string)=>{
  if(!editorialEnabled())return null;
  const {url,secure}=editorialConfig();
  return (secure?cachedMedia:readMedia)(url,storyId);
});
