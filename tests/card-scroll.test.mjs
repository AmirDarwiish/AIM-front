import {readFileSync} from 'node:fs';
import ts from 'typescript';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const code=ts.transpileModule(readFileSync(new URL('../lib/card-scroll.ts',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText;
const context={exports:{}};vm.runInNewContext(code,context);
const {logicalOffset,physicalOffset,nearestCard}=context.exports;
for(const mode of ['negative','descending','ascending'])for(const en of [true,false]){
 for(const position of [0,180,360,505])assert.equal(logicalOffset(physicalOffset(position,505,en,mode),505,en,mode),position);
 const snaps=[0,180,360,505];
 assert.equal(nearestCard(logicalOffset(physicalOffset(505,505,en,mode),505,en,mode),snaps),3,'last dot accounts for clamped final snap');
 assert.equal(nearestCard(175,snaps),1,'manual swipe updates the nearest dot');
 assert.equal(physicalOffset(700,505,en,mode),physicalOffset(505,505,en,mode),'overscroll is clamped');
}
console.log('PASS: dot targets and swipe selection in LTR and all three RTL scroll models, including the clamped last card.');
