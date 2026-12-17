import { chromium, expect } from 'playwright/test';
import { readFile, mkdir } from 'node:fs/promises';
import { installItemCatalogRoute } from './helpers/item-catalog.mjs';
const base=process.env.BASE_URL||'http://127.0.0.1:4173/';
const fixture=JSON.parse(await readFile(new URL('./fixtures/item-find-locations.json',import.meta.url),'utf8'));
const local=JSON.parse(await readFile(new URL('../items.json',import.meta.url),'utf8'));
const descriptionCopy={
 de:['Prüfbeschreibung DE','Beschreibung noch nicht auf Deutsch verfügbar.','Nicht recycelbar'],
 en:['Fixture description EN','Description not available in English yet.','Not recyclable'],
 fr:['Description de test FR','Description pas encore disponible en français.','Non recyclable'],
 es:['Descripción de prueba ES','Descripción aún no disponible en español.','No reciclable'],
 it:['Descrizione di prova IT','Descrizione non ancora disponibile in italiano.','Non riciclabile']
};
const fullFixture={id:'locale_full_probe',name:Object.fromEntries(Object.keys(descriptionCopy).map(code=>[code,'Locale Full Probe'])),description:Object.fromEntries(Object.entries(descriptionCopy).map(([code,copy])=>[code,copy[0]])),recyclable:false};
const partialFixture={id:'locale_partial_probe',name:{en:'Locale Partial Probe'},description:{de:'Nur deutscher Ausgangstext'},recyclable:false};
const items=[...fixture.items,local.find(item=>item.id==='wires'),fullFixture,partialFixture];
const browser=await chromium.launch({headless:true});
try {
 await mkdir('test-artifacts/ui',{recursive:true});
 for(const theme of ['dark','light']) for(const viewport of [{width:1280,height:900},{width:360,height:800}]) {
  const context=await browser.newContext({viewport,hasTouch:viewport.width===360});
  await context.addInitScript(theme=>{
   localStorage.setItem('arcPaletteSurface',theme);
   localStorage.setItem('arcLang','en');localStorage.setItem('arcUiLanguage','en');localStorage.setItem('arcLanguageOnboardingPending','0');
  },theme);
  const page=await context.newPage(),errors=[];
  page.on('pageerror',error=>errors.push(String(error)));
  await installItemCatalogRoute(page,items);
  await page.route('https://raw.githubusercontent.com/RamasFieldTool/Arc-companion/catalog-data/items-full-snapshot.json',route=>{
   const snapshot=[{id:'magnetic_accelerator',name:{en:'Magnetic Accelerator',it:'Acceleratore Magnetico'}},...Array.from({length:499},(_,i)=>({id:'snapshot_fixture_'+i,name:{en:'Fixture '+i}}))];
   return route.fulfill({json:{schema:'ramas-field-tool-item-snapshot',formatVersion:1,count:snapshot.length,items:snapshot}});
  });
  await page.route('https://raw.githubusercontent.com/RaidTheory/arcraiders-data/*/bots.json',route=>route.fulfill({json:fixture.bots}));
  const questUrl='https://raw.githubusercontent.com/RaidTheory/arcraiders-data/main/quests/location_test.json';
  await page.route('https://api.github.com/repos/RaidTheory/arcraiders-data/contents/quests?ref=main',route=>route.fulfill({json:[{name:'location_test.json',type:'file',download_url:questUrl}]}));
  await page.route(questUrl,route=>route.fulfill({json:{id:'location_test',name:{en:'Location regression'},objectives:[],requiredItemIds:[],rewardItemIds:[],grantedItemIds:[]}}));
  await page.goto(base,{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>(typeof items!=='undefined'&&items.some(i=>i.id==='magnetic_accelerator'))&&document.querySelector('#dataStatusPersistent')?.dataset.state==='live');
  await page.locator('[data-app-target="itemsSection"]').click();
  await page.locator('#itemsSection').waitFor({state:'visible'});
  const q=page.locator('#q'),card=page.locator('#out .card[data-item-id="magnetic_accelerator"]').first();
  const details=card.locator('details.find-locations');
  await q.fill('Magnetic Accelerator');await expect(card).toBeVisible();await expect(details).toHaveCount(1);
  await expect(details).not.toHaveAttribute('open','');
  await details.locator('summary').click();await expect(details.locator('.find-locations-body')).toBeVisible();
  const report=details.locator('.find-location-report');await expect(report).toHaveAttribute('href',/^mailto:ramasfieldtool@proton\.me\?/);
  const reportText=await report.evaluate(a=>decodeURIComponent(a.href));
  if(!reportText.includes('magnetic_accelerator')||!reportText.includes('Suggested correction')||!reportText.includes('Source or evidence'))throw Error('Item correction draft is missing the item identifier or editable correction/source prompts');
  await expect(details.locator('.find-locations-body small').last()).toContainText('Nothing is sent or stored automatically');
  for(const expected of ['Exodus','MATRIARCH','THE QUEEN','Dam Battlegrounds','Spaceport','The Blue Gate'])await expect(details).toContainText(expected);
  await details.locator('summary').click();await expect(details.locator('.find-locations-body')).toBeHidden();
  await details.locator('summary').click();
  for(const [language,query,title,map,label] of [
   ['de','Magnetischer Beschleuniger','Mögliche Fundorte','Damm-Schlachtfelder','Magnetischer Beschleuniger'],
   ['en','Magnetic Accelerator','Possible find locations','Dam Battlegrounds','Magnetic Accelerator'],
   ['fr','Accélérateur Magnétique','Lieux possibles','Champ de bataille du barrage','Accélérateur Magnétique'],
   ['es','Acelerador Magnético','Posibles lugares','Campos de batalla de la presa','Acelerador Magnético'],
   // English stays searchable; the controlled snapshot supplies the matching Italian name.
   ['it','Magnetic Accelerator','Possibili luoghi','Campi di battaglia della diga','Acceleratore Magnetico']
  ]) {
   await page.locator('#appBack').click();
   await page.locator('#arcLanguageButton').click();await page.locator(`#arcLanguageMenu [data-arc-language="${language}"]`).click();
   await page.waitForFunction(expected=>document.documentElement.dataset.uiLanguage===expected,language);
   await page.locator('[data-app-target="itemsSection"]').click();
   await expect(details.locator('summary')).toHaveText(title);
   await q.fill(query);await expect(card).toBeVisible();await expect(details.locator('summary')).toHaveText(title);
   await expect(details.locator('.find-locations-body')).toBeVisible();await expect(details).toContainText(map);
   await expect(card.locator('h3')).toHaveText(label);
   if(theme==='dark'&&viewport.width===360){
    const [translated,unavailable,notRecyclable]=descriptionCopy[language];
    await q.fill('locale full probe');
    const full=page.locator('.card[data-item-id="locale_full_probe"]');
    await expect(full.locator('.desc')).toContainText(translated);
    await expect(full.locator('.recycle')).toContainText(notRecyclable);
    await q.fill('locale partial probe');
    const partial=page.locator('.card[data-item-id="locale_partial_probe"]');
    await expect(partial.locator('.desc')).toContainText(language==='de'?'Nur deutscher Ausgangstext':unavailable);
    if(language!=='de')await expect(partial.locator('.desc')).not.toContainText('Nur deutscher Ausgangstext');
    await q.fill(query);await expect(card).toBeVisible();
   }

  }
  await q.fill('Mini Pump');
  await expect(page.locator('.card[data-item-id=mini_pump]')).toContainText('Nome originale · traduzione mancante');
  await q.fill('Basic Camera');
  const camera=page.locator('.card[data-item-id=basic_camera]');
  await expect(camera.locator('.desc')).toContainText('Descrizione non ancora disponibile in italiano.');
  await expect(camera.locator('.desc')).not.toContainText('Workbench');
  await q.fill('');await expect(page.locator('#out .card')).toHaveCount(0);
  await q.fill('Wires');const plain=page.locator('#out .card[data-item-id="wires"]');await expect(plain).toBeVisible();
  // Existing UX deliberately shows a localized no-data message rather than hiding the section.
  await plain.locator('summary').click();await expect(plain.locator('.find-locations-body')).toContainText('Non sono disponibili informazioni');
  await expect(plain).not.toContainText(/undefined|null|\[object Object\]/);
  await q.fill('Magnetic Accelerator');await expect(card).toBeVisible();
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
  if(overflow>4)throw new Error(`Horizontal overflow: ${overflow}px`);
  const box=await details.locator('summary').boundingBox();if(!box||box.height<44)throw new Error('Location toggle touch area below 44px');
  if(theme==='dark'&&viewport.width===360){
   await page.locator('#appBack').click();
   await page.locator('[data-app-target="spawnPanel"]').click();
   await page.locator('#spawnMapSelect').waitFor({state:'visible'});
   await page.locator('#spawnMapSelect').selectOption('stella-montis-upper');
   await page.waitForFunction(()=>document.querySelector('#spawnViewport').dataset.map==='stella-montis-upper'&&document.querySelectorAll('#spawnMarkers .spawn-marker').length>0);
   await page.locator('#spawnExpand').click();
   await page.locator('#layerRaiders').click();await page.locator('#spawnMarkers .spawn-marker').first().click();
   const mapReport=page.locator('#spawnSelected .spawn-selected-report');await expect(mapReport).toBeVisible();
   const mapDraft=new URL(await mapReport.getAttribute('href'));
   const subject=mapDraft.searchParams.get('subject');
   const body=mapDraft.searchParams.get('body');
   const markerLabel=await page.locator('#spawnMarkers .spawn-marker').first().getAttribute('aria-label');
   const markerId=markerLabel?.match(/^Possibile punto di partenza (.+)$/)?.[1];
   if(!markerId||mapDraft.protocol!=='mailto:'||mapDraft.pathname!=='ramasfieldtool@proton.me'||
     subject!==`Correzione della mappa: stella-montis-upper ${markerId}`||
     !body?.includes('(stella-montis-upper)')||!body.includes(`Indicatore: ${markerId}`)||
     !body.includes('Correzione proposta:')||!body.includes('Fonte o prova:'))throw Error('Italian map correction draft is missing map/marker context or localized correction/source prompts');
   await expect(page.locator('#spawnSelected small')).toHaveText('Apre una bozza di posta. Nulla viene inviato o salvato automaticamente.');
   if(await page.evaluate(()=>Object.keys(localStorage).some(key=>/report|submission/i.test(key))))throw Error('Map correction draft persisted report data');
  }
  await page.screenshot({path:`test-artifacts/ui/find-locations-${theme}-${viewport.width}.png`,fullPage:true});
  const contrast=await details.evaluate(el=>{
   const rgb=s=>s.match(/[\d.]+/g).slice(0,3).map(Number);
   const lum=c=>c.map(x=>{x/=255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4}).reduce((sum,x,i)=>sum+x*[.2126,.7152,.0722][i],0);
   const bg=lum(rgb(getComputedStyle(el).backgroundColor));
   return [...el.querySelectorAll('.find-locations-body,.find-locations-body b,.find-locations-body small,.find-locations-body a')].map(node=>{const fg=lum(rgb(getComputedStyle(node).color));return (Math.max(bg,fg)+.05)/(Math.min(bg,fg)+.05)});
  });
  if(contrast.some(ratio=>ratio<4.5))throw new Error(`${theme}: insufficient location text contrast ${contrast}`);
  if(errors.length)throw new Error(errors.join('\n'));
  console.log(`PASS find locations ${theme} ${viewport.width}px: fixture, report draft, toggle, DE/EN/FR/ES/IT, no-data, runtime`);
  await context.close();
 }
} finally {await browser.close()}
