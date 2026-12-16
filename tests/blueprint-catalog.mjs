import assert from 'node:assert/strict';
import fs from 'node:fs';

const blueprints = JSON.parse(fs.readFileSync('blueprints.json', 'utf8'));
const acquisition = JSON.parse(fs.readFileSync('blueprint-acquisition-v2130.json', 'utf8'));
const html = fs.readFileSync('index.html', 'utf8');
const script = fs.readFileSync('blueprints-v2130.js', 'utf8');
const ids = blueprints.map(row => row.id);

assert.equal(blueprints.length, 91, 'catalog should contain the 91 game blueprints');
assert.equal(new Set(ids).size, 91, 'blueprint IDs must be unique');
assert(ids.includes('emperor-gateway-conduit'), 'Emperor Gateway Conduit must be catalogued');
for (const id of ['advanced-camera','banjo','bantam','emperor-gateway-conduit','grappling-hook','stiletto','tether-launcher','yank-grenade']) {
  assert.equal(typeof acquisition[id]?.source, 'string', `${id} needs a visible acquisition note`);
}
assert.match(acquisition['banjo'].source, /Collector Set DLC/);
assert.match(acquisition['emperor-gateway-conduit'].source, /Redirection/);
assert.match(script, /a\.source\?field\(x,'source'\)/, 'acquisition notes must display in blueprint details');
assert.match(script, /a\.source\]/, 'acquisition notes must be searchable');
assert.match(script, /blueprint-acquisition-v2130\.json\?v=blueprint-acquisition-2\.3\.0-20261205-1/, 'acquisition fetch cache-buster must be updated');
assert.match(html, /blueprints-v2130\.js\?v=blueprint-five-locales-1/, 'page asset cache-buster must be updated');
console.log('Blueprint catalog integrity OK: 91 unique entries and eight acquisition notes.');
for(const row of blueprints)for(const lang of ['de','en','fr','es','it'])assert(row['name_'+lang]?.trim(),`Missing blueprint name: ${row.id} ${lang}`);
const name=id=>blueprints.find(row=>row.id===id);
assert.equal(name('advanced-camera').name_it,'Fotocamera avanzata');
assert.equal(name('aphelion-rifle').name_it,'Progetto Aphelion');
assert.equal(name('angled-grip-ii').name_it,'Progetto Impugnatura angolata II');
assert.match(script,/x.id==='aphelion-rifle'\?'aphelion_blueprint'/);
const {runInNewContext}=await import('node:vm');
const window={};
runInNewContext(fs.readFileSync('external-data-labels.js','utf8'),{window,localStorage:{getItem:()=>null}});
assert.equal(window.RFTDataLabels.value('Night Raid / Locked Gate / Hidden Bunker','condition','it'),'Raid notturno / Cancello chiuso / Bunker nascosto');
assert.equal(window.RFTDataLabels.untranslated().length,0);
const emergency=JSON.parse(fs.readFileSync('items.json'));
assert.equal(emergency.length,58);
for(const row of emergency)for(const lang of ['de','en','fr','es','it'])assert(row.name?.[lang]?.trim(),`Missing emergency item name: ${row.id} ${lang}`);
assert.equal(emergency.find(row=>row.id==='dead_flowers').name.fr,'Fleurs fanées');
runInNewContext(fs.readFileSync('quest-supplement.js','utf8'),{window});
for(const language of ['de','fr','es','it']){
  for(const a of Object.values(acquisition))if(a.source)assert.notEqual(window.RFTDataLabels.value(a.source,'source',language),a.source,`Untranslated source: ${language}`);
  for(const q of window.RFTQuestSupplement.merge([]))for(const objective of q.objectives){
    const translated=objective[language]||window.RFTDataLabels.value(objective.en,'quest-objective',language);
    assert(translated&&translated!==objective.en,`Untranslated supplemental objective: ${q.id}, ${language}`);
  }
}
for(const row of emergency)if(row.use){
  assert.equal(row.rftUse.de,row.use);
  for(const lang of ['de','en','fr','es','it'])assert(row.rftUse[lang]?.trim(),`Missing emergency item use label: ${row.id} ${lang}`);
}
