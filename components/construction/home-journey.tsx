import Link from 'next/link';
import {ClipboardList,Files,Layers3,Ruler,MapPin,CheckCheck,ArrowDown} from 'lucide-react';
import type {Lang} from '@/lib/public-api';

/** Schematic section of a frame: foundations, columns, beams and slab share one datum. */
function FrameSection(){return <svg viewBox="0 0 520 360" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
 <defs><linearGradient id="la-frame-face" x1="0" y1="0" x2="1" y2="1"><stop stopColor="var(--la-frame-highlight)"/><stop offset="1" stopColor="var(--la-frame-fill)"/></linearGradient><pattern id="la-section-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v7" stroke="currentColor" strokeWidth="1"/></pattern></defs>
 <g className="la-frame-depth" stroke="var(--la-frame-edge)" strokeWidth="2" fill="var(--la-frame-side)">
 <path d="m56 94 20-20h408l-20 20Zm408 0 20-20v12l-20 20Zm-408 96 20-20h408l-20 20Zm408 0 20-20v12l-20 20Z"/>
 <path d="m74 106 12-12v172l-12 12Zm128 0 12-12v172l-12 12Zm128 0 12-12v172l-12 12Zm128 0 12-12v172l-12 12Z"/>
 </g>
 <g className="la-drawing-secondary" stroke="currentColor" strokeWidth=".7"><path d="M68 56v256M196 56v256M324 56v256M452 56v256" strokeDasharray="5 6"/><path d="M40 290h438M40 94h438M40 190h438" strokeDasharray="5 6"/></g>
 <g stroke="currentColor" strokeWidth="1.5" fill="url(#la-frame-face)"><path d="M54 278h28v12H54zM182 278h28v12h-28zM310 278h28v12h-28zM438 278h28v12h-28z"/><path d="M62 106h12v172H62zM190 106h12v172h-12zM318 106h12v172h-12zM446 106h12v172h-12z"/><path d="M56 94h408v12H56zM56 190h408v12H56z"/></g>
 <g stroke="currentColor" strokeWidth="1.2"><path d="M80 278h104M208 278h104M336 278h104M82 202v76M178 202v76M210 202v76M306 202v76M338 202v76M434 202v76"/><path d="M82 254h96M210 254h96M338 254h96"/></g>
 <g className="la-drawing-dimensions" stroke="currentColor" strokeWidth=".8"><path d="M68 323h384M68 315v16M196 315v16M324 315v16M452 315v16M474 100v184M468 100h12M468 196h12M468 284h12"/><path d="m64 327 8-8m120 8 8-8m120 8 8-8m120 8 8-8m22-215 8-8m-8 104 8-8m-8 96 8-8"/></g>
 <g className="la-drawing-axis" fill="currentColor"><circle cx="68" cy="46" r="2.5"/><circle cx="196" cy="46" r="2.5"/><circle cx="324" cy="46" r="2.5"/><circle cx="452" cy="46" r="2.5"/></g>
 </svg>}
export function HomeProcess({lang}:{lang:Lang}){
 const en=lang==='en';
 const steps=en?[
  ['Understand the site','Review the site, your priorities and the available drawings.'],
  ['Define the scope','Agree the work, materials, exclusions and programme.'],
  ['Coordinate execution','Coordinate trades and inspect stages before the next begins.'],
  ['Review and hand over','Inspect the work and address observations within the agreed scope.'],
 ]:[
  ['نفهم المكان والاحتياج','نراجع الموقع وأولوياتك والرسومات المتاحة.'],
  ['نحدد نطاق الأعمال','نوضّح البنود والخامات والاستثناءات والبرنامج المتفق عليه.'],
  ['ننسّق التنفيذ والمتابعة','ننسّق التخصصات ونراجع كل مرحلة قبل بدء اللي بعدها.'],
  ['نراجع ونسلّم','نعاين الأعمال ونعالج الملاحظات حسب نطاق التعاقد.'],
 ];
 return <section className="la-home-process" aria-labelledby="la-process-title"><div className="la-wrap">
  <div className="la-home-process-intro"><span className="la-home-kicker">{en?'Our process':'طريقة العمل'}</span><h2 id="la-process-title">{en?'From planning to handover':'من التخطيط إلى التسليم'}</h2><p>{en?'The same team follows the drawings, coordinates the trades and checks the work on site.':'فريق واحد يتابع الرسومات، وينسّق التخصصات، ويراجع التنفيذ في الموقع.'}</p><figure className="la-home-section-drawing"><FrameSection/><figcaption>{en?'From the plan to coordinated execution':'من المخطط إلى تنسيق التنفيذ'}</figcaption></figure></div>
  <ol className="la-home-process-steps">{steps.map(([title,description],index)=>{const Icon=[MapPin,Ruler,Layers3,CheckCheck][index];return <li key={title}><span className="la-home-step" aria-hidden="true"><Icon/></span><div><h3>{title}</h3><p>{description}</p></div>{index<steps.length-1&&<span className="la-process-connector" aria-hidden="true"><ArrowDown/></span>}</li>})}</ol>
 </div></section>;
}
export function HomeStart({lang}:{lang:Lang}){
 const en=lang==='en';const prepare=en?[
  [Ruler,'The space','Type, location and approximate area.'],
  [Layers3,'The work','Construction, finishing or renovation.'],
  [Files,'What is available','Drawings, photographs or an initial brief.'],
 ] as const:[
  [Ruler,'المكان','نوع المكان، الموقع، والمساحة التقريبية.'],
  [Layers3,'الأعمال','إنشاءات، تشطيب، أو تجديد.'],
  [Files,'المتاح عندك','رسومات أو صور أو فكرة مبدئية.'],
 ] as const;
 return <section className="la-home-start la-wrap" aria-labelledby="la-start-title"><div className="la-home-start-heading"><span className="la-home-kicker"><ClipboardList className="la-home-symbol" aria-hidden="true"/>{en?'YOUR FIRST STEP':'خطوتك الأولى'}</span><h2 id="la-start-title">{en?'Have drawings or site photographs?':'عندك رسومات أو صور للمكان؟'}</h2><p>{en?'Prepare these details. We will discuss the available drawings and photographs during follow-up.':'جهّز التفاصيل دي، ونناقش الرسومات والصور معاك أثناء المتابعة.'}</p></div><div className="la-home-prepare">{prepare.map(([Icon,title,description])=><div key={title}><Icon className="la-home-symbol" aria-hidden="true"/><div><h3>{title}</h3><p>{description}</p></div></div>)}</div><Link className="la-button la-home-start-action" href={`/contact?lang=${lang}`}>{en?'Discuss your project scope':'ناقش نطاق مشروعك'}</Link></section>;
}
