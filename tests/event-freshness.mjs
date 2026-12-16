import assert from 'node:assert/strict';
import {validateEventHorizon} from '../scripts/check-event-freshness.mjs';
const time=Date.parse('2026-12-15T12:00:00Z');
const event=(start,end)=>({type:'major',conditionName:'Test',mapDisplayName:'Test',regions:{europe:{start,end}}});
assert.throws(()=>validateEventHorizon({conditions:[]},time),/missing conditions/);
assert.throws(()=>validateEventHorizon({conditions:[event('2026-09-19T15:00:00Z','2026-09-19T16:00:00Z')]},time),/no unexpired/);
assert.throws(()=>validateEventHorizon({conditions:[event('2026-12-16T15:00:00Z','2026-12-16T14:00:00Z')]},time),/no unexpired/);
assert.match(validateEventHorizon({conditions:[event('2026-12-15T15:00:00Z','2026-12-15T16:00:00Z')]},time),/1 valid windows/);
console.log('PASS event monitor rejects empty, expired and malformed windows');
