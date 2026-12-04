import assert from 'node:assert/strict';
import {projectsForService,servicesForProject,projectChapters,caseStudies,withProjectEditorial,projectPhotoKey} from '../lib/portfolio-content.ts';
const projects=[{id:1,slug:'al-amir',title:'Renamed project',category:'Changed category'},{id:2,slug:'purity',title:'Purity'},{id:3,slug:'ap-apartment',title:'AP'},{id:4,slug:'mep-site-works',title:'MEP'},{id:5,slug:'future-construction',title:'Future',category:'أعمال إنشائية'},{id:6,slug:'future-interior',title:'Interior',category:'Interior finishing'}];
assert.deepEqual(projectsForService(27,projects).map(p=>p.id),[1,2,5]);
assert.deepEqual(projectsForService(28,projects).map(p=>p.id),[3,6]);
assert.deepEqual(projectsForService(43,projects).map(p=>p.id),[4]);
assert.deepEqual(projectsForService(29,projects),[]);
assert.deepEqual(projectsForService(44,projects),[]);
assert.deepEqual(projectsForService(999,projects),[]);
assert.deepEqual(servicesForProject(projects[0]),[27]);

let total=0;
for(const [slug,study] of Object.entries(caseStudies)){
 const keys=study.groups.flatMap(group=>group.keys);
 total+=keys.length;
 assert.equal(new Set(keys).size,keys.length,`${slug}: every photograph assigned once`);
 for(const lang of ['ar','en']){
  const assets=[...keys].reverse().map((key,i)=>({id:i+1,kind:'image',url:`/assets/project-archive/${key}.webp`,caption:'Old generic caption'}));
  const original={id:1,slug,title:slug,assets};
  const editorial=withProjectEditorial(original,lang);
  const groups=projectChapters(editorial,editorial.assets,lang);
  assert.equal(groups.length,study.groups.length);
  assert.deepEqual(groups.flatMap(g=>g.assets.map(a=>projectPhotoKey(a.url))),keys,'semantic order replaces arbitrary upload order');
  assert.equal(new Set(editorial.assets.map(a=>a.id)).size,assets.length,'all media retained');
  assert.ok(groups.every(g=>g.description&&g.title));
  assert.ok(editorial.description&&editorial.summary);
  assert.ok(original.assets.every(a=>a.caption==='Old generic caption'),'never mutate CMS records');
  assert.deepEqual(withProjectEditorial(editorial,lang),editorial,'repeat application is stable');
 }
}
assert.equal(total,174,'all supplied site photographs reviewed');
assert.equal(Object.values(caseStudies).reduce((n,s)=>n+s.groups.length,0),18,'concise grouped copy across five projects');
const mixed=[43,21,4,84,118].map(n=>({id:n,kind:'image',url:`/assets/project-archive/al-amir-${n}.webp`}));
assert.deepEqual(projectChapters(projects[0],mixed,'en').flatMap(g=>g.assets.map(a=>a.id)),[4,21,43,84,118]);
const extra={id:999,kind:'image',url:'https://example.com/new-photo.webp',caption:'New CMS caption'};
const film={id:1000,kind:'video',url:'https://example.com/site.mp4'};
const withExtra=withProjectEditorial({...projects[0],assets:[...mixed,extra,film]},'en');
assert.deepEqual(withExtra.assets.slice(-2),[extra,film],'new media remains present and unclassified');
assert.equal(projectChapters(projects[0],[extra,film],'ar')[0].description,'','do not invent work-stage claims for unknown media');
assert.equal(projectPhotoKey('https://unknown.example/al-amir-21.webp'),undefined);
const future={...projects[4],assets:[extra]};
assert.equal(withProjectEditorial(future,'en'),future);
assert.deepEqual(projectChapters(future,[extra],'en').flatMap(g=>g.assets),[extra]);
console.log('PASS: service relationships, 174 reviewed photos in 18 semantic groups, source identity, consistent ordering, both languages, CMS immutability and unknown-media preservation.');
