'use client';
import {useEffect, useRef, type ReactNode, type PointerEvent} from 'react';

/** Animate the photographic layers only while the scene is visible. */
export default function ProjectPhotoScene({children}:{children:ReactNode}) {
 const scene=useRef<HTMLDivElement>(null),pointerFrame=useRef(0);
 useEffect(()=>{
  const root=scene.current;if(!root||(window as Window & {__laLegacyCards?:boolean}).__laLegacyCards)return;
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  let visible=false,scrollFrame=0;
  function reset(){root!.style.removeProperty('--la-photo-turn-x');root!.style.removeProperty('--la-photo-turn-y');root!.style.removeProperty('--la-photo-scroll')}
  function update(){
   if(!visible||media.matches||document.hidden)return;
   cancelAnimationFrame(scrollFrame);
   scrollFrame=requestAnimationFrame(()=>{const box=root!.getBoundingClientRect();const amount=Math.max(-1,Math.min(1,(window.innerHeight*.45-box.top-box.height*.5)/window.innerHeight));root!.style.setProperty('--la-photo-scroll',`${(amount*18).toFixed(2)}px`)});
  }
  function sync(){root!.dataset.motion=visible&&!media.matches&&!document.hidden?'running':'paused';if(root!.dataset.motion==='paused'){cancelAnimationFrame(scrollFrame);cancelAnimationFrame(pointerFrame.current);reset()}else update()}
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)root!.dataset.revealed='true';sync()},{threshold:.08});
  observer.observe(root);media.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('scroll',update,{passive:true});
  return ()=>{observer.disconnect();media.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync);window.removeEventListener('scroll',update);cancelAnimationFrame(scrollFrame);cancelAnimationFrame(pointerFrame.current)};
 },[]);
 function move(event:PointerEvent<HTMLDivElement>){
  if(event.pointerType!=='mouse'||scene.current?.dataset.motion!=='running')return;
  const box=event.currentTarget.getBoundingClientRect();
  const x=((event.clientX-box.left)/box.width-.5)*2,y=((event.clientY-box.top)/box.height-.5)*2;
  cancelAnimationFrame(pointerFrame.current);
  pointerFrame.current=requestAnimationFrame(()=>{scene.current?.style.setProperty('--la-photo-turn-x',`${-y*1.5}deg`);scene.current?.style.setProperty('--la-photo-turn-y',`${x*2.5}deg`)});
 }
 function resetPointer(){cancelAnimationFrame(pointerFrame.current);scene.current?.style.removeProperty('--la-photo-turn-x');scene.current?.style.removeProperty('--la-photo-turn-y')}
 return <div className="la-project-photo-scene" ref={scene} data-motion="paused" onPointerMove={move} onPointerLeave={resetPointer}>
  <div className="la-photo-reveal"><div className="la-photo-layers">{children}</div></div>
 </div>;
}
