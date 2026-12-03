import SiteImage from '@/components/construction/site-image';
import PortfolioLink from '@/components/construction/portfolio-link';
import { seo } from '@/lib/seo';
import StructuredData from '@/components/construction/structured-data';
import GuideLinks from '@/components/construction/guide-links';
import { homeData, siteData } from '@/lib/construction-server';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { imageUrl, language } from '@/lib/construction';
import { section } from '@/lib/corporate-content';
import Header from '@/components/construction/header';
import Footer from '@/components/construction/footer';
import HomeSection from '@/components/construction/home-sections';
import Unavailable from '@/components/construction/unavailable';
export const dynamic='force-dynamic';
export async function generateMetadata({searchParams}:{searchParams:Promise<{lang?:string}>}){const lang=language((await searchParams).lang),home=await siteData(lang),hero=section(home,'la-hero');return seo('/',lang,lang==='en'?'LA Construction | Construction, Renovation & Interior Finishing':'LA Construction | مقاولات وتشطيبات وتجديد',hero?.description?.slice(0,160)||(lang==='en'?'Explore construction, renovation and interior finishing services. View projects and request a project quotation.':'استكشف خدمات المقاولات والتشطيبات وتجديد المساحات، شاهد المشاريع وشاركنا تفاصيل مشروعك لطلب عرض سعر.'),'/assets/hero-drone.webp')}
export default async function Home({searchParams}:{searchParams:Promise<{lang?:string}>}){
 const lang=language((await searchParams).lang),en=lang==='en';const {home,projects}=await homeData(lang),hero=section(home,'la-hero'),slide=home?.sliders[0];
 const internal=new Set(['la-hero','la-about-story','la-values','la-process','la-service-cta','la-contact','la-footer','la-cta']);
 const sections=(home?.sections||[]).filter(s=>s.sectionKey.startsWith('la-')&&s.showOnHome!==false&&!internal.has(s.sectionKey)).sort((a,b)=>Number(a.sectionKey==='la-testimonials')-Number(b.sectionKey==='la-testimonials')||(a.sortOrder||0)-(b.sortOrder||0)||a.id-b.id);
 const photo='/assets/hero-drone.webp';const title=slide?.title||hero?.title;
 return <div className="la-site" dir={en?'ltr':'rtl'} lang={lang}><a className="la-skip" href="#main">{en?'Skip to content':'انتقل للمحتوى'}</a><Header lang={lang} logoUrl={imageUrl(home?.logoUrl)}/><main id="main">{!home?<Unavailable lang={lang}/>:<>{hero&&hero.showOnHome!==false&&title&&<section className="la-hero la-hero-air la-hero-drawing"><div className="la-hero-sheet">
 <div className="la-hero-copy"><div className="la-hero-text">
 <h1><span>{en?'Built with precision.':'نبني بإتقان.'}</span><span>{en?'From the ground up.':'من الأساس للتسليم.'}</span></h1>
 <p>{en?'Construction and finishing, with engineering oversight from the first step to handover.':'مقاولات وتشطيبات متكاملة، بإشراف هندسي من أول خطوة حتى التسليم.'}</p>
 <div className="la-hero-actions"><Link className="la-button" href={`/projects?lang=${lang}`}>{en?'Explore our work':'استكشف أعمالنا'}<ArrowUpRight size={18}/></Link><PortfolioLink lang={lang} hero/></div>
 </div></div>
 <figure className="la-hero-visual"><div className="la-hero-photo"><SiteImage src={photo} alt={en?'Aerial view of the Purity project during construction':'لقطة جوية لمشروع بيورتي أثناء التنفيذ'} sizes="(max-width:900px) 92vw, 54vw" width={1647} height={662} loading="eager" fetchPriority="high"/></div><svg className="la-photo-register" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 10V0H10M90 0H100V10M100 90V100H90M10 100H0V90"/></svg></figure>
 <svg className="la-plan-trace" viewBox="0 0 420 320" aria-hidden="true"><path d="M24 24H396V296H24ZM24 96H154V24M154 96V190H24M154 190H280V296M280 190V96H396M154 96H222V24M280 96H330V24M74 190V296M24 238H74M154 250H280M330 190H396"/><path d="M154 148a42 42 0 0 1 42 42M280 250a44 44 0 0 1 44-44"/></svg>
 </div></section>}<StructuredData home={home} lang={lang}/><div id="la-home-content">{sections.map(s=><HomeSection key={s.id} content={s} lang={lang} projects={projects}/>)}</div><GuideLinks lang={lang}/></>}</main><Footer lang={lang}/></div>;
}
