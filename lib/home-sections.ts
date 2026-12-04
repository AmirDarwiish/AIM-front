import type {Section} from './public-api';
const internal=new Set(['la-hero','la-about-story','la-values','la-process','la-service-cta','la-contact','la-footer','la-cta']);
/** Preserve CMS order and visibility while avoiding repeated section keys and item IDs. */
export function homeSections(sections:Section[]):Section[]{
 const seen=new Set<string>();
 return sections.filter(s=>{
  if(!s.sectionKey.startsWith('la-')||s.showOnHome===false||internal.has(s.sectionKey)||seen.has(s.sectionKey))return false;
  seen.add(s.sectionKey);return true;
 }).map(s=>{
  const ids=new Set<number>();
  return {...s,items:s.items.filter(item=>{if(ids.has(item.id))return false;ids.add(item.id);return true})};
 }).sort((a,b)=>Number(a.sectionKey==='la-testimonials')-Number(b.sectionKey==='la-testimonials')||(a.sortOrder||0)-(b.sortOrder||0)||a.id-b.id);
}
