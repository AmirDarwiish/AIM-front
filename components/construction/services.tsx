import SiteImage from './site-image';
import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import type {Item,Lang} from '@/lib/public-api';
import {imageUrl} from '@/lib/construction';
import {serviceImage} from '@/lib/service-images';
import {contentParagraphs} from '@/lib/corporate-content';

export default function Services({items,lang}:{items:Item[];lang:Lang}){
 return <div className="la-services-catalogue">{items.map(item=>{
  const image=imageUrl(serviceImage(item));
  const summary=contentParagraphs(item.description)[0];
  return <article key={item.id}><Link className="la-service-card-hit" href={`/services/${item.id}?lang=${lang}`} aria-label={item.title}>
   {image&&<span className="la-service-cover"><SiteImage src={image} alt="" width={1000} height={700} sizes="(max-width:760px) 90vw, 46vw" loading="lazy" decoding="async"/></span>}
   <div className="la-service-copy"><h2>{item.title}</h2>{summary&&<p>{summary}</p>}<span className="la-service-card-direction" aria-hidden="true"><ArrowUpRight size={20}/></span></div>
  </Link></article>;
 })}</div>;
}
