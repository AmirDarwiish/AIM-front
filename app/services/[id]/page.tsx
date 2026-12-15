import PhotoPreview from '@/components/construction/photo-preview';
import { seo } from '@/lib/seo';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { notFound } from 'next/navigation';
import { projectCatalogue, siteData } from '@/lib/construction-server';
import { language, imageUrl } from '@/lib/construction';
import { serviceItems, section, contentParagraphs } from '@/lib/corporate-content';
import Header from '@/components/construction/header';
import Footer from '@/components/construction/footer';
import PageHero from '@/components/construction/page-hero';
import Unavailable from '@/components/construction/unavailable';
import Projects from '@/components/construction/projects';
import {projectsForService} from '@/lib/portfolio-content';
import type { Metadata } from 'next';
export const dynamic='force-dynamic';
type Props={params:Promise<{id:string}>;searchParams:Promise<{lang?:string}>};
export async function generateMetadata({params,searchParams}:Props):Promise<Metadata>{const lang=language((await searchParams).lang),home=await siteData(lang),id=(await params).id,item=serviceItems(home,lang).find(x=>String(x.id)===id);return seo(`/services/${encodeURIComponent(id)}`,lang,`${item?.title||(lang==='en'?'Service':'الخدمة')} | LA Construction`,item?.description?.slice(0,160)||'',imageUrl(item?.imageUrl))}
export default async function ServiceDetail({params,searchParams}:Props){
 const lang=language((await searchParams).lang),en=lang==='en',id=(await params).id,home=await siteData(lang),item=serviceItems(home,lang).find(i=>String(i.id)===id);
 if(!home)return <div className="la-site" lang={lang} dir={en?'ltr':'rtl'}><Header lang={lang}/><Unavailable lang={lang} path={`/services/${encodeURIComponent(id)}`}/><Footer lang={lang}/></div>;
 if(!item)notFound();
 const portfolio=await projectCatalogue(lang).catch(()=>null);
 const related=projectsForService(item.id,portfolio?.items||[]);
 const cta=section(home,'la-service-cta');
 const cover=imageUrl(item.imageUrl);
 return <div className="la-site" lang={lang} dir={en?'ltr':'rtl'}><Header lang={lang} logoUrl={imageUrl(home.logoUrl)}/><main>
  <PageHero lang={lang} parent={{href:'/services',label:en?'Services':'الخدمات'}} title={item.title} description={item.subtitle?.trim()!==item.description?.trim()?item.subtitle:undefined}/>
  {(item.description||cover)&&<section className={`la-wrap la-service-detail la-service-intro ${cover?'has-photo':''}`}>
   {item.description&&<div className="la-prose">{contentParagraphs(item.description).map((p,i)=><p key={i}>{p}</p>)}</div>}
   {cover&&<figure className="la-service-detail-photo"><PhotoPreview src={cover} alt={item.title} lang={lang}/></figure>}
  </section>}
  {!!related.length&&<section className="la-wrap la-service-projects" id="service-projects">
   <div className="la-section-head"><h2>{en?'Related projects':'مشاريع مرتبطة بالخدمة'}</h2></div>
   <Projects items={related} lang={lang}/>
  </section>}
  <section className="la-wrap la-project-end la-service-quote" id={related.length?undefined:'service-projects'}>
   <div><h2>{cta?.title||(en?'Discuss this service':'ناقش متطلبات الخدمة')}</h2></div>
   <Link className="la-button la-button-dark" href={`/contact?lang=${lang}&service=${item.id}`}>{cta?.buttonText||(en?'Request a quotation':'اطلب عرض سعر')}<ArrowUpRight size={18} aria-hidden="true"/></Link>
  </section>
 </main><Footer lang={lang}/></div>;
}
