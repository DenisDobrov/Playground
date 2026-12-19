import {expect,it} from 'vitest';
import {releaseIndex,selectArticle,selectRows,releaseBlocks,type IndexRow} from '../apps/web/lib/release-index';
import type {NewsRelease} from '../apps/web/lib/news-seo';

const row=(id:string,story_id=id,language:IndexRow['language']='es',slug=story_id):IndexRow=>({
  id,story_id,language,slug,title:'Space',published_at:'2026-12-'+id.padStart(2,'0')
});
it('selects the retained translation and at most three related stories without changing first publication',()=>{
  const entries=[row('1'),row('2','1','ru','translated'),row('3'),row('4'),row('5'),row('6'),row('7','1')];
  const {latest,paths}=releaseIndex(entries.reverse());
  expect(latest.find(r=>r.id==='7')?.first_published_at).toBe('2026-12-01');
  expect(paths.get('1')?.get('ru')).toBe('translated');
  expect(selectArticle(latest,'ru','1')?.language).toBe('ru');
  expect(selectArticle(latest,'zh-Hans','translated')?.language).toBe('es');
  expect([...selectArticle(latest,'es','1')!.stories]).toEqual(['1','6','5','4']);
  expect(selectArticle(latest,'en','draft')).toBeUndefined();
});
it('bounds each immutable read, preserves stable prefixes and refuses incomplete blocks',()=>{
  const rows=Array.from({length:1100},(_,i)=>row(String(i)));
  const blocks=[...releaseBlocks(rows)];
  expect(blocks.every(b=>b.length<=32)).toBe(true);
  expect(blocks.flat()).toEqual(rows.map(r=>r.id));
  expect([...releaseBlocks([...rows,row('new')])].slice(0,-1)).toEqual(blocks.slice(0,-1));
  expect(()=>selectRows(['missing'],[])).toThrow('Incomplete');
  const release={id:'1',content:{article:{title:'Visible'}}} as NewsRelease;
  expect(selectRows(['1'],[release,{...release,id:'outside'}])).toEqual([release]);
});
