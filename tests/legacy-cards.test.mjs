import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const layout=readFileSync(new URL('../app/layout.tsx',import.meta.url),'utf8');
const bootstrap=JSON.parse(layout.match(/__html:("(?:\\.|[^"\\])*")/)[1]);
for(const [ua,loads] of [['iPhone; CPU iPhone OS 15_8 like Mac OS X',1],['iPhone; CPU iPhone OS 26_0 like Mac OS X',0],['Android',0]]){
 const loaded=[];const context={navigator:{userAgent:ua},window:{},document:{documentElement:{setAttribute(k,v){this[k]=v}},createElement:()=>({}),head:{appendChild:n=>loaded.push(n)}}};vm.runInNewContext(bootstrap,context);assert.equal(loaded.length,loads);if(loads){assert.ok(context.window.__laLegacyCards);assert.equal(context.document.documentElement['data-la-performance'],'lite');}else assert.equal(context.document.documentElement['data-la-performance'],undefined);
}
const script=readFileSync(new URL('../public/la-legacy-cards.js',import.meta.url),'utf8');
for(const en of [true,false])for(const project of [true,false]){
 const frames=[],dots=Array.from({length:3},()=>({attrs:{},events:{},addEventListener(n,fn){this.events[n]=fn},setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k]}}));
 let raw=0,geometryReads=0;const cards={children:Array.from({length:3},(_,i)=>({setAttribute(){},getBoundingClientRect(){geometryReads++;const logical=en?raw:-raw;return en?{left:i*270-logical,right:i*270-logical+270}:{left:30-i*270+logical,right:300-i*270+logical}}}))};
 const scrollEvents={};
 const track={scrollWidth:810,clientWidth:300,get scrollLeft(){return raw},set scrollLeft(v){raw=en?Math.max(0,Math.min(510,v)):Math.max(-510,Math.min(0,v))},getBoundingClientRect:()=>({left:0,right:300}),addEventListener(n,fn){scrollEvents[n]=fn},children:cards.children};
 const root={classList:{contains:()=>project},getAttribute:()=>en?'ltr':'rtl',querySelector:q=>q==='.la-featured-grid'?cards:track,querySelectorAll:()=>dots,addEventListener(){},contains:()=>false,getBoundingClientRect:()=>({top:0,bottom:250})};
 const doc={readyState:'complete',hidden:true,activeElement:null,querySelectorAll:q=>q==='[data-document-source]'?[]:[root],documentElement:{contains:()=>true},addEventListener(){},createElement(){let value=0;return{style:{},appendChild(){},get scrollLeft(){return value},set scrollLeft(v){value=Math.min(0,v)},parentNode:{removeChild(){}}}},body:{appendChild(){}}};
 const win={__laLegacyCards:true,innerHeight:600,matchMedia:()=>({matches:true}),requestAnimationFrame:fn=>{frames.push(fn);return frames.length},clearTimeout(){},setTimeout(){throw Error('hidden page must not start timer')},addEventListener(){}};
 vm.runInNewContext(script,{window:win,document:doc,Date,Math,String});
 dots[2].events.click({preventDefault(){},stopImmediatePropagation(){}});while(frames.length)frames.shift()();
 assert.equal(raw,en?510:-510);assert.equal(dots[2].attrs['aria-current'],'true');
 const beforeReads=geometryReads;scrollEvents.scroll();while(frames.length)frames.shift()();assert.equal(geometryReads,beforeReads,'scroll uses cached card geometry');
 dots[0].events.click({preventDefault(){},stopImmediatePropagation(){}});while(frames.length)frames.shift()();assert.equal(Math.abs(raw),0);assert.equal(dots[0].attrs['aria-current'],'true');
}
console.log('PASS: legacy-only bootstrap and native dot clicks/selection for services and projects in AR/EN without React.');
// Actual document recovery script: optimized failure -> original failure -> retry -> success.
{
 const image={src:'/_next/image?url=page.webp',complete:true,naturalWidth:0,events:{},addEventListener(n,fn){this.events[n]=fn},removeAttribute(n){this.removed=n}};
 const retry={events:{},addEventListener(n,fn){this.events[n]=fn}};
 const sheet={attrs:{},querySelector:q=>q==='img'?image:retry,getAttribute:()=>'/documents/portfolio-v3/page-01.webp?v=4',setAttribute(k,v){this.attrs[k]=v}};
 const doc={readyState:'complete',documentElement:{contains:()=>true},querySelectorAll:q=>q==='[data-document-source]'?[sheet]:[],body:{}};
 vm.runInNewContext(script,{window:{__laLegacyCards:true},document:doc,Date});
 assert.equal(sheet.attrs['data-document-state'],'loading');assert.equal(image.removed,'srcset');assert.match(image.src,/^\/documents\//);
 image.events.error();assert.equal(sheet.attrs['data-document-state'],'error');
 retry.events.click({preventDefault(){},stopImmediatePropagation(){}});assert.equal(sheet.attrs['data-document-state'],'loading');assert.match(image.src,/la_retry=/);
 image.events.load();assert.equal(sheet.attrs['data-document-state'],'ready');
}
console.log('PASS: document loading, original-image recovery, failure placeholder and retry without React.');
