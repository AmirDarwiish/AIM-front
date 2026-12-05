export type RtlScrollMode='negative'|'descending'|'ascending';
let cachedMode:RtlScrollMode|undefined;
export function rtlScrollMode(doc:Document):RtlScrollMode{
 if(cachedMode)return cachedMode;
 const probe=doc.createElement('div'),child=doc.createElement('div');
 probe.dir='rtl';probe.style.cssText='position:absolute;top:-9999px;width:4px;height:1px;overflow:scroll;visibility:hidden';child.style.width='8px';probe.appendChild(child);doc.body.appendChild(probe);
 if(probe.scrollLeft>0)cachedMode='descending';else{probe.scrollLeft=1;cachedMode=probe.scrollLeft===0?'negative':'ascending'}
 probe.remove();return cachedMode;
}
export function logicalOffset(raw:number,max:number,en:boolean,mode:RtlScrollMode){return Math.max(0,Math.min(max,en?raw:mode==='negative'?-raw:mode==='descending'?max-raw:raw))}
export function physicalOffset(offset:number,max:number,en:boolean,mode:RtlScrollMode){const value=Math.max(0,Math.min(max,offset));return en?value:mode==='negative'?-value:mode==='descending'?max-value:value}
/** Clamped snap positions identify the final card even when it cannot reach the leading edge. */
export function nearestCard(position:number,targets:number[]){let selected=0,distance=Infinity;targets.forEach((target,i)=>{const next=Math.abs(target-position);if(next<distance){selected=i;distance=next}});return selected}
