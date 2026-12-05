// Run with node --test tests/frozen-trail-data-audit.test.cjs
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict'),test=require('node:test');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
test('all six major-condition additions retain provenance and list remains complete',()=>{
 const b=JSON.parse(read('blueprint-acquisition-v2130.json'));const base=JSON.parse(read('blueprints.json'));
 assert.equal(base.length,91);assert.deepEqual(base.map(q=>q.id).sort(),Object.keys(b).filter(k=>k!=='_meta').sort());
 for(const id of ['bobcat','dolabra','equalizer','jupiter','tempest','vulcano']){
   assert.equal(b[id].condition,'Any major map condition');assert.equal(b[id].scavengable,true);
   assert.equal(b[id].source_url,'https://arcraiders.com/news/live-update-2-3-0');
 }
});
test('quest supplement covers exposed gaps without replacing existing records or accessing storage',()=>{
 const context={window:{},localStorage:new Proxy({}, {get(){throw Error('storage accessed')}})};
 vm.runInNewContext(read('quest-supplement.js'),context);
 const merge=context.window.RFTQuestSupplement.merge;
 const old=[{id:'existing',name:{en:'Old Quest'}},{id:'upstream-id',name:{en:'When Everything Falls'}}];
 const quests=merge(old);
 assert.equal(old.length,2);assert.equal(quests.length,24);assert.equal(quests[0],old[0]);assert.equal(quests[1],old[1]);
 assert.equal(quests.some(q=>q.id==='when_everything_falls'),false);
 assert.equal(merge(quests).length,24);assert.equal(merge([]).length,23);
 for(const id of ['clean_hands','to_the_skies'])assert.ok(quests.find(q=>q.id===id).objectives.length);
});
