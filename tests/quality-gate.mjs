import { chromium } from 'playwright';
import { readFile } from 'node:fs/promises';
import { installItemCatalogRoute } from './helpers/item-catalog.mjs';

const BASE_URL=process.env.BASE_URL||'http://127.0.0.1:4173/';
const SNAPSHOT_URL='https://raw.githubusercontent.com/RamasFieldTool/Arc-companion/catalog-data/items-full-snapshot.json';
const items=JSON.parse(await readFile(new URL('../items.json',import.meta.url),'utf8'));
if(!Array.isArray(items)||items.length<3) throw new Error('items.json needs at least 3 fixture items');
const fixtureItems=items.slice(0,Math.min(items.length,60));
const snapshotFixture={schema:'ramas-field-tool-item-snapshot',formatVersion:1,generatedAt:'2026-09-24T00:00:00.000Z',source:'quality-gate',sourceRef:'test',count:100,items:[]};
while(snapshotFixture.items.length<100){const source=fixtureItems[snapshotFixture.items.length%fixtureItems.length];snapshotFixture.items.push({...source,id:`quality_snapshot_${snapshotFixture.items.length}_${source.id}`})}
snapshotFixture.count=snapshotFixture.items.length;
const fallbackFiles=fixtureItems.slice(0,3).map((item,index)=>({name:`quality_gate_${index}.json`,type:'file',download_url:`https://raw.githubusercontent.com/RaidTheory/arcraiders-data/main/items/quality_gate_${index}.json`,item}));
const quest={id:'quality_gate_quest',name:{de:'Qualitätstest',en:'Quality gate quest'},trader:'Test',objectives:[{de:'Testziel',en:'Test objective'}],requiredItemIds:[{itemId:fixtureItems[0].id,quantity:1}],rewardItemIds:[],grantedItemIds:[]};
const questUrl='https://raw.githubusercontent.com/RaidTheory/arcraiders-data/main/quests/quality_gate_quest.json';
function itemLabel(item){return item?.name?.de||item?.name?.en||item?.de||item?.en||item?.id||''}
async function installRoutes(page,mode){
 await installItemCatalogRoute(page,fixtureItems,mode);
 if(['short-page','cross-page-duplicate'].includes(mode)){
  const raw=Array.from({length:137},(_,i)=>({...fixtureItems[i%fixtureItems.length],id:`catalog_source_regression_${i}`}));
  await page.route('https://arcdata.mahcks.com/v1/items**',async route=>{
   const u=new URL(route.request().url()),offset=Number(u.searchParams.get('offset')),limit=Number(u.searchParams.get('limit'));
   let slice=raw.slice(offset,offset+limit);
   if(offset===90&&mode==='short-page')slice=slice.slice(0,-1);
   if(offset===90&&mode==='cross-page-duplicate')slice[0]=raw[89];
   await route.fulfill({status:200,json:{items:slice,total:raw.length,count:slice.length,offset,limit,next:offset+limit<raw.length?`?offset=${offset+limit}`:undefined}});
  });
 }
 await page.route(SNAPSHOT_URL,async route=>{if(['snapshot','invalid-live','short-page','cross-page-duplicate'].includes(mode))await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(snapshotFixture)});else await route.fulfill({status:503,contentType:'application/json',body:'{"error":"simulated snapshot outage"}'})});
 await page.route('https://api.github.com/repos/RaidTheory/arcraiders-data/contents/items?ref=main',async route=>{if(mode==='github'||mode==='partial')await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(fallbackFiles.map(({name,type,download_url})=>({name,type,download_url})))});else await route.fulfill({status:503,contentType:'application/json',body:'{"error":"simulated GitHub outage"}'})});
 for(let i=0;i<fallbackFiles.length;i++){const file=fallbackFiles[i];await page.route(file.download_url,async route=>{if(mode==='partial'&&i===fallbackFiles.length-1)await route.fulfill({status:503,contentType:'application/json',body:'{"error":"simulated single-file failure"}'});else await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(file.item)})})}
 await page.route('https://api.github.com/repos/RaidTheory/arcraiders-data/contents/quests?ref=main',async route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify([{name:'quality_gate_quest.json',type:'file',download_url:questUrl}])}));
 await page.route(questUrl,async route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(quest)}));
}
async function waitForState(page,state){await page.waitForFunction(expected=>document.querySelector('#dataStatusPersistent')?.dataset.state===expected,state,{timeout:30000});const actual=await page.locator('#dataStatusPersistent').getAttribute('data-state');if(actual!==state)throw new Error(`Expected data state ${state}, got ${actual}`)}
async function openLauncherTarget(page,target,mobile){const locator=page.locator(`[data-app-target="${target}"]`);if(mobile)await locator.tap();else await locator.click()}
async function openPlanning(page,mobile){await openLauncherTarget(page,'planningSection',mobile);await page.locator('#planningSection').waitFor({state:'visible'});const active=await page.locator('#planningSection').evaluate(el=>el.classList.contains('launcher-active'));if(!active)throw new Error('Planning launcher navigation did not open My Planning')}
async function runScenario(browser,{name,mode,expectedState,interactive=false,mobile=false,cached=false,expiredCache=false}){
 const context=await browser.newContext(mobile?{viewport:{width:412,height:915},screen:{width:412,height:915},isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (Linux; Android 16; RamasFieldToolTest) AppleWebKit/537.36 Chrome/140 Mobile Safari/537.36'}:{viewport:{width:1280,height:900}});
 const cacheItems=Array.from({length:100},(_,i)=>({...fixtureItems[i%fixtureItems.length],id:`quality_cached_${i}`}));
 await context.addInitScript(({cachedItems,seedCache,expired})=>{localStorage.setItem('arcLang','en');localStorage.setItem('arcUiLanguage','en');localStorage.setItem('arcLanguageOnboardingPending','0');if(seedCache){const checkedAt=new Date(Date.now()-(expired?31:0)*24*60*60*1000).toISOString();localStorage.setItem('rftItemCatalogCacheV1',JSON.stringify({version:1,source:'mahcks',checkedAt,items:cachedItems}));localStorage.setItem('rftItemCatalogLastCheckV1',checkedAt)}},{cachedItems:cacheItems,seedCache:cached||expiredCache,expired:expiredCache});
 const page=await context.newPage(),pageErrors=[];let mahcksRequests=0;page.on('request',request=>{if(new URL(request.url()).hostname==='arcdata.mahcks.com')mahcksRequests++});page.on('pageerror',error=>pageErrors.push(String(error)));await installRoutes(page,mode);await page.goto(BASE_URL,{waitUntil:'domcontentloaded'});await waitForState(page,expectedState);const source=await page.evaluate(()=>window.__arcCatalogMeta?.source||'unknown');if(source==='snapshot'){if(expectedState!=='snapshot')throw new Error(`${name}: snapshot source must be shown as snapshot, not ${expectedState}`);if((await page.locator('#dataStatusPersistent').getAttribute('title'))!=='Ramas catalog snapshot active')throw new Error(`${name}: snapshot source is not explained in the persistent status`)}if(cached&&!expiredCache){if(source!=='mahcks')throw new Error(`${name}: cached catalog source should remain Mahcks, got ${source}`);if(mahcksRequests!==0)throw new Error(`${name}: fresh cache made ${mahcksRequests} unnecessary Mahcks request(s)`);if(!(await page.locator('#dataStatusPersistent').getAttribute('title')).includes('Cached Mahcks catalog'))throw new Error(`${name}: cached Mahcks data is not clearly labeled`)}if(expiredCache){await page.waitForFunction(()=>window.RFTCatalogDiagnostics?.().some(entry=>entry.source==='selection'&&entry.outcome==='local-fallback'),null,{timeout:30000});if(source!=='mahcks'||mahcksRequests<1)throw new Error(`${name}: failed monthly refresh did not retain the prior Mahcks cache`);if(!(await page.locator('#dataStatusPersistent').getAttribute('title')).includes('Cached Mahcks catalog'))throw new Error(`${name}: failed monthly refresh lost cached source status`)}
 const version=(await page.locator('#dataStatusDock [data-app-version]').innerText()).trim();if(!/^V\d+\.\d+\.\d+$/.test(version))throw new Error(`${name}: invalid visible app version ${version||'(empty)'}`);
 if(mobile){const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);if(overflow>4)throw new Error(`${name}: horizontal overflow on mobile-emulated viewport (${overflow}px)`);const box=await page.locator('#appLauncher .app-tile').first().boundingBox();if(!box||box.height<44||box.width<44)throw new Error(`${name}: launcher touch target is too small`)}
 if(interactive){
  await openLauncherTarget(page,'itemsSection',mobile);if(source==='snapshot'){const notice=page.locator('#fallbackNotice');await notice.waitFor({state:'visible'});if(!(await notice.innerText()).toLowerCase().includes('snapshot'))throw new Error(`${name}: snapshot notice does not identify the active catalog snapshot`)}const label=itemLabel(fixtureItems[0]);await page.locator('#q').fill(label.slice(0,Math.max(3,Math.min(label.length,8))));if(await page.locator('#out .card').count()<1)throw new Error('Item search returned no cards');if(mobile)await page.locator('#appBack').tap();else await page.locator('#appBack').click();
  const firstGoal=page.locator('#goals input[type="checkbox"]').first();await firstGoal.evaluate(el=>{el.checked=true;el.dispatchEvent(new Event('change',{bubbles:true}))});const activeGoals=await page.evaluate(()=>JSON.parse(localStorage.getItem('arcActiveGoals')||'{}'));if(!Object.keys(activeGoals).length)throw new Error('Goal activation was not persisted');
  await openPlanning(page,mobile);await page.locator('#planningMissing').waitFor({state:'visible'});const planningText=(await page.locator('#planningMissing').textContent()||'').trim();if(!planningText)throw new Error('Unified planning missing-items view is empty after activating a goal');
  if(mobile)await page.locator('#planningTabGoals').tap();else await page.locator('#planningTabGoals').click();await page.locator('#planningGoals').waitFor({state:'visible'});
  await page.locator('#questDrawer .quest-card').first().waitFor({state:'attached'});await page.locator('#questDrawer .quest-card [data-state="active"]').first().evaluate(el=>el.click());const questStates=await page.evaluate(()=>JSON.parse(localStorage.getItem('arcQuestStatus')||'{}'));if(questStates.quality_gate_quest!=='active')throw new Error('Quest activation was not persisted from My Planning');
  const unified=await page.evaluate(()=>window.RFTPlanning?.rows({all:true})||[]);if(!unified.some(row=>row.goals?.some(goal=>goal.kind==='quest'&&goal.id==='quality_gate_quest')))throw new Error('Active quest is missing from unified planning calculation');
  if(mobile){await page.reload({waitUntil:'domcontentloaded'});await waitForState(page,expectedState);const persisted=await page.evaluate(()=>({goals:Object.keys(JSON.parse(localStorage.getItem('arcActiveGoals')||'{}')).length,quest:JSON.parse(localStorage.getItem('arcQuestStatus')||'{}').quality_gate_quest}));if(!persisted.goals||persisted.quest!=='active')throw new Error('Mobile-emulated reload lost locally persisted progress')}
 }
 if(pageErrors.length)throw new Error(`${name}: uncaught browser error(s): ${pageErrors.join(' | ')}`);console.log(`PASS ${name}: ${expectedState} via ${source}`);await context.close();
}

async function runRecovery(browser){
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 await context.addInitScript(()=>{
  if(sessionStorage.getItem('recovery-fixture'))return;
  sessionStorage.setItem('recovery-fixture','1');
  const now=new Date().toISOString();
  localStorage.setItem('arcLang','en');localStorage.setItem('arcUiLanguage','en');localStorage.setItem('arcLanguageOnboardingPending','0');
  localStorage.setItem('arcOwned',JSON.stringify({wire:7}));
  localStorage.setItem('rftItemCatalogLastCheckV1',now);
  localStorage.setItem('rftItemCatalogCacheV1',JSON.stringify({version:1,source:'local-fallback',checkedAt:now,items:[{id:'wire',name:{en:'Wire'}}]}));
 });
 const page=await context.newPage();
 let requests=0;page.on('request',r=>{if(new URL(r.url()).hostname==='arcdata.mahcks.com')requests++});
 await installRoutes(page,'fallback');
 await page.goto(BASE_URL,{waitUntil:'domcontentloaded'});
 await waitForState(page,'fallback');
 await page.waitForFunction(()=>localStorage.getItem('rftItemCatalogRecoveryCheckV1')&&!window.RFTCatalogUpdating&&!window.RFTCatalogBooting);
 if(!requests)throw new Error('Previously stored base data did not receive an immediate recovery check');
 await page.locator('[data-app-target="itemsSection"]').tap();
 const panel=page.locator('#searchCatalogStatus');
 if(!(await panel.innerText()).includes('Base data can be missing items'))throw new Error('Missing inline base-data warning');
 await page.route('https://arcdata.mahcks.com/v1/items**',route=>{
  const offset=Number(new URL(route.request().url()).searchParams.get('offset'))||0;
  const rows=fixtureItems.slice(offset,offset+45);
  return route.fulfill({status:200,json:{items:rows,total:fixtureItems.length,count:rows.length,offset,next:offset+45<fixtureItems.length?'next':undefined}});
 });
 await page.locator('#retrySearchCatalog').tap();
 await waitForState(page,'live');
 if(!(await panel.innerText()).includes('Source: Mahcks'))throw new Error('Live source was not shown after retry');
 const owned=await page.evaluate(()=>JSON.parse(localStorage.getItem('arcOwned')).wire);
 if(owned!==7)throw new Error('Catalog retry touched saved stock');
 console.log('PASS degraded cache migration, visible source, manual retry, retained inventory');
 await context.close();
}

const browser=await chromium.launch({headless:true});try{await runScenario(browser,{name:'Mahcks live + unified planning interactions',mode:'live',expectedState:'live',interactive:true});await runScenario(browser,{name:'Monthly Mahcks cache avoids repeat API requests',mode:'live',expectedState:'cached',cached:true});await runScenario(browser,{name:'Failed monthly refresh retains cached Mahcks catalog',mode:'fallback',expectedState:'cached',expiredCache:true});await runScenario(browser,{name:'Invalid Mahcks page selects validated snapshot',mode:'invalid-live',expectedState:'snapshot'});await runScenario(browser,{name:'Mahcks down, validated Ramas snapshot',mode:'snapshot',expectedState:'snapshot'});await runScenario(browser,{name:'Mahcks and snapshot down, complete RaidTheory catalog',mode:'github',expectedState:'github'});await runScenario(browser,{name:'Mahcks and snapshot down, partial RaidTheory catalog',mode:'partial',expectedState:'partial'});await runScenario(browser,{name:'All external item sources down',mode:'fallback',expectedState:'fallback'});await runScenario(browser,{name:'Mobile browser emulation + unified planning persistence',mode:'snapshot',expectedState:'snapshot',interactive:true,mobile:true});await runScenario(browser,{name:'Slow Mahcks response within timeout remains live',mode:'slow-live',expectedState:'live',mobile:true});await runScenario(browser,{name:'HTTP 200 short page uses snapshot',mode:'short-page',expectedState:'snapshot'});await runScenario(browser,{name:'Cross-page duplicate triggers full snapshot recovery',mode:'cross-page-duplicate',expectedState:'snapshot'});await runRecovery(browser);console.log('All browser and mobile-emulation quality-gate scenarios passed.')}finally{await browser.close()}
