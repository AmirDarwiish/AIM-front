import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { apiBase } from './admin-server';
import type { Lang } from './public-api';
import type { SiteContent, ProjectPage, Project } from './construction';
async function readPublicData(origin:string,path:string){
 const res=await fetch(`${origin}/api/public/${path}`,{cache:'no-store',signal:AbortSignal.timeout(12000),redirect:'error'});
 if(!res.ok)throw Object.assign(new Error('Content unavailable'),{status:res.status});
 return res.json();
}
// Only anonymous, published content is cached. Admin reads and writes stay live.
const cachedPublicData=unstable_cache(readPublicData,['la-public-v1'],{revalidate:300,tags:['la-public-content']});
export async function publicData<T>(path:string):Promise<T>{
 const data=await (process.env.AIM_PUBLIC_CACHE_DISABLED==='1'
  ?readPublicData(apiBase(),path):cachedPublicData(apiBase(),path));
 // One published identity across cards, detail pages, metadata and cached CMS media.
 if(/^projects(?:\?|\/|$)/.test(path)){
  const published=data as ProjectPage & Project;
  const rename=(project:Project):Project=>project.slug==='ap-apartment'?{
   ...project,title:new URLSearchParams(path.split('?')[1]).get('lang')==='en'?'Residential Apartment in Sadat City':'شقة سكنية بمدينة السادات',
   description:project.description?.replaceAll('شقة AP','شقة سكنية بمدينة السادات').replaceAll('AP Apartment','Residential Apartment in Sadat City'),
   assets:project.assets?.map(asset=>({...asset,caption:asset.caption?.replaceAll('شقة AP','شقة سكنية بمدينة السادات').replaceAll('AP Apartment','Residential Apartment in Sadat City')})),
  }:project;
  return (Array.isArray(published.items)?{...published,items:published.items.map(rename)}:rename(published)) as T;
 }
 return data as T;
}
export const siteData=cache(async(lang:Lang):Promise<SiteContent|null>=>{
 try{const home=await publicData<SiteContent>(`website/home?lang=${lang}`);return /^LA\s+Construction$/i.test(home.siteName||'')||(home.sections||[]).some(s=>s.sectionKey.startsWith('la-'))?home:null;}catch{return null;}
});
export async function homeData(lang:Lang){
 const [home,projects]=await Promise.all([siteData(lang),publicData<ProjectPage>(`projects?lang=${lang}&pageSize=4&featuredOnly=true`).catch(()=>null)]);
 return {home,projects};
}

/** Fetch all published pages so service portfolios do not stop at the first page. */
export const projectCatalogue=cache(async(lang:Lang):Promise<ProjectPage>=>{
 const first=await publicData<ProjectPage>(`projects?lang=${lang}&page=1&pageSize=24`);
 const size=Math.max(1,first.pageSize||24),pages=Math.ceil(first.totalCount/size);
 const items=[...first.items];
 for(let page=2;page<=pages;page++){
  const next=await publicData<ProjectPage>(`projects?lang=${lang}&page=${page}&pageSize=24`);
  if(!next.items.length)break;
  items.push(...next.items);
 }
 return {...first,items};
});
