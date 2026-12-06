'use client';
import {useEffect,useRef,useState,type CSSProperties} from 'react';
import SiteImage,{ImageFallback} from './site-image';
import {IMAGE_CONFIG} from '@/lib/image-config';
import type {Lang} from '@/lib/public-api';

type Props={src:string;width:number;height:number;page:number;lang:Lang;pdf:string};
/** Reserve each page, conceal native broken-image UI and share the site's loading/fallback system. */
export default function PortfolioSheet({src,width,height,page,lang,pdf}:Props){
 const [state,setState]=useState('loading'),[retry,setRetry]=useState(0),root=useRef<HTMLElement>(null),en=lang==='en';
 const source=retry?`${src}${src.includes('?')?'&':'?'}la_retry=${retry}`:src;
 useEffect(()=>{const img=root.current?.querySelector('img');if(img?.complete&&img.naturalWidth>0)setState('ready')},[retry]);
 return <figure ref={root} className="la-portfolio-sheet la-document-sheet" data-document-state={state} data-document-source={src} style={{'--la-document-ratio':`${height/width*100}%`} as CSSProperties}>
  <span className="la-document-loading la-skeleton" aria-hidden="true"/>
  <SiteImage key={retry} className="la-document-image" sizes="(max-width:900px) calc(100vw - 24px), 860px" quality={IMAGE_CONFIG.previewQuality} src={source} width={width} height={height} loading={page===1?'eager':'lazy'} fetchPriority={page===1?'high':'auto'} alt={en?`Company portfolio, page ${page}`:`بورتفوليو الشركة، الصفحة ${page}`} onLoad={()=>setState('ready')} onFailure={()=>setState('error')}/>
  <figcaption className="la-document-error" role="status">
   <ImageFallback alt="" width={720} height={480}/>
   <p>{en?`Page ${page} could not load`:`تعذر تحميل الصفحة ${page}`}</p>
   <button type="button" className="la-button la-document-retry" onClick={()=>{setState('loading');setRetry(Date.now())}}>{en?'Try again':'إعادة المحاولة'}</button>
   <a className="la-document-open" href={pdf} target="_blank" rel="noopener noreferrer">{en?'Open the PDF':'فتح ملف PDF'}</a>
  </figcaption>
 </figure>;
}
