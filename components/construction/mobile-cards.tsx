'use client';
import {useCallback,type ReactNode} from 'react';
import {useCardMotion} from './use-card-motion';
import type {Lang} from '@/lib/public-api';

type MobileCardsProps={children:ReactNode;count:number;label:string;lang:Lang;autoAdvance?:boolean};

/** A language change starts a fresh track, including its scroll and active dot. */
export default function MobileCards(props:MobileCardsProps){
 return <MobileCardTrack key={props.lang} {...props}/>;
}

/** Progressive enhancement: desktop grids and server-rendered links stay intact. */
function MobileCardTrack({children,count,label,lang,autoAdvance=true}:MobileCardsProps){
 const en=lang==='en';
 const motion=useCardMotion(count,en,autoAdvance);
 const active=motion.active,move=motion.move,pause=motion.pause;
 const content=useCallback((node:HTMLDivElement|null)=>{motion.track.current=node?.firstElementChild as HTMLElement|null},[motion.track]);
 return <div className="la-mobile-cards" ref={motion.root} dir={en?'ltr':'rtl'} role="group" aria-label={label} data-count={count} data-mobile-autoplay={autoAdvance?'true':'false'}>
  <div className="la-mobile-card-content" ref={content} onPointerDownCapture={pause} onWheelCapture={pause} onFocusCapture={pause} onKeyDown={event=>{
   if(!window.matchMedia('(max-width:760px)').matches||!['ArrowLeft','ArrowRight'].includes(event.key))return;
   event.preventDefault();pause();const next=en?event.key==='ArrowRight':event.key==='ArrowLeft';move(Math.max(0,Math.min(count-1,active+(next?1:-1))));
  }}>{children}</div>
  {count>1&&<div className="la-mobile-card-controls">
   <div className="la-mobile-card-dots" aria-label={en?'Choose a card':'اختيار كارت'}>{Array.from({length:count},(_,index)=><button key={index} type="button" aria-label={`${en?'Show card':'عرض الكارت'} ${index+1}`} aria-current={active===index?'true':undefined} onClick={()=>{pause();move(index)}}><span/></button>)}</div>

  </div>}
 </div>;
}
