'use client';
import Image,{getImageProps,type ImageProps} from 'next/image';
import {useState} from 'react';
import {IMAGE_CONFIG,canOptimizeImage,nextImageAttempt,type ImageAttempt} from '@/lib/image-config';

type SiteImageProps=ImageProps&{mobileSrc?:string;fallbackKind?:'photo'|'brand';asPicture?:boolean;onFailure?:()=>void};
function sourceKey(src:ImageProps['src']):string{
 return typeof src==='string'?src:'default' in src?src.default.src:src.src;
}
export function responsiveImageProps(props:ImageProps){
 return getImageProps({...props,quality:props.quality??IMAGE_CONFIG.quality,unoptimized:props.unoptimized||!canOptimizeImage(props.src)}).props;
}

/** Inline vectors cannot fail as another network image or display a broken-image glyph. */
export function ImageFallback({brand=false,alt,width,height,className,style,fill}:Pick<SiteImageProps,'alt'|'width'|'height'|'className'|'style'|'fill'>&{brand?:boolean}){
 return <svg xmlns="http://www.w3.org/2000/svg" viewBox={brand?'0 0 100 110':'0 0 720 480'} width={width} height={height}
  className={`la-image-fallback ${className||''}`} style={{width:'100%',height:'100%',...style,...(fill?{position:'absolute' as const,inset:0}:{})}}
  role={alt?'img':undefined} aria-label={alt||undefined} aria-hidden={!alt||undefined} focusable="false" data-image-state="fallback">
  {!brand&&<><rect className="la-image-fallback-paper" width="720" height="480"/><g fill="none" className="la-image-fallback-rule" strokeWidth="1"><path d="M56 82V56H82M638 56H664V82M56 398V424H82M638 424H664V398"/><path d="M56 240H664M360 56V424" strokeDasharray="3 8" opacity=".5"/></g></>}
  <g fill="currentColor" transform={brand?undefined:'translate(322 164) scale(.76)'}>{IMAGE_CONFIG.brandPaths.map(d=><path key={d} d={d}/>)}</g>
  {!brand&&<><text x="360" y="284" textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="13" letterSpacing="3" fill="currentColor">LA CONSTRUCTION</text><path className="la-image-fallback-accent" d="M308 306H412"/></>}
 </svg>;
}

/** The same img/picture geometry, with bounded recovery and an embedded offline fallback. */
export default function SiteImage(props:SiteImageProps){
 return <RecoverableImage key={`${sourceKey(props.src)}|${props.mobileSrc||''}|${props.fallbackKind||'photo'}`} {...props}/>;
}
function RecoverableImage({mobileSrc,asPicture=false,fallbackKind='photo',onError,onLoad,onFailure,style,...props}:SiteImageProps){
 const [attempt,setAttempt]=useState<ImageAttempt>('optimized');
 const [loaded,setLoaded]=useState(false);
 const failed=attempt==='fallback';
 const brand=fallbackKind==='brand';
 if(failed&&!brand)return <ImageFallback {...props} style={style} alt={props.alt?`${props.alt} — الصورة غير متاحة / Image unavailable`:''}/>;
 const image=<Image {...props}
  src={props.src}
  quality={props.quality??IMAGE_CONFIG.quality}
  unoptimized={attempt!=='optimized'||props.unoptimized||!canOptimizeImage(props.src)}
  overrideSrc={failed?undefined:props.overrideSrc}
  alt={props.alt}
  loading={props.loading??(props.preload||props.priority?undefined:props.fetchPriority==='high'?'eager':'lazy')}
  decoding={props.decoding??'async'}
  draggable={false}
  onDragStart={event=>event.preventDefault()}
  onContextMenu={event=>event.preventDefault()}
  data-save-discouraged={fallbackKind==='photo'?'true':undefined}
  data-image-state={attempt}
  data-image-loading={!loaded}
  onLoad={event=>{setLoaded(true);onLoad?.(event)}}
  style={style}
  onError={event=>{
   const failedSrc=event.currentTarget.currentSrc||event.currentTarget.src;
   onError?.(event);
   const next=nextImageAttempt(attempt,failedSrc);setAttempt(next);if(next==='fallback')onFailure?.();
  }}/>;
 if(brand)return <span className="la-brand-image" data-brand-loaded={loaded&&!failed}><ImageFallback brand alt="" width={props.width} height={props.height}/>{!failed&&image}</span>;
 if(!mobileSrc&&!asPicture)return image;
 const mobile=failed||!mobileSrc?null:responsiveImageProps({...props,src:mobileSrc,unoptimized:attempt==='original'||props.unoptimized});
 return <picture>{mobile&&<source media={IMAGE_CONFIG.mobileMedia} sizes={mobile.sizes} srcSet={mobile.srcSet||mobile.src}/>}{image}</picture>;
}
