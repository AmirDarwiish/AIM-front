import Link from 'next/link';
import {ClipboardList,Files,Layers3,Ruler} from 'lucide-react';
import type {Lang} from '@/lib/public-api';

/** Schematic section of a frame: foundations, columns, beams and slab share one datum. */
function FrameSection(){return <svg viewBox="0 0 520 360" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
 <defs><pattern id="la-section-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v7" stroke="currentColor" strokeWidth="1"/></pattern></defs>
 <g className="la-drawing-secondary" stroke="currentColor" strokeWidth=".7"><path d="M68 56v256M196 56v256M324 56v256M452 56v256" strokeDasharray="5 6"/><path d="M40 290h438M40 94h438M40 190h438" strokeDasharray="5 6"/></g>
 <g stroke="currentColor" strokeWidth="1.5" fill="url(#la-section-hatch)"><path d="M54 278h28v12H54zM182 278h28v12h-28zM310 278h28v12h-28zM438 278h28v12h-28z"/><path d="M62 106h12v172H62zM190 106h12v172h-12zM318 106h12v172h-12zM446 106h12v172h-12z"/><path d="M56 94h408v12H56zM56 190h408v12H56z"/></g>
 <g stroke="currentColor" strokeWidth="1.2"><path d="M80 278h104M208 278h104M336 278h104M82 202v76M178 202v76M210 202v76M306 202v76M338 202v76M434 202v76"/><path d="M82 254h96M210 254h96M338 254h96"/></g>
 <g className="la-drawing-dimensions" stroke="currentColor" strokeWidth=".8"><path d="M68 323h384M68 315v16M196 315v16M324 315v16M452 315v16M474 100v184M468 100h12M468 196h12M468 284h12"/><path d="m64 327 8-8m120 8 8-8m120 8 8-8m120 8 8-8m22-215 8-8m-8 104 8-8m-8 96 8-8"/></g>
 <g className="la-drawing-axis" fill="currentColor"><circle cx="68" cy="46" r="2.5"/><circle cx="196" cy="46" r="2.5"/><circle cx="324" cy="46" r="2.5"/><circle cx="452" cy="46" r="2.5"/></g>
 </svg>}
export function HomeProcess({lang}:{lang:Lang}){
 const en=lang==='en';
 const steps=en?[
  ['Understand the site','Review the space, use and priorities, together with the drawings and site information available.'],
  ['Define the scope','Review drawings and quantities, agree the work items and clarify materials, exclusions and the programme.'],
  ['Coordinate execution','Sequence the trades, follow up on site and review each stage before moving to the next.'],
  ['Review and hand over','Inspect the agreed work, record observations and address them against the contracted scope.'],
 ]:[
  ['نفهم المكان والاحتياج','نراجع طبيعة المكان واستخدامه وأولوياتك، والرسومات والمعلومات المتاحة عن الموقع.'],
  ['نحدد نطاق الأعمال','نراجع الرسومات والكميات، ونوضح البنود والخامات والاستثناءات والبرنامج المتفق عليه.'],
  ['ننسّق التنفيذ والمتابعة','نرتّب أعمال التخصصات، ونتابع التنفيذ بالموقع ونراجع المراحل قبل الانتقال لما بعدها.'],
  ['نراجع ونسلّم','نعاين الأعمال المتفق عليها، ونسجل الملاحظات ونعالجها وفق نطاق التعاقد.'],
 ];
 return <section className="la-home-process" aria-labelledby="la-process-title"><div className="la-wrap">
  <div className="la-home-process-intro"><span className="la-home-kicker">{en?'A CLEAR METHOD':'منهجية واضحة'}</span><h2 id="la-process-title">{en?'From drawing.':'من الرسمة.'}<br/><em>{en?'To site.':'إلى الموقع.'}</em></h2><p>{en?'A coordinated sequence connects the brief, the drawings and the work on site.':'تسلسل منظم يربط احتياجك بالرسومات، ويربط الرسومات بما يُنفّذ على الأرض.'}</p><figure className="la-home-section-drawing"><FrameSection/><figcaption>{en?'Structure · enclosure · coordination':'هيكل · مبانٍ · تنسيق'}</figcaption></figure></div>
  <ol className="la-home-process-steps">{steps.map(([title,description],index)=><li key={title}><span className="la-home-step" aria-hidden="true">{String(index+1).padStart(2,'0')}</span><div><h3>{title}</h3><p>{description}</p></div></li>)}</ol>
 </div></section>;
}
export function HomeStart({lang}:{lang:Lang}){
 const en=lang==='en';const prepare=en?[
  [Ruler,'The space','Its type, location and approximate area.'],
  [Layers3,'The work','Construction, finishing, renovation or a specific trade.'],
  [Files,'What is available','Drawings, site photographs or an initial brief.'],
 ] as const:[
  [Ruler,'المكان','نوع المكان وموقعه ومساحته التقريبية.'],
  [Layers3,'الأعمال','إنشاءات، تشطيب، تجديد أو تخصص محدد.'],
  [Files,'المتاح عندك','رسومات، صور للموقع أو تصور مبدئي.'],
 ] as const;
 return <section className="la-home-start la-wrap" aria-labelledby="la-start-title"><div className="la-home-start-heading"><span className="la-home-kicker"><ClipboardList className="la-home-symbol" aria-hidden="true"/>{en?'YOUR FIRST STEP':'خطوتك الأولى'}</span><h2 id="la-start-title">{en?'Have drawings or site photographs?':'عندك رسومات أو صور للمكان؟'}</h2><p>{en?'Start with a few clear details. We can discuss the available drawings and photographs during follow-up.':'ابدأ بتفاصيل بسيطة وواضحة، ونناقش معاك الرسومات والصور المتاحة أثناء المتابعة.'}</p><Link className="la-button" href={`/contact?lang=${lang}`}>{en?'Discuss your project scope':'ناقش نطاق مشروعك'}</Link></div><div className="la-home-prepare">{prepare.map(([Icon,title,description])=><div key={title}><Icon className="la-home-symbol" aria-hidden="true"/><div><h3>{title}</h3><p>{description}</p></div></div>)}</div></section>;
}
