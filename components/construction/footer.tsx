import SiteImage from './site-image';
import WhatsAppButton from './whatsapp-button';
import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import {siteData} from '@/lib/construction-server';
import {imageUrl,linkUrl} from '@/lib/construction';
import type {Lang} from '@/lib/public-api';

export default async function Footer({lang,showContactLink=true}:{lang:Lang;showContactLink?:boolean}){
 const en=lang==='en',home=await siteData(lang);
 const socials=[['Instagram',home?.instagramUrl],['LinkedIn',home?.linkedinUrl],['WhatsApp',home?.whatsappUrl]].filter(([,url])=>linkUrl(url));
 const hasContact=!!(home?.contactEmail||home?.contactPhone||socials.length);
 const company=[['/about',en?'About the company':'عن الشركة'],['/portfolio',en?'Company portfolio':'بورتفوليو الشركة']];
 const work=[['/services',en?'Our services':'خدماتنا'],['/projects',en?'Our projects':'مشاريعنا'],['/guides',en?'Project guides':'أدلة المشروع']];
 const linkList=(items:string[][])=>items.map(([path,label])=><Link href={`${path}?lang=${lang}`} key={path}>{label}</Link>);
 const contactItems=<>{home?.contactEmail&&<a dir="ltr" href={`mailto:${home.contactEmail}`}>{home.contactEmail}</a>}{home?.contactPhone&&<a dir="ltr" href={`tel:${home.contactPhone.replace(/[^+\d]/g,'')}`}>{home.contactPhone}</a>}{socials.length>0&&<nav aria-label={en?'Social media':'التواصل الاجتماعي'}>{socials.map(([name,url])=><a key={name} href={linkUrl(url)} target="_blank" rel="noopener noreferrer">{name}<ArrowUpRight size={14} aria-hidden="true"/></a>)}</nav>}</>;
 const copyright=<small>© {new Date().getFullYear()} LA Construction</small>;
 return <><WhatsAppButton phone={home?.contactPhone} url={home?.whatsappUrl} lang={lang}/><footer className="la-corporate-footer la-footer-modern">
  <div className="la-wrap la-footer-legacy-wrap">
   <div className="la-footer-heading">
    <div className="la-footer-identity"><Link href={`/?lang=${lang}`} className="la-brand"><SiteImage fallbackKind="brand" sizes="48px" src={imageUrl(home?.logoUrl)||'/assets/la-mark.svg'} alt="" width="48" height="54"/><span><b>LA</b> CONSTRUCTION</span></Link></div>
   </div>
   <div className={`la-footer-directory ${hasContact?'has-contact':''}`}>
    <div><h3><span className="la-footer-mobile-label">{en?'Explore':'اكتشف'}</span><span className="la-footer-desktop-label">{en?'Site links':'روابط الموقع'}</span></h3><nav aria-label={en?'Footer navigation':'روابط الموقع'}>{[['/about',en?'About the company':'عن الشركة'],['/services',en?'Our services':'خدماتنا'],['/projects',en?'Our projects':'مشاريعنا'],['/guides',en?'Project guides':'أدلة المشروع'],['/portfolio',en?'Company portfolio':'بورتفوليو الشركة'],...(showContactLink?[['/contact',en?'Contact':'تواصل معنا']]:[])].map(([path,label])=><Link href={`${path}?lang=${lang}`} key={path}>{label}</Link>)}</nav></div>
    {hasContact&&<div className="la-footer-contact"><h3>{en?'Connect':'لنتواصل'}</h3>{contactItems}</div>}
   </div>
   <div className="la-footer-base">{copyright}</div>
  </div>
  <div className="la-wrap la-footer-editorial">
   <div className="la-footer-sitemap">
    <div><h3>{en?'Company':'الشركة'}</h3><nav aria-label={en?'Company links':'روابط الشركة'}>{linkList(company)}</nav></div>
    <div><h3>{en?'Services & projects':'خدماتنا ومشاريعنا'}</h3><nav aria-label={en?'Services and project links':'روابط الخدمات والمشاريع'}>{linkList(work)}</nav></div>
    {(hasContact||showContactLink)&&<div className="la-footer-contacts-flat"><h3>{en?'Contact':'التواصل'}</h3>{contactItems}{showContactLink&&<Link href={`/contact?lang=${lang}`}>{en?'Contact page':'صفحة التواصل'}<ArrowUpRight size={14} aria-hidden="true"/></Link>}</div>}
   </div>
   <div className="la-footer-signature" aria-hidden="true" dir="ltr">LA CONSTRUCTION</div>
   <div className="la-footer-base">{copyright}</div>
  </div>
 </footer></>;
}
