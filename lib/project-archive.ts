import archive from './project-archive.json';
import type { Project } from './construction';

/** Remaining supplied site photographs, hosted with the site. CMS content stays authoritative. */
export function withArchivePhotos(project:Project,lang:string):Project {
 const assets=project.assets||[];
 const urls=new Set([project.coverUrl,...assets.map(a=>a.url)]);
 const extra=archive.filter(a=>a.slug===project.slug&&!urls.has(a.url));
 if(!extra.length)return project;
 // Negative IDs keep archive entries distinct from CMS media and the cover.
 return {...project,assets:[...assets,...extra.map(a=>({id:-(archive.indexOf(a)+1),kind:'image' as const,url:a.url,caption:lang==='en'?a.captionEn:a.captionAr}))]};
}
