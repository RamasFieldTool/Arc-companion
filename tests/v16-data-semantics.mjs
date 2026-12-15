import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const app=fs.readFileSync('app.js','utf8');
const extract=(name,next)=>app.slice(app.indexOf(name),app.indexOf(next,app.indexOf(name)));
const merge=vm.runInNewContext(extract('async function mergeManualCatalogItems','const CATALOG_CACHE_KEY')+'\nmergeManualCatalogItems',{
 window:{}, structuredClone,console,
 loadCoverageCatalogSupplement:async()=>[{id:"canonical_fixture",name:{en:"Existing thing"},type:"Key"},{id:"new_key",name:{en:"New key"},type:"Key"}],
 loadManualCatalogSupplement:async()=>[{id:'fixture',name:{de:'Test',en:'Old name'},description:{de:'DE',en:'Old'},imageFilename:'https://example.org/old',rftImageEvidence:{status:'old'}}]
});
const input=[{id:'fixture',name:{en:'New name'},description:{en:null},imageFilename:null},{id:"saved_legacy_id",name:{en:"Existing thing"},type:"Key"}];
const results=await merge(input);
const [result]=results;
assert.equal(results.length,3);assert.equal(results[1],input[1]);assert.equal(results[2].id,"new_key");
assert.equal(result.name.en,'New name');assert.equal(result.name.de,'Test');
assert.equal(result.description.en,null);assert.equal(result.description.de,'DE');
assert.equal(result.imageFilename,null);assert.equal(result.rftImageEvidence,undefined);
assert.deepEqual(input,[{id:'fixture',name:{en:'New name'},description:{en:null},imageFilename:null},{id:"saved_legacy_id",name:{en:"Existing thing"},type:"Key"}]);
const values=new Map([['arcFrozenTrailIdentities',JSON.stringify({basic_camera:'steel'})],['arcOwned','{"steel":4}']]);
const context={window:{localStorage:{getItem:k=>values.get(k),setItem:(k,v)=>values.set(k,v)}},structuredClone};
vm.runInNewContext(fs.readFileSync('frozen-trail-data.js','utf8'),context);
const extended=context.window.RFTFrozenTrailData.extend([{id:'steel',name:{en:'Steel'}},{id:'basic_camera',name:{en:'Basic Camera'},recipe:null},{id:'anvil_i',name:{en:'Anvil I'},recipe:{sample:7}}],[]);
assert.equal(extended.items.find(i=>i.id==='basic_camera').recipe,null);
assert.equal(extended.items.find(i=>i.id==='steel').name.en,'Steel');
assert.equal(extended.items.find(i=>i.id==='anvil_i').recipe.sample,7);
assert.ok(extended.items.find(i=>i.id==='anvil_i').rftRecipeConflict);
assert.equal(values.get('arcOwned'),'{"steel":4}');
console.log('PASS authoritative unknown fields, nested overlay, historical identity conflict, recipe precedence');
