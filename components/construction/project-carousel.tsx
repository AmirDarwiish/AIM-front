'use client';

import {useCallback,useEffect,useId,useRef,useSyncExternalStore,type ReactNode} from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import {ArrowLeft,ArrowRight} from 'lucide-react';
import type {Lang} from '@/lib/public-api';

type Props={children:ReactNode;count:number;label:string;lang:Lang};

/** A language change resets the carousel, including its direction and selected project. */
export default function ProjectCarousel(props:Props){
 return <ProjectTrack key={props.lang} {...props}/>;
}

function ProjectTrack({children,count,label,lang}:Props){
 const en=lang==='en',id=useId();
 const [viewport,api]=useEmblaCarousel({align:'start',direction:en?'ltr':'rtl',containScroll:'trimSnaps',loop:false,duration:30});
 const reduced=useRef(false);
 const subscribe=useCallback((notify:()=>void)=>{
  if(!api)return()=>{};
  api.on('select',notify).on('reInit',notify);
  return()=>{api.off('select',notify).off('reInit',notify)};
 },[api]);
 const read=useCallback(()=>api?`${api.selectedScrollSnap()}:${Number(api.canScrollPrev())}:${Number(api.canScrollNext())}`:`0:0:${Number(count>1)}`,[api,count]);
 const snapshot=useSyncExternalStore(subscribe,read,()=>`0:0:${Number(count>1)}`);
 const [selected,previous,next]=snapshot.split(':').map(Number);
 useEffect(()=>{
  const media=window.matchMedia('(prefers-reduced-motion:reduce)');
  const update=()=>{reduced.current=media.matches};update();
  media.addEventListener('change',update);
  return()=>media.removeEventListener('change',update);
 },[]);
 useEffect(()=>{
  if(!api)return;
  const slides=api.slideNodes();
  slides.forEach((slide,index)=>{slide.dataset.active=String(index===selected)});
  return()=>slides.forEach(slide=>{delete slide.dataset.active});
 },[api,selected]);
 const move=(next:boolean)=>{if(next)api?.scrollNext(reduced.current);else api?.scrollPrev(reduced.current)};
 return <div className="la-work-carousel" dir={en?'ltr':'rtl'} role="region" aria-roledescription={en?'carousel':'عارض مشاريع'} aria-label={label} data-ready={!!api} data-count={count}>
  <div ref={viewport} className="la-work-viewport" id={id} onKeyDown={event=>{
   if(event.altKey||event.ctrlKey||event.metaKey)return;
   if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
    event.preventDefault();move(en?event.key==='ArrowRight':event.key==='ArrowLeft');
   }
  }}>{children}</div>
  {count>1&&<div className="la-work-navigation">
   <span className="la-work-counter" aria-live="polite" aria-atomic="true"><span className="la-work-sr-only">{en?'Project':'المشروع'} </span><b>{String(selected+1).padStart(2,'0')}</b><span aria-hidden="true">/</span><span>{String(count).padStart(2,'0')}</span></span>
   <div className="la-work-progress" aria-label={en?'Choose a project':'اختر مشروعًا'}>{Array.from({length:count},(_,index)=><button key={index} type="button" aria-label={`${en?'Show project':'عرض المشروع'} ${index+1}`} aria-current={selected===index?'true':undefined} onClick={()=>api?.scrollTo(index,reduced.current)}><span/></button>)}</div>
   <div className="la-work-arrows">
    <button type="button" aria-label={en?'Previous project':'المشروع السابق'} aria-controls={id} disabled={!previous} onClick={()=>move(false)}>{en?<ArrowLeft/>:<ArrowRight/>}</button>
    <button type="button" aria-label={en?'Next project':'المشروع التالي'} aria-controls={id} disabled={!next} onClick={()=>move(true)}>{en?<ArrowRight/>:<ArrowLeft/>}</button>
   </div>
  </div>}
 </div>;
}
