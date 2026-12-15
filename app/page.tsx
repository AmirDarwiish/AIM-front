import SiteImage from '@/components/construction/site-image';
import PortfolioLink from '@/components/construction/portfolio-link';
import { seo } from '@/lib/seo';
import StructuredData from '@/components/construction/structured-data';
import GuideLinks from '@/components/construction/guide-links';
import { homeData, siteData } from '@/lib/construction-server';
import Link from 'next/link';
import ProjectPhotoScene from '@/components/construction/project-photo-scene';
import {homeSections} from '@/lib/home-sections';
import {homeSectionCopy} from '@/lib/home-copy';
import {IMAGE_CONFIG} from '@/lib/image-config';
import { imageUrl, language } from '@/lib/construction';
import { section } from '@/lib/corporate-content';
import Header from '@/components/construction/header';
import Footer from '@/components/construction/footer';
import HomeSection from '@/components/construction/home-sections';
import {HomeProcess,HomeStart} from '@/components/construction/home-journey';
import Unavailable from '@/components/construction/unavailable';
export const dynamic='force-dynamic';
export async function generateMetadata({searchParams}:{searchParams:Promise<{lang?:string}>}){const lang=language((await searchParams).lang),home=await siteData(lang),hero=section(home,'la-hero');return seo('/',lang,lang==='en'?'LA Construction | Construction, Renovation & Interior Finishing':'LA Construction | مقاولات وتشطيبات وتجديد',hero?.description?.slice(0,160)||(lang==='en'?'Explore construction, renovation and interior finishing services. View projects and request a project quotation.':'استكشف خدمات المقاولات والتشطيبات وتجديد المساحات، شاهد المشاريع وشاركنا تفاصيل مشروعك لطلب عرض سعر.'),'/assets/hero-drone.webp')}
export default async function Home({searchParams}:{searchParams:Promise<{lang?:string}>}){
 const lang=language((await searchParams).lang),en=lang==='en';const {home,projects}=await homeData(lang),hero=section(home,'la-hero'),slide=home?.sliders[0];
 const sections=homeSections(home?.sections||[]).map(section=>homeSectionCopy(section,lang));
 const coreKeys=['la-services','la-about','la-projects'];
 const core=coreKeys.flatMap(key=>sections.filter(s=>s.sectionKey===key));
 const supporting=sections.filter(s=>!coreKeys.includes(s.sectionKey));
 const photo='/assets/home/drone-enhanced.webp';const title=slide?.title||hero?.title;
 return <div className="la-site la-home" dir={en?'ltr':'rtl'} lang={lang}><a className="la-skip" href="#main">{en?'Skip to content':'انتقل للمحتوى'}</a><Header lang={lang} logoUrl={imageUrl(home?.logoUrl)}/><main id="main">{!home?<Unavailable lang={lang}/>:<>{hero&&hero.showOnHome!==false&&title&&<section className="la-hero la-hero-dimensional"><div className="la-hero-composition">
 <div className="la-hero-copy"><div className="la-hero-text">
 <h1><span>{en?'Built with precision.':'نبني بإتقان.'}</span>{' '}<span>{en?'Made to last.':'لنترك أثرًا.'}</span></h1>
 <p>{en?'Construction and finishing, with engineering oversight from the first drawing to handover.':'مقاولات وتشطيبات بإشراف هندسي، من أول رسم لحد التسليم.'}</p>
 <div className="la-hero-actions"><Link className="la-button" href={`/projects?lang=${lang}`}>{en?'Explore our work':'استكشف أعمالنا'}</Link><PortfolioLink lang={lang} hero/></div>
 </div></div>
 <div className="la-hero-studio"><ProjectPhotoScene>
 <Link href={`/projects/al-amir?lang=${lang}`} className="la-photo-plane la-photo-plane-back" aria-label={en?'Explore Al Amir construction project':'شاهد مشروع الأمير'}><SiteImage src="/assets/home/al-amir-overview-enhanced.webp" quality={IMAGE_CONFIG.heroQuality} alt={en?'Elevated photograph of the Al Amir industrial site':'لقطة علوية لموقع مشروع الأمير'} sizes="(max-width:900px) 38vw, 310px" width={1448} height={1086} loading="eager"/></Link>
 <Link href={`/projects/purity?lang=${lang}`} className="la-photo-plane la-photo-plane-main" aria-label={en?'Explore Purity construction project':'شاهد مشروع بيورتي'}><SiteImage src={photo} quality={IMAGE_CONFIG.heroQuality} alt={en?'Actual aerial photograph of the Purity construction site':'صورة جوية حقيقية من موقع مشروع بيورتي أثناء التنفيذ'} sizes="(max-width:900px) 86vw, 580px" width={1868} height={842} loading="eager" fetchPriority="high"/></Link>
 <Link href={`/projects/al-amir?lang=${lang}`} className="la-photo-plane la-photo-plane-detail" aria-label={en?'View Al Amir building facade':'شاهد واجهة مشروع الأمير'}><SiteImage src="/assets/home/al-amir-facade-retouched.webp" quality={IMAGE_CONFIG.heroQuality} alt={en?'Retouched photograph of the Al Amir building facade':'صورة محسّنة لواجهة مبنى مشروع الأمير'} sizes="(max-width:900px) 36vw, 230px" width={1448} height={1086} loading="eager"/></Link>
 </ProjectPhotoScene></div>
 </div></section>}<StructuredData home={home} lang={lang}/><div id="la-home-content">{core.map(s=><HomeSection key={s.id} content={s} lang={lang} projects={projects}/>)}<HomeProcess lang={lang}/><GuideLinks lang={lang}/>{supporting.map(s=><HomeSection key={s.id} content={s} lang={lang} projects={projects}/>) }<HomeStart lang={lang}/></div></>}</main><Footer lang={lang} compactIdentity showProjectLink={false}/></div>;
}
