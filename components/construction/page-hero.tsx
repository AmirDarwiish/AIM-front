import Link from 'next/link';
import type {Lang} from '@/lib/public-api';

export default function PageHero({lang,title,description,parent}:{lang:Lang;title:string;description?:string;parent?:{href:string;label:string}}){
 const en=lang==='en';
 return <section className="la-page-hero la-page-hero-compact"><div className="la-wrap">
  {parent&&<nav className="la-breadcrumb" aria-label={en?'Breadcrumb':'مسار الصفحة'}><Link href={`${parent.href}?lang=${lang}`}>{parent.label}</Link><span aria-hidden="true">/</span><span aria-current="page">{title}</span></nav>}
  <div className="la-page-heading"><div><h1>{title}</h1>{description&&<p className="la-lead">{description}</p>}</div></div>
 </div></section>;
}
