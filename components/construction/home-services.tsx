import Link from 'next/link';
import type {Item,Lang} from '@/lib/public-api';
import {imageUrl} from '@/lib/construction';
import {serviceImage} from '@/lib/service-images';
import SiteImage from './site-image';
import ArchitectureScene,{type SceneKind} from './architecture-scene';

/** One clear target per service card, with a concise scope taken from CMS copy. */
export default function HomeServices({items,lang}:{items:Item[];lang:Lang}){
 return <div className="la-service-grid la-home-service-grid">{items.map((item,index)=>{
  const image=imageUrl(serviceImage(item));
  const brief=item.description?.split(/\n\s*\n|\.\s/)[0];
  return <Link key={item.id} className="la-home-service-card" href={`/services/${item.id}?lang=${lang}#service-projects`}>
   <div className="la-service-model">{image?<SiteImage src={image} alt="" width={1000} height={750} sizes="(max-width:760px) 86vw, (max-width:1000px) 46vw, 32vw" loading="lazy"/>:<ArchitectureScene kind={(['structure','interior','terraces'] as SceneKind[])[index%3]}/>}</div>
   <div className="la-service-copy"><h3>{item.title}</h3>{brief&&<p>{brief}</p>}<span className="la-home-card-link">{lang==='en'?'Service & related work':'الخدمة وسابقة الأعمال'}<span aria-hidden="true">+</span></span></div>
  </Link>;
 })}</div>;
}
