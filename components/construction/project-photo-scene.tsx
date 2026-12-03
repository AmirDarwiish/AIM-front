'use client';
import {useEffect, useRef, type ReactNode, type PointerEvent} from 'react';

/** Depth belongs to the original project photographs; their contents stay intact. */
export default function ProjectPhotoScene({children}:{children:ReactNode}) {
 const scene=useRef<HTMLDivElement>(null),frame=useRef<number>(0);
 useEffect(()=>()=>cancelAnimationFrame(frame.current),[]);
 function move(event:PointerEvent<HTMLDivElement>){
  if(event.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const box=event.currentTarget.getBoundingClientRect();
  const x=((event.clientX-box.left)/box.width-.5)*2,y=((event.clientY-box.top)/box.height-.5)*2;
  cancelAnimationFrame(frame.current);
  frame.current=requestAnimationFrame(()=>{scene.current?.style.setProperty('--la-photo-turn-x',`${-y*3}deg`);scene.current?.style.setProperty('--la-photo-turn-y',`${x*5}deg`)});
 }
 function reset(){cancelAnimationFrame(frame.current);scene.current?.style.removeProperty('--la-photo-turn-x');scene.current?.style.removeProperty('--la-photo-turn-y')}
 return <div className="la-project-photo-scene" ref={scene} onPointerMove={move} onPointerLeave={reset}>{children}</div>;
}
