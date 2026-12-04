'use client';
import Image,{getImageProps,type ImageProps} from 'next/image';
import {useState} from 'react';
import {IMAGE_CONFIG,canOptimizeImage,nextImageAttempt,type ImageAttempt} from '@/lib/image-config';

type SiteImageProps=ImageProps&{mobileSrc?:string;fallbackKind?:'photo'|'brand';asPicture?:boolean};
function sourceKey(src:ImageProps['src']):string{
 return typeof src==='string'?src:'default' in src?src.default.src:src.src;
}
export function responsiveImageProps(props:ImageProps){
 return getImageProps({...props,quality:props.quality??IMAGE_CONFIG.quality,unoptimized:props.unoptimized||!canOptimizeImage(props.src)}).props;
}

/** The same img/picture geometry, with bounded recovery and an embedded offline fallback. */
export default function SiteImage(props:SiteImageProps){
 return <RecoverableImage key={`${sourceKey(props.src)}|${props.mobileSrc||''}|${props.fallbackKind||'photo'}`} {...props}/>;
}
function RecoverableImage({mobileSrc,asPicture=false,fallbackKind='photo',onError,onLoad,style,...props}:SiteImageProps){
 const [attempt,setAttempt]=useState<ImageAttempt>('optimized');
 const [loaded,setLoaded]=useState(false);
 const failed=attempt==='fallback';
 const fallback=fallbackKind==='brand'?IMAGE_CONFIG.brandFallbackSrc:IMAGE_CONFIG.fallbackSrc;
 const image=<Image {...props}
  src={failed?fallback:props.src}
  quality={props.quality??IMAGE_CONFIG.quality}
  unoptimized={attempt!=='optimized'||props.unoptimized||!canOptimizeImage(props.src)}
  overrideSrc={failed?undefined:props.overrideSrc}
  alt={failed&&props.alt?`${props.alt} — الصورة غير متاحة / Image unavailable`:props.alt}
  loading={props.loading??(props.preload||props.priority?undefined:props.fetchPriority==='high'?'eager':'lazy')}
  decoding={props.decoding??'async'}
  draggable={false}
  onDragStart={event=>event.preventDefault()}
  onContextMenu={event=>event.preventDefault()}
  data-save-discouraged={fallbackKind==='photo'?'true':undefined}
  data-image-state={attempt}
  data-image-loading={!loaded}
  onLoad={event=>{setLoaded(true);onLoad?.(event)}}
  style={failed?{...style,objectFit:'contain',backgroundColor:fallbackKind==='brand'?'transparent':IMAGE_CONFIG.colors.paper}:style}
  onError={event=>{
   const failedSrc=event.currentTarget.currentSrc||event.currentTarget.src;
   onError?.(event);
   setAttempt(value=>nextImageAttempt(value,failedSrc));
  }}/>;
 if(!mobileSrc&&!asPicture)return image;
 const mobile=failed||!mobileSrc?null:responsiveImageProps({...props,src:mobileSrc,unoptimized:attempt==='original'||props.unoptimized});
 return <picture>{mobile&&<source media={IMAGE_CONFIG.mobileMedia} sizes={mobile.sizes} srcSet={mobile.srcSet||mobile.src}/>}{image}</picture>;
}
