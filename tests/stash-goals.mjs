import assert from 'node:assert/strict';
import fs from 'node:fs';
const stash=JSON.parse(fs.readFileSync('goals.json','utf8')).find(goal=>goal.id==='stash');
assert.deepEqual(stash.levels.map(row=>row.level),Array.from({length:12},(_,i)=>i+1));
assert.deepEqual(stash.levels.slice(-3).map(({coins,slots})=>[coins,slots]),[[300000,280],[750000,304],[1500000,328]]);
assert.equal(stash.sources.costStatus,'community-reported');
for(const {coins,slots,level,requirements,other} of stash.levels){
  assert.equal(slots,64+24*(level-1));
  assert.deepEqual(requirements,[]);
  assert.deepEqual(other,coins?[coins+' Coins']:[]);
}
console.log('PASS Stash IDs remain stable, 12 levels, correct structured costs/slots and provenance');
