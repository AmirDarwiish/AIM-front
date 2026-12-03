import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import ts from 'typescript';
const archive=JSON.parse(readFileSync('lib/project-archive.json','utf8'));
const context={exports:{},require:()=>({default:archive})};
vm.runInNewContext(ts.transpileModule(readFileSync('lib/project-archive.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText,context);
const {withArchivePhotos}=context.exports;
const originalCounts={'al-amir':[22,124],purity:[13,15],'ap-apartment':[8,12],'m-residential-building':[4,4],'mep-site-works':[14,19]};
assert.equal(archive.length,113);
assert.equal(new Set(archive.map(a=>a.url)).size,113);
for(const a of archive)assert.equal(createHash('sha256').update(readFileSync(`public${a.url}`)).digest('hex'),a.sha256,a.source);
for(const [slug,[before,after]] of Object.entries(originalCounts)){
 const project={id:10,slug,title:slug,coverUrl:'/cover.webp',assets:Array.from({length:before-1},(_,i)=>({id:i+1,kind:'image',url:`/existing-${i}.webp`}))};
 const result=withArchivePhotos(project,'en');
 assert.equal(result.assets.length+1,after,slug);
 assert.equal(project.assets.length,before-1,'must not mutate CMS response');
 assert.equal(withArchivePhotos(result,'en').assets.length,result.assets.length,'must be idempotent');
 assert.equal(new Set(result.assets.map(a=>a.id)).size,result.assets.length);
 for(const photo of result.assets.slice(before-1))assert.equal(photo.caption,archive.find(a=>a.url===photo.url).captionEn);
 const ar=withArchivePhotos(project,'ar');
 for(const photo of ar.assets.slice(before-1))assert.equal(photo.caption,archive.find(a=>a.url===photo.url).captionAr);
}
const unknown={slug:'new-project',assets:[]};assert.equal(withArchivePhotos(unknown,'ar'),unknown);
console.log('PASS: 174 source photos across five albums, hashes, languages, preserved CMS data and idempotent merge.');
