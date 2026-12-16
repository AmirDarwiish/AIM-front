import SiteImage from './site-image';
import WhatsAppButton from './whatsapp-button';
import Link from 'next/link';
import {ArrowUpRight,Phone} from 'lucide-react';
import {siteData} from '@/lib/construction-server';
import {imageUrl,linkUrl} from '@/lib/construction';
import type {Lang} from '@/lib/public-api';

export default async function Footer({lang,showContactLink=true}:{lang:Lang;showContactLink?:boolean}){
 const en=lang==='en',home=await siteData(lang);
 const socials=[['Instagram',home?.instagramUrl],['LinkedIn',home?.linkedinUrl],['WhatsApp',home?.whatsappUrl]].filter(([,url])=>linkUrl(url));
 const hasContact=!!(home?.contactEmail||home?.contactPhone||socials.length);
 return <><WhatsAppButton phone={home?.contactPhone} url={home?.whatsappUrl} lang={lang}/><footer className="la-corporate-footer la-footer-modern">
  <div className="la-wrap">
   <div className="la-footer-heading">
    <div className="la-footer-identity"><Link href={`/?lang=${lang}`} className="la-brand"><SiteImage fallbackKind="brand" sizes="48px" src={imageUrl(home?.logoUrl)||'/assets/la-mark.svg'} alt="" width="48" height="54"/><span><b>LA</b> CONSTRUCTION</span></Link><p className="la-footer-desktop-label la-footer-brand-note">{en?'Construction and finishing, with engineering oversight from planning to handover.':'مقاولات وتشطيبات بإشراف هندسي، من التخطيط لحد التسليم.'}</p></div>
   </div>
   <div className={`la-footer-directory ${hasContact?'has-contact':''}`}>
    <div><h3><span className="la-footer-mobile-label">{en?'Explore':'اكتشف'}</span><span className="la-footer-desktop-label">{en?'Site links':'روابط الموقع'}</span></h3><nav aria-label={en?'Footer navigation':'روابط الموقع'}>{[['/about',en?'About the company':'عن الشركة'],['/services',en?'Our services':'خدماتنا'],['/projects',en?'Our projects':'مشاريعنا'],['/guides',en?'Project guides':'أدلة المشروع'],['/portfolio',en?'Company portfolio':'بورتفوليو الشركة'],...(showContactLink?[['/contact',en?'Contact':'تواصل معنا']]:[])].map(([path,label])=><Link href={`${path}?lang=${lang}`} key={path}>{label}</Link>)}</nav></div>
    {hasContact&&<div className="la-footer-contact"><h3>{en?'Connect':'لنتواصل'}</h3>{home?.contactEmail&&<a dir="ltr" href={`mailto:${home.contactEmail}`}>{home.contactEmail}</a>}{home?.contactPhone&&<a className="la-footer-phone" href={`tel:${home.contactPhone.replace(/[^+\d]/g,'')}`}><Phone className="la-footer-desktop-label" size={16} aria-hidden="true"/><bdi dir="ltr">{home.contactPhone}</bdi></a>}{socials.length>0&&<nav aria-label={en?'Social media':'التواصل الاجتماعي'}>{socials.map(([name,url])=><a key={name} href={linkUrl(url)} target="_blank" rel="noopener noreferrer">{name}<ArrowUpRight size={14} aria-hidden="true"/></a>)}</nav>}</div>}
   </div>
   <div className="la-footer-base"><small>© {new Date().getFullYear()} LA Construction</small></div>
  </div>
 </footer></>;
}
