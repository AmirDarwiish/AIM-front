import assert from 'node:assert/strict';
import {renameProjectText} from '../lib/project-names.ts';
assert.equal(renameProjectText('مبنى M السكني'),'قطعة ٥٤ منطقة الأكثر تميزًا مدينة السادات');
assert.equal(renameProjectText('شقة AP'),'شقة سكنية بمدينة السادات');
assert.equal(renameProjectText('M Residential Building'),'Plot 54, Most Distinguished Area, Sadat City');
assert.equal(renameProjectText('مشروع الأمير'),'مشروع الأمير');
assert.equal(renameProjectText(undefined),undefined);
assert.equal(renameProjectText('https://example.com/projects/m-residential-building'),'https://example.com/projects/m-residential-building');
console.log('PASS: approved project names, unchanged project links and other names.');
