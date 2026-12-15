import SiteImage from './site-image';
import PhotoPreview from '@/components/construction/photo-preview';
import Link from 'next/link';
import { ArrowUpRight, ChevronDown, ClipboardCheck, Layers3, ScanLine } from 'lucide-react';
import { imageUrl, videoSource, type ProjectPage } from '@/lib/construction';
import type { Section, Lang } from '@/lib/public-api';
import Projects from './projects';
import ProjectCarousel from './project-carousel';
import {caseStudies} from '@/lib/portfolio-content';
import MobileCards from './mobile-cards';
import HomeServices from './home-services';
import MediaCarousel from './media-carousel';
import BeforeAfter from './before-after';
import { CtaContent } from './cta';
function Heading({content,lang,href}:{content:Section;lang:Lang;href?:string}){return <div className="la-section-head"><div>{content.subtitle&&<span className="la-eyebrow">{content.subtitle}</span>}{content.title&&<h2>{content.title}</h2>}{content.description&&<p className="la-section-description">{content.description}</p>}</div>{href&&<Link className="la-text-link" href={href}>{content.buttonText||(lang==='en'?'View all':'عرض الكل')}<ArrowUpRight size={19}/></Link>}</div>}
export default function HomeSection({content:s,lang,projects}:{content:Section;lang:Lang;projects:ProjectPage|null}){
 const en=lang==='en';
 if(s.sectionKey==='la-projects')return projects?.items.length?<section className="la-projects-band" data-section={s.sectionKey}><div className="la-wrap la-projects"><Heading content={{...s,buttonText:en?'Explore all projects':'استعرض المشاريع'}} lang={lang} href={`/projects?lang=${lang}`}/><ProjectCarousel count={projects.items.length} label={s.title||(en?'Our projects':'مشاريعنا')} lang={lang}><Projects items={projects.items.map(p=>({...p,summary:caseStudies[p.slug]?.[lang].summary||p.summary}))} lang={lang} featured/></ProjectCarousel></div></section>:null;
 if(s.sectionKey==='la-services')return s.items.length?<section className="la-services-band" data-section={s.sectionKey}><div className="la-wrap"><Heading content={{...s,buttonText:s.buttonText||(en?'All services':'كل الخدمات')}} lang={lang} href={`/services?lang=${lang}`}/><MobileCards count={s.items.length} label={s.title||(en?'Services':'الخدمات')} lang={lang} autoAdvance><HomeServices items={s.items} lang={lang}/></MobileCards></div></section>:null;
 if(s.sectionKey==='la-about')return s.title||s.description?<section className={`la-wrap la-home-intro ${imageUrl(s.imageUrl)?'has-image':''}`} data-section={s.sectionKey}>{imageUrl(s.imageUrl)&&<figure className="la-intro-image"><PhotoPreview src={imageUrl(s.imageUrl)!} alt={s.title||''} lang={lang}/></figure>}<div className="la-intro-content"><div>{s.subtitle&&<span className="la-eyebrow">{s.subtitle}</span>}{s.title&&<h2>{/^(شريكك في بناء مستقبل أفضل|Your partner in building a better future)\.?$/i.test(s.title)?(en?'Engineering oversight. Clear execution.':'إشراف هندسي. وتنفيذ واضح.'):s.title}</h2>}</div><div>{s.description&&<p className="la-lead">{en?'Construction and finishing brought together through engineering oversight, trade coordination and clear follow-up from planning to handover.':'مقاولات وتشطيبات يجمعها إشراف هندسي وتنسيق بين التخصصات، ومتابعة واضحة من التخطيط إلى التسليم.'}</p>}<ul className="la-home-assurance">{(en?[[ClipboardCheck,'Defined work scope'],[Layers3,'Coordinated trades'],[ScanLine,'Site follow-up']] as const:[[ClipboardCheck,'نطاق أعمال واضح'],[Layers3,'تنسيق بين التخصصات'],[ScanLine,'متابعة التنفيذ بالموقع']] as const).map(([Icon,label])=><li key={label}><Icon className="la-home-symbol" aria-hidden="true"/>{label}</li>)}</ul><div className="la-company-links"><Link className="la-text-link" href={`/about?lang=${lang}`}>{s.buttonText||(en?'About the company':'عن الشركة')}<ArrowUpRight size={19}/></Link></div></div></div></section>:null;
 if(s.sectionKey==='la-testimonials'||s.sectionKey==='la-films'){
  const film=s.sectionKey==='la-films';const managedItems=s.items.filter(i=>film?!!videoSource(i.videoUrl):!!(i.description||imageUrl(i.imageUrl)||videoSource(i.videoUrl)));const items=managedItems;if(!items.length)return null;
  return <section className={`la-media-section ${film?'la-site-films':'la-client-stories'}`} data-section={s.sectionKey}><div className="la-wrap"><Heading content={s} lang={lang}/><MediaCarousel title={s.title||''} items={items} lang={lang} kind={film?'films':'testimonials'}/></div></section>;
 }
 if(s.sectionKey==='la-before-after'){const items=s.items.filter(i=>imageUrl(i.imageUrl)&&imageUrl(i.afterImageUrl));return items.length?<section className="la-wrap la-transformation-section" data-section={s.sectionKey}><Heading content={s} lang={lang}/><BeforeAfter items={items} lang={lang}/></section>:null;}
 if(s.sectionKey==='la-faq'){
  const priority=(title:string)=>/عرض سعر|quotation|quote/i.test(title)?0:/متابعة|follow|monitor/i.test(title)?1:/صور|photograph|photo/i.test(title)?2:3;
  const items=s.items.filter(i=>i.title&&i.description).sort((a,b)=>priority(a.title)-priority(b.title));
  return items.length?<section className="la-faq-band" data-section={s.sectionKey}><div className="la-wrap la-faq-section"><Heading content={s} lang={lang}/><div className="la-faq-list">{items.map(i=><details key={i.id}><summary><span>{en?i.title:i.title.replace(/LA\s*Construction/gi,'الشركة')}</span><span className="la-faq-toggle" aria-hidden="true"><ChevronDown className="la-home-symbol"/></span></summary><p>{i.description}</p></details>)}</div></div></section>:null;
 }
 if(s.sectionKey==='la-stats')return s.items.length?<section className="la-statistics-band" data-section={s.sectionKey}><div className="la-wrap"><Heading content={s} lang={lang}/><div className="la-company-statistics">{s.items.map(i=><article key={i.id}><strong>{i.title}</strong><p>{i.description}</p></article>)}</div></div></section>:null;
 if(s.sectionKey==='la-partners'){const items=s.items.filter(i=>imageUrl(i.imageUrl));return items.length?<section className="la-wrap la-partners-section" data-section={s.sectionKey}><Heading content={s} lang={lang}/><div className="la-partner-logos">{items.map(i=><SiteImage key={i.id} sizes="160px" src={imageUrl(i.imageUrl)!} alt={i.title} width="180" height="90" loading="lazy"/>)}</div></section>:null;}
 if(s.sectionKey==='la-cta')return <CtaContent content={s} lang={lang}/>;
 if(!s.title&&!s.description&&!s.items.length&&!imageUrl(s.imageUrl))return null;
 return <section className="la-wrap la-extra" data-section={s.sectionKey}><Heading content={s} lang={lang}/>{imageUrl(s.imageUrl)&&<SiteImage sizes="(max-width:760px) 100vw, 1200px" src={imageUrl(s.imageUrl)!} alt={s.title} width="1200" height="800" loading="lazy"/>}{s.items.map(i=><article key={i.id}><h3>{i.title}</h3><p>{i.description}</p>{imageUrl(i.imageUrl)&&<SiteImage sizes="(max-width:760px) 100vw, 900px" src={imageUrl(i.imageUrl)!} alt={i.title} width="900" height="600" loading="lazy"/>}</article>)}</section>;
}
