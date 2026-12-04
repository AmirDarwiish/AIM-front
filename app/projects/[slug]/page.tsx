import { withArchivePhotos } from '@/lib/project-archive';
import { seo } from '@/lib/seo';
import { publicData } from '@/lib/construction-server';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { language, imageUrl, type Project } from '@/lib/construction';
import Header from '@/components/construction/header';
import Footer from '@/components/construction/footer';
import Gallery from '@/components/construction/gallery';
import ProjectStory from '@/components/construction/project-story';
import {siteData} from '@/lib/construction-server';
import {servicesForProject,withProjectEditorial} from '@/lib/portfolio-content';
import {serviceItems} from '@/lib/corporate-content';
export const dynamic='force-dynamic';
const getProject=cache(async(slug:string,lang:string)=>withProjectEditorial(withArchivePhotos(await publicData<Project>(`projects/${encodeURIComponent(slug)}?lang=${lang}`),lang),language(lang)));
type Props={params:Promise<{slug:string}>;searchParams:Promise<{lang?:string}>};
export async function generateMetadata({params,searchParams}:Props){const lang=language((await searchParams).lang),slug=(await params).slug;try{const p=await getProject(slug,lang);return seo(`/projects/${encodeURIComponent(slug)}`,lang,`${p.title} | LA Construction`,p.summary||p.description?.slice(0,160)||p.title,imageUrl(p.coverUrl));}catch{return {title:'Project | LA Construction',robots:{index:false}}}}

export default async function ProjectDetail({params,searchParams}:Props){
 const lang=language((await searchParams).lang),en=lang==='en';let p:Project;
 try{p=await getProject((await params).slug,lang)}catch(e){if((e as {status?:number}).status===404)notFound();throw e;}
 const home=await siteData(lang);const relatedServices=serviceItems(home,lang).filter(s=>servicesForProject(p).includes(s.id));
 const cover=imageUrl(p.coverUrl);const gallery=(p.assets||[]).filter(asset=>!cover||asset.kind!=='image'||imageUrl(asset.url)!==cover);const previewAssets=[...(cover?[{id:0,kind:'image' as const,url:p.coverUrl,caption:p.title}]:[]),...gallery];
 return <div className="la-site" dir={en?'ltr':'rtl'} lang={lang}><Header lang={lang} logoUrl={imageUrl(home?.logoUrl)}/><main><div className="la-wrap la-project-title"><Link className="la-text-link" href={`/projects?lang=${lang}`}><ArrowRight size={18} className="la-back-icon" aria-hidden="true"/>{en?'All projects':'كل المشاريع'}</Link><span className="la-eyebrow">{p.category||'LA CONSTRUCTION'}</span><h1>{p.title}</h1><p className="la-lead">{p.summary}</p>{!!relatedServices.length&&<nav className="la-service-tags" aria-label={en?'Project services':'خدمات المشروع'}>{relatedServices.map(s=><Link key={s.id} href={`/services/${s.id}?lang=${lang}#service-projects`}>{s.title}</Link>)}</nav>}{(p.location||p.year)&&<dl className="la-project-facts">{[[en?'Location':'الموقع',p.location],[en?'Year':'السنة',p.year]].filter(([,v])=>v).map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}</div>{imageUrl(p.coverUrl)&&<div className="la-project-cover"><Gallery assets={[{id:0,kind:'image',url:p.coverUrl,caption:p.title}]} lang={lang} previewAssets={previewAssets} cover/></div>}<section className="la-wrap la-story"><span className="la-eyebrow">{en?'THE PROJECT':'عن المشروع'}</span><div className="la-prose">{p.description?.split(/\r?\n+/).filter(text=>text.trim()).map((text,i)=><p key={i}>{text}</p>)}</div></section>{!!gallery.length&&<section className="la-wrap la-project-gallery"><div className="la-section-head"><h2>{en?'In the details.':'من تفاصيل المشروع.'}</h2><span>{en?'PHOTOGRAPHS & FILMS':'صور وفيديوهات'}</span></div><ProjectStory project={p} assets={gallery} previewAssets={previewAssets} lang={lang}/></section>}<section className="la-wrap la-project-end"><div><h2>{en?'Have a project in mind?':'عندك مشروع حابب تنفّذه؟'}</h2><p>{en?'Share your requirements and discuss the next steps with our team.':'شاركنا احتياجاتك وناقش مع فريقنا خطوات التنفيذ المناسبة.'}</p></div><Link className="la-button la-button-dark" href={`/contact?lang=${lang}`}>{en?'Discuss your project':'ناقش مشروعك'}</Link></section></main><Footer lang={lang}/></div>;
}
