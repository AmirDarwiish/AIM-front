import type { Lang } from './public-api';
/** Image order is physical: right = next, left = previous in both languages. */
export function galleryKeyStep(key:string,_lang:Lang):number{
 if(key==='ArrowRight')return 1;
 if(key==='ArrowLeft')return -1;
 return 0;
}
export function gallerySwipeStep(dx:number,dy:number,_lang:Lang):number{
 if(Math.abs(dx)<48||Math.abs(dx)<=Math.abs(dy))return 0;
 return dx<0?1:-1;
}
