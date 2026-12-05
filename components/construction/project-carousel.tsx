'use client';

import {useCallback,useEffect,useId,useRef,useSyncExternalStore,type ReactNode} from 'react';
import useEmblaCarousel from 'embla-carousel-react';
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
 const read=useCallback(()=>api?.selectedScrollSnap()??0,[api]);
 const selected=useSyncExternalStore(subscribe,read,()=>0);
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
   <div className="la-work-progress" aria-label={en?'Choose a project':'اختر مشروعًا'}>{Array.from({length:count},(_,index)=><button key={index} type="button" aria-label={`${en?'Show project':'عرض المشروع'} ${index+1}`} aria-current={selected===index?'true':undefined} aria-controls={id} onClick={()=>api?.scrollTo(index,reduced.current)}><span/></button>)}</div>
  </div>}
 </div>;
}
