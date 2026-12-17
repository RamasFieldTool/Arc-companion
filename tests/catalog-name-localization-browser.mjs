import assert from 'node:assert/strict';
import { chromium, expect } from 'playwright/test';
import { installItemCatalogRoute } from './helpers/item-catalog.mjs';

const base=process.env.BASE_URL||'http://127.0.0.1:4173/';
const upstream='https://raw.githubusercontent.com/RamasFieldTool/Arc-companion/catalog-data/items-full-snapshot.json';
const item=(id,name)=>({id,name,type:'Topside Material',value:123,weightKg:0.25,stackSize:9});
const live=[
  {...item('translation_probe',{en:'Translation Probe'}),craftBench:'untranslated_station',recipe:{translation_priority:2,original_material:5,missing_recipe_part:7},recyclesInto:{missing_recycling_part:3,original_material:4},type:'New English Category',rarity:'Future Rank'},
  item('translation_conflict',{en:'New Item Identity'}),
  item('translation_priority',{en:'Priority Probe',it:'Nome dal catalogo attivo'}),
  item('original_material',{en:'Original Material'})
];
const reference=[
  item('translation_probe',{en:'Translation Probe',it:'Nome di prova italiano'}),
  item('translation_conflict',{en:'Old Item Identity',it:'Nome non pertinente'}),
  item('translation_priority',{en:'Priority Probe',it:'Nome dallo storico'}),
  ...Array.from({length:497},(_,i)=>item('unused_'+i,{en:'Unused '+i}))
];
const browser=await chromium.launch({headless:true});
try {
  for(const succeeds of [true,false]){
    const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true});
    await context.addInitScript(()=>{
      localStorage.setItem('arcLang','en');localStorage.setItem('arcUiLanguage','it');
      localStorage.setItem('arcLanguageOnboardingPending','0');
      localStorage.setItem('arcOwned','{"translation_probe":4}');
    });
    const page=await context.newPage();
    await installItemCatalogRoute(page,live);
    let release;
    const hold=new Promise(resolve=>{release=resolve});
    let requests=0;
    await page.route(upstream,async route=>{
      requests++;
      await hold;
      if(succeeds)return route.fulfill({json:{schema:'ramas-field-tool-item-snapshot',formatVersion:1,count:reference.length,items:reference}});
      await route.fulfill({status:503,body:'unavailable'});
    });
    await page.goto(base,{waitUntil:'domcontentloaded'});
    await page.waitForFunction(()=>window.__arcCatalogMeta?.source==='mahcks'&&typeof itemById==='function'&&itemById('translation_probe'));
    assert.equal(requests,0,'Opening the app must not start a names-only download');
    await page.locator('[data-app-target=itemsSection]').click();
    const query=page.locator('#q');
    const card=page.locator('.card[data-item-id=translation_probe]');
    await query.fill('Translation Probe');
    await expect(card.locator('h3')).toHaveText('Translation Probe');
    await expect(card).toContainText('Nome originale · traduzione mancante');
    await expect.poll(()=>requests).toBe(1);
    await card.locator('[data-item-recipe] summary').click();
    await expect(card.locator('[data-item-recipe]')).toHaveAttribute('open','');
    await expect(card.locator('.item-type').last()).toHaveText('Categoria non tradotta');
    await expect(card.locator('.rarity')).toHaveText('Rarità non tradotta');
    await expect(card.locator('[data-item-recipe] li').last()).toHaveText('7× Nome dell’oggetto non disponibile [missing_recipe_part]');
    await expect(card.locator('.recycle')).toContainText('3× Nome dell’oggetto non disponibile [missing_recycling_part]');
    await expect(card.locator('[data-item-recipe] p').first()).toHaveText('Nome della stazione non disponibile [untranslated_station]');
    await expect(card.locator('[data-item-recipe] li').nth(1)).toHaveText('5× Original Material (Nome originale · traduzione mancante)');
    await expect(card.locator('.recycle')).toContainText('4× Original Material (Nome originale · traduzione mancante)');
    const rawLabels=await page.evaluate(()=>['de','en','fr','es','it'].map(locale=>RFTDataLabels.value('New English Category','type',locale)));
    assert.deepEqual(rawLabels,['Kategorie nicht übersetzt','New English Category','Catégorie non traduite','Categoría sin traducir','Categoria non tradotta']);

    const response=page.waitForResponse(upstream);
    release();
    await response;
    if(succeeds){
      await expect(card.locator('h3')).toHaveText('Nome di prova italiano');
      await expect(card.locator('[data-item-recipe]')).toHaveAttribute('open','');
      await expect(card.locator('[data-item-recipe] li').first()).toContainText('2× Nome dal catalogo attivo');
      await query.fill('nome di prova italiano');
      await expect(card).toBeVisible();
      await query.fill('Translation Probe');
      await expect(card).toBeVisible();
      await query.fill('New Item Identity');
      await expect(page.locator('.card[data-item-id=translation_conflict] h3')).toHaveText('New Item Identity');
      await expect(page.locator('.card[data-item-id=translation_conflict]')).not.toContainText('Nome non pertinente');
      await query.fill('Priority Probe');
      await expect(page.locator('.card[data-item-id=translation_priority] h3')).toHaveText('Nome dal catalogo attivo');
    }else{
      await expect(card.locator('h3')).toHaveText('Translation Probe');
      await expect(card).toContainText('Nome originale · traduzione mancante');
    }
    const state=await page.evaluate(()=>({source:window.__arcCatalogMeta?.source,owned:JSON.parse(localStorage.getItem('arcOwned')),item:itemById('translation_probe')}));
    assert.equal(state.source,'mahcks');
    assert.equal(state.owned.translation_probe,4);
    assert.equal(state.item.value,123);
    assert.equal(state.item.type,'New English Category');
    assert.equal(state.item.rarity,'Future Rank');
    assert.equal(state.item.recipe.missing_recipe_part,7);
    assert.equal(state.item.recyclesInto.missing_recycling_part,3);
    assert.deepEqual(state.item.name,{en:'Translation Probe'});
    assert.equal(requests,1);
    await context.close();
  }
  console.log('PASS snapshot names: deferred, identity checked, live name priority, two searchable names, outage fallback and unchanged data');
}finally{await browser.close()}
