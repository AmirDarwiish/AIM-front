import assert from 'node:assert/strict';
import {galleryKeyStep,gallerySwipeStep} from '../lib/gallery-navigation.ts';
for(const lang of ['ar','en']){
 const nextKey='ArrowRight';
 const previousKey='ArrowLeft';
 assert.equal(galleryKeyStep(nextKey,lang),1);
 assert.equal(galleryKeyStep(previousKey,lang),-1);
 assert.equal(galleryKeyStep('Escape',lang),0);
 assert.equal(gallerySwipeStep(-90,8,lang),1);
 assert.equal(gallerySwipeStep(90,8,lang),-1);
 assert.equal(gallerySwipeStep(30,4,lang),0);
 assert.equal(gallerySwipeStep(80,120,lang),0);
}
console.log('PASS: physical left/right keyboard and swipe directions in Arabic/English; short taps and vertical scrolling do not change images.');

// Visual control placement must agree with physical keyboard directions in RTL too.
import {readFileSync} from 'node:fs';
const css=readFileSync('app/construction-media.css','utf8');
assert.match(css,/\.la-lightbox-prev\{left:8px;right:auto\}/);
assert.match(css,/\.la-lightbox-next\{right:8px;left:auto\}/);
const gallery=readFileSync('components/construction/gallery.tsx','utf8');
assert.match(gallery,/className="la-lightbox-prev"[^>]+onClick=\{\(\)=>move\(-1\)\}>\<ArrowLeft/);
assert.match(gallery,/className="la-lightbox-next"[^>]+onClick=\{\(\)=>move\(1\)\}>\<ArrowRight/);
