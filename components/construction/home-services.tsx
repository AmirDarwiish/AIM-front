import Link from 'next/link';
import {FileSearch} from 'lucide-react';
import type {Item,Lang} from '@/lib/public-api';
import {imageUrl} from '@/lib/construction';
import {serviceImage} from '@/lib/service-images';
import SiteImage from './site-image';
import ArchitectureScene,{type SceneKind} from './architecture-scene';

const scopes:Record<number,Record<Lang,string>>={
 27:{ar:'الهياكل الخرسانية والمباني، من التأسيس إلى استكمال العناصر الإنشائية.',en:'Concrete structures and masonry, from foundations to structural work.'},
 28:{ar:'تجهيز الأسطح والتشطيبات الداخلية والخارجية، حسب نطاق الأعمال المتفق عليه.',en:'Surface preparation and interior and exterior finishes within the agreed scope.'},
 29:{ar:'تنسيق الفراغات والخامات والإضاءة، وربط التصميم بالتنفيذ.',en:'Spaces, materials and lighting, with design decisions connected to execution.'},
 43:{ar:'تنسيق وتنفيذ مسارات الكهرباء والسباكة والأعمال الميكانيكية.',en:'Coordinated electrical, plumbing and mechanical installations.'},
 44:{ar:'تخطيط المراحل ومتابعة التنفيذ والكميات والجودة بالموقع.',en:'Stage planning and site follow-up on execution, quantities and quality.'},
};

const labels:Record<number,Record<Lang,string>>={
 27:{ar:'المقاولات والإنشاءات',en:'Construction'},28:{ar:'التشطيبات',en:'Finishing'},29:{ar:'التصميم الداخلي',en:'Interior design'},43:{ar:'الأعمال الكهروميكانيكية',en:'MEP works'},44:{ar:'الإشراف وإدارة المشاريع',en:'Project supervision'},
};
/** One destination and one short scope per homepage service. */
export default function HomeServices({items,lang}:{items:Item[];lang:Lang}){
 return <div className="la-service-grid la-home-service-grid">{items.map((item,index)=>{
  const image=imageUrl(serviceImage(item));
  const brief=scopes[item.id]?.[lang]||item.description?.split(/\n\s*\n|\.\s/)[0];
  return <Link key={item.id} className="la-home-service-card" href={`/services/${item.id}?lang=${lang}#service-projects`}>
   <div className="la-service-model">{image?<SiteImage src={image} alt="" width={1000} height={750} sizes="(max-width:760px) 86vw, (max-width:1000px) 46vw, 32vw" loading="lazy"/>:<ArchitectureScene kind={(['structure','interior','terraces'] as SceneKind[])[index%3]}/>}</div>
   <div className="la-service-copy"><div className="la-service-heading"><h3>{labels[item.id]?.[lang]||item.title}</h3></div>{brief&&<p>{brief}</p>}<span className="la-home-card-link">{lang==='en'?'Service & related work':'الخدمة وسابقة الأعمال'}<span className="la-home-action-disc" aria-hidden="true"><FileSearch className="la-home-action-icon"/></span></span></div>
  </Link>;
 })}</div>;
}
