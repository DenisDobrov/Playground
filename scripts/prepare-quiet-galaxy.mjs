import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve,join,dirname,sep} from 'node:path';
// Explicit local import of the owner-selected publication kit; never fetches a URL.
const source=process.argv[2];
if(!source)throw Error('Pass the approved article directory');
const original=await readFile(join(source,'A-Quiet-Galaxy-Dobrov-Academy.html'),'utf8');
const sha=s=>createHash('sha256').update(s).digest('hex');
const metadata=JSON.parse(await readFile(join(source,'publication-metadata.json'),'utf8'));
let html=original.match(/<main>([\s\S]*?)<\/main>/)?.[1];
if(!html||metadata.version!=='1.0'||metadata.language!=='en')throw Error('Unexpected article version');
html=html.replace(/^<nav>[\s\S]*?<\/nav>/,'');
if(/<(?:script|iframe|object|embed|form|input|style)\b|\son\w+\s*=|(?:javascript|data):/i.test(html))throw Error('Active content is forbidden');
const prefix='/publications/a-quiet-galaxy/v1/';
const assets=[...html.matchAll(/src="([^"]+)"/g)].map(m=>m[1]);
if(assets.length!==9||new Set(assets).size!==9||assets.some(a=>!/^figures\/[a-z0-9./-]+\.(?:png|svg)$/.test(a)||a.includes('..')))throw Error('Expected two figures and seven equations');
for(const href of [...html.matchAll(/href="([^"]+)"/g)].map(m=>m[1]))if(!href.startsWith('#')&&!href.startsWith('https://'))throw Error('Unexpected article link');
const contentDir='apps/web/content/quiet-galaxy';
const publicDir='apps/web/public/publications/a-quiet-galaxy/v1';
await mkdir(contentDir,{recursive:true});await mkdir(publicDir,{recursive:true});
const files=[...assets,'A-Quiet-Galaxy-Dobrov-Academy.pdf','A-Quiet-Galaxy-Dobrov-Academy.docx','calculations.json'];
const hashes=[];
for(const relative of files){
 const input=resolve(source,relative),base=resolve(source)+sep;
 if(!input.startsWith(base))throw Error('Asset escapes selected directory');
 const output=join(publicDir,relative);await mkdir(dirname(output),{recursive:true});await copyFile(input,output);
 hashes.push({file:relative,sha256:sha(await readFile(input))});
}
html=html.replace(/src="(figures\/[^"]+)"/g,(_,p)=>`src="${prefix}${p}"`);
await writeFile(join(contentDir,'article.json'),JSON.stringify({title:metadata.title,abstract:metadata.abstract,keywords:metadata.keywords,version:metadata.version,versionDate:metadata.date,html},null,2)+'\n');
await writeFile(join(contentDir,'release.json'),JSON.stringify({article:'A Quiet Galaxy',version:'1.0',language:'en',ownerAuthorizedOn:'2026-12-10',authorization:'Owner confirmed the reviewed publication kit and explicitly requested the video in all channels and A Quiet Galaxy on dobrov.org.',sourceHtmlSha256:sha(original),renderedBodySha256:sha(html),assets:hashes,externalPeerReview:false,newObservationalData:false},null,2)+'\n');
console.log(JSON.stringify({article:metadata.title,assets:files.length,sourceHtmlSha256:sha(original),bodySha256:sha(html)}));
