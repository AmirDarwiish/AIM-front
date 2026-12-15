import Link from 'next/link';
import {ArrowUpRight,Calculator,House,ClipboardList} from 'lucide-react';
import {guides} from '@/lib/construction-guides';
import type {Lang} from '@/lib/public-api';
const previews={
 'finishing-cost-checklist':{icon:Calculator,ar:['إزاي تقارن عروض التشطيب؟','راجع الخامات والكميات والاستثناءات قبل مقارنة السعر.'],en:['Compare finishing quotations','Check materials, quantities and exclusions before the price.']},
 'renovation-planning':{icon:House,ar:['جهّز المكان قبل التجديد','رتّب الأولويات وحدّد حالة المكان والأعمال المطلوبة.'],en:['Prepare for renovation','Set priorities and review the space before work begins.']},
 'turnkey-project-scope':{icon:ClipboardList,ar:['إيه اللي يشمله تسليم مفتاح؟','حدّد التوريد والتنفيذ والتجهيزات في نطاق مكتوب.'],en:['Define a turnkey scope','Clarify supply, installation and fixtures in writing.']},
} as const;
export default function GuideLinks({lang,index=false}:{lang:Lang;index?:boolean}){
 const en=lang==='en';
 return <section className={`la-wrap la-guides-section${index?' la-guides-index':''}`} aria-label={en?'Project guides':'أدلة المشروع'}>{!index&&<div className="la-section-head"><div><span className="la-eyebrow">{en?'Project guides':'أدلة المشروع'}</span><h2>{en?'Plan your project before work begins':'جهّز مشروعك قبل التنفيذ'}</h2><p className="la-section-description">{en?'Three practical guides to prepare your project brief.':'ثلاثة أدلة عملية تساعدك تجهّز احتياجات مشروعك.'}</p></div><Link className="la-text-link" href={`/guides?lang=${lang}`}>{en?'Explore the guides':'استعرض الأدلة'}<ArrowUpRight className="la-home-symbol" aria-hidden="true"/></Link></div>}
 <div className="la-home-guide-list">{guides.map(g=>{const preview=previews[g.slug as keyof typeof previews],Icon=preview?.icon||ClipboardList;return <Link className="la-home-guide-row" key={g.slug} href={`/guides/${g.slug}?lang=${lang}`}><span className="la-home-guide-icon"><Icon className="la-home-symbol" aria-hidden="true"/></span><div><h3>{preview?.[lang][0]||g[lang].title}</h3><p>{preview?.[lang][1]||g[lang].summary}</p></div><ArrowUpRight className="la-home-symbol la-home-link-arrow" aria-hidden="true"/></Link>})}</div></section>;
}
