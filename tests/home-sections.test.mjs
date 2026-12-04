import assert from 'node:assert/strict';
import {homeSections} from '../lib/home-sections.ts';
const section=(id,sectionKey,extra={})=>({id,sectionKey,title:sectionKey,sortOrder:id,items:[],...extra});
const input=[section(1,'la-hero'),section(2,'la-services',{showOnHome:false}),section(3,'la-services',{items:[{id:8},{id:8},{id:9}]}),section(4,'la-services'),section(5,'la-projects'),section(0,'la-testimonials'),section(6,'other')];
const output=homeSections(input);
assert.deepEqual(output.map(s=>s.id),[3,5,0]);
assert.deepEqual(output[0].items.map(i=>i.id),[8,9]);
assert.equal(input[2].items.length,3,'must not mutate CMS records');
console.log('PASS: hidden sections, duplicate sections and items removed; CMS order and testimonial placement preserved.');
