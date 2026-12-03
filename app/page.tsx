import SiteImage from '@/components/construction/site-image';
import PortfolioLink from '@/components/construction/portfolio-link';
import { seo } from '@/lib/seo';
import StructuredData from '@/components/construction/structured-data';
import GuideLinks from '@/components/construction/guide-links';
import { homeData, siteData } from '@/lib/construction-server';
import Link from 'next/link';
import ProjectPhotoScene from '@/components/construction/project-photo-scene';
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
 return <div className="la-site" dir={en?'ltr':'rtl'} lang={lang}><a className="la-skip" href="#main">{en?'Skip to content':'انتقل للمحتوى'}</a><Header lang={lang} logoUrl={imageUrl(home?.logoUrl)}/><main id="main">{!home?<Unavailable lang={lang}/>:<>{hero&&hero.showOnHome!==false&&title&&<section className="la-hero la-hero-dimensional"><div className="la-hero-composition">
 <div className="la-hero-copy"><div className="la-hero-text">
 <h1><span>{en?'Built with precision.':'نبني بإتقان.'}</span><span>{en?'Made to last.':'لنترك أثرًا.'}</span></h1>
 <p>{en?'From the first drawing to the final detail. Construction and finishing with engineering oversight at every step.':'من أول خط في الرسم لآخر تفصيلة في التنفيذ. مقاولات وتشطيبات بإشراف هندسي في كل خطوة.'}</p>
 <div className="la-hero-actions"><Link className="la-button" href={`/projects?lang=${lang}`}>{en?'Explore our work':'استكشف أعمالنا'}</Link><PortfolioLink lang={lang} hero/></div>
 </div></div>
 <div className="la-hero-studio"><ProjectPhotoScene>
 <Link href={`/projects/al-amir?lang=${lang}`} className="la-photo-plane la-photo-plane-back" aria-label={en?'Explore Al Amir construction project':'شاهد مشروع الأمير'}><SiteImage src="/assets/project-archive/al-amir-10.webp" alt={en?'Actual concrete structure at the Al Amir construction site':'الهيكل الخرساني الفعلي بموقع مشروع الأمير'} sizes="(max-width:900px) 38vw, 310px" width={1000} height={750} loading="eager"/></Link>
 <Link href={`/projects/purity?lang=${lang}`} className="la-photo-plane la-photo-plane-main" aria-label={en?'Explore Purity construction project':'شاهد مشروع بيورتي'}><SiteImage src={photo} alt={en?'Actual aerial photograph of the Purity construction site':'صورة جوية حقيقية من موقع مشروع بيورتي أثناء التنفيذ'} sizes="(max-width:900px) 86vw, 580px" width={1647} height={662} loading="eager" fetchPriority="high"/><span className="la-photo-project-name">{en?'Purity project':'مشروع بيورتي'}</span></Link>
 <Link href={`/projects/purity?lang=${lang}`} className="la-photo-plane la-photo-plane-detail" aria-label={en?'View construction stages of Purity project':'شاهد مراحل تنفيذ مشروع بيورتي'}><SiteImage src="/assets/project-archive/purity-4.webp" alt={en?'Actual overhead photograph documenting the foundation works at Purity':'صورة علوية حقيقية توثّق أعمال الأساسات في مشروع بيورتي'} sizes="(max-width:900px) 36vw, 230px" width={1000} height={750} loading="eager"/></Link>
 </ProjectPhotoScene></div>
 </div></section>}<StructuredData home={home} lang={lang}/><div id="la-home-content">{sections.map(s=><HomeSection key={s.id} content={s} lang={lang} projects={projects}/>)}</div><GuideLinks lang={lang}/></>}</main><Footer lang={lang}/></div>;
}
