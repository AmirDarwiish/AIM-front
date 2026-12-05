'use client';
import {useCallback,useEffect,useRef,useState} from 'react';
import {rtlScrollMode,logicalOffset,physicalOffset,nearestCard} from '@/lib/card-scroll';

const CARD_MOTION={interval:6000,resumeDelay:10000};

/** Native touch scrolling remains usable even before hydration or on older Safari. */
export function useCardMotion(count:number,en:boolean,enabled=true){
 const track=useRef<HTMLElement|null>(null),root=useRef<HTMLDivElement>(null);
 const [active,setActive]=useState(0),[mobile,setMobile]=useState(false);
 const index=useRef(0),resume=useRef(0),touching=useRef(false);
 const pause=useCallback(()=>{resume.current=Date.now()+CARD_MOTION.resumeDelay},[]);
 const move=useCallback((next:number)=>{
  const node=track.current,cards=node?.querySelector('.la-featured-grid')||node,card=cards?.children[next] as HTMLElement|undefined;if(!node||!card)return;
  const box=node.getBoundingClientRect(),target=card.getBoundingClientRect(),max=Math.max(0,node.scrollWidth-node.clientWidth);
  const mode=en?'negative':rtlScrollMode(node.ownerDocument);
  const current=logicalOffset(node.scrollLeft,max,en,mode);
  const delta=en?target.left-box.left:box.right-target.right;
  // Direct assignment also works where Safari silently ignores scrollTo options.
  node.scrollLeft=physicalOffset(current+delta,max,en,mode);

 },[en]);
 useEffect(()=>{
  const node=track.current;if(!node||(window as Window & {__laLegacyCards?:boolean}).__laLegacyCards)return;
  const media=window.matchMedia('(max-width:760px)');
  const resize=()=>setMobile(media.matches);resize();
  if(media.addEventListener)media.addEventListener('change',resize);else media.addListener(resize);
  let frame=0;
  const measure=()=>{
   frame=0;const box=node.getBoundingClientRect(),max=Math.max(0,node.scrollWidth-node.clientWidth);
   const mode=en?'negative':rtlScrollMode(node.ownerDocument),position=logicalOffset(node.scrollLeft,max,en,mode);
   const targets=Array.from((node.querySelector('.la-featured-grid')||node).children).map(card=>{const b=card.getBoundingClientRect();return Math.max(0,Math.min(max,position+(en?b.left-box.left:box.right-b.right)))});
   const nearest=nearestCard(position,targets);
   index.current=nearest;setActive(nearest);
  };
  const scroll=()=>{if(!frame)frame=requestAnimationFrame(measure)};
  node.addEventListener('scroll',scroll,{passive:true});node.addEventListener('touchend',scroll,{passive:true});window.addEventListener('resize',scroll,{passive:true});measure();
  return()=>{node.removeEventListener('scroll',scroll);node.removeEventListener('touchend',scroll);window.removeEventListener('resize',scroll);cancelAnimationFrame(frame);if(media.removeEventListener)media.removeEventListener('change',resize);else media.removeListener(resize)};
 },[en,count]);
 useEffect(()=>{
  const node=root.current;if((window as Window & {__laLegacyCards?:boolean}).__laLegacyCards||!node||!enabled||count<2)return;
  const reduced=window.matchMedia('(prefers-reduced-motion:reduce)');let visible=false,timer:number|undefined;
  const clear=()=>{window.clearTimeout(timer);timer=undefined};
  const schedule=()=>{clear();if(!visible||document.hidden||reduced.matches||!window.matchMedia('(max-width:760px)').matches)return;timer=window.setTimeout(()=>{if(!touching.current&&Date.now()>=resume.current&&!node.contains(document.activeElement))move((index.current+1)%count);schedule()},CARD_MOTION.interval)};
  const observer=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()},{threshold:.15});
  observer?.observe(node); // Without visibility observation, retain manual browsing instead of background timers.
  const stop=()=>{touching.current=true;pause();clear()};const release=()=>{touching.current=false;pause();schedule()};
  const hoverStop=()=>{if(window.matchMedia('(hover:hover)').matches)stop()};const hoverRelease=()=>{if(window.matchMedia('(hover:hover)').matches)release()};
  node.addEventListener('touchstart',stop,{passive:true});node.addEventListener('touchend',release,{passive:true});node.addEventListener('touchcancel',release,{passive:true});node.addEventListener('mouseenter',hoverStop);node.addEventListener('mouseleave',hoverRelease);node.addEventListener('focusin',stop);node.addEventListener('focusout',release);
  document.addEventListener('visibilitychange',schedule);window.addEventListener('resize',schedule,{passive:true});
  if(reduced.addEventListener)reduced.addEventListener('change',schedule);else reduced.addListener(schedule);
  return()=>{clear();observer?.disconnect();node.removeEventListener('touchstart',stop);node.removeEventListener('touchend',release);node.removeEventListener('touchcancel',release);node.removeEventListener('mouseenter',hoverStop);node.removeEventListener('mouseleave',hoverRelease);node.removeEventListener('focusin',stop);node.removeEventListener('focusout',release);document.removeEventListener('visibilitychange',schedule);window.removeEventListener('resize',schedule);if(reduced.removeEventListener)reduced.removeEventListener('change',schedule);else reduced.removeListener(schedule)};
 },[enabled,count,move,pause]);
 return {track,root,active,mobile,move,pause};
}
