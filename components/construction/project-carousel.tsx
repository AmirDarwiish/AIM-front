'use client';

import {useCallback,useEffect,useId,useRef,useSyncExternalStore,type ReactNode} from 'react';
import {useCardMotion} from './use-card-motion';
import useEmblaCarousel from 'embla-carousel-react';
import type {Lang} from '@/lib/public-api';

type Props={children:ReactNode;count:number;label:string;lang:Lang};

/** A language change resets the carousel, including its direction and selected project. */
export default function ProjectCarousel(props:Props){
 return <ProjectTrack key={props.lang} {...props}/>;
}

function ProjectTrack({children,count,label,lang}:Props){
 const en=lang==='en',id=useId();
 const [viewport,api]=useEmblaCarousel({align:'start',direction:en?'ltr':'rtl',containScroll:'trimSnaps',loop:false,duration:30,watchResize:typeof ResizeObserver!=='undefined',breakpoints:{'(max-width:760px)':{active:false}}});
 const motion=useCardMotion(count,en,true);
 const bind=useCallback((node:HTMLDivElement|null)=>{viewport(node);motion.track.current=node},[viewport,motion.track]);
 const reduced=useRef(false);
 const subscribe=useCallback((notify:()=>void)=>{
  if(!api)return()=>{};
  api.on('select',notify).on('reInit',notify);
  return()=>{api.off('select',notify).off('reInit',notify)};
 },[api]);
 const read=useCallback(()=>api?.selectedScrollSnap()??0,[api]);
 const desktopSelected=useSyncExternalStore(subscribe,read,()=>0);
 const readSnapCount=useCallback(()=>api?.scrollSnapList().length??count,[api,count]);
 const desktopSnaps=useSyncExternalStore(subscribe,readSnapCount,()=>count);
 const dotCount=motion.mobile?count:desktopSnaps;
 const pairView=!motion.mobile&&dotCount<count;
 const selected=motion.mobile?motion.active:desktopSelected;
 useEffect(()=>{
  const media=window.matchMedia('(prefers-reduced-motion:reduce)');
  const update=()=>{reduced.current=media.matches};update();
  if(media.addEventListener)media.addEventListener('change',update);else media.addListener(update);
  return()=>{if(media.removeEventListener)media.removeEventListener('change',update);else media.removeListener(update)};
 },[]);
 useEffect(()=>{
  if(!api)return;
  const slides=api.slideNodes();
  slides.forEach((slide,index)=>{slide.dataset.active=String(index===selected)});
  return()=>slides.forEach(slide=>{delete slide.dataset.active});
 },[api,selected]);
 const move=(next:boolean)=>{motion.pause();if(motion.mobile){motion.move(Math.max(0,Math.min(count-1,selected+(next?1:-1))));return}if(next)api?.scrollNext(reduced.current);else api?.scrollPrev(reduced.current)};
 return <div className="la-work-carousel" ref={motion.root} dir={en?'ltr':'rtl'} role="region" aria-roledescription={en?'carousel':'عارض مشاريع'} aria-label={label} data-ready={!!api} data-count={count}>
  <div ref={bind} className="la-work-viewport" id={id} onKeyDown={event=>{
   if(event.altKey||event.ctrlKey||event.metaKey)return;
   if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
    event.preventDefault();move(en?event.key==='ArrowRight':event.key==='ArrowLeft');
   }
  }}>{children}</div>
  {dotCount>1&&<div className="la-work-navigation">
   <div className="la-work-progress" aria-label={en?'Choose a project':'اختر مشروعًا'}>{Array.from({length:dotCount},(_,index)=><button key={index} type="button" aria-label={`${pairView?(en?'Show projects':'عرض المشاريع'):(en?'Show project':'عرض المشروع')} ${index+1}${pairView?`–${index+2}`:''}`} aria-current={selected===index?'true':undefined} aria-controls={id} onClick={()=>{motion.pause();if(motion.mobile)motion.move(index);else api?.scrollTo(index,reduced.current)}}><span/></button>)}</div>
  </div>}
 </div>;
}
