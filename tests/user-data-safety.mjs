import { chromium } from 'playwright';
import { mkdtemp,readFile,rm,writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BASE_URL=process.env.BASE_URL||'http://127.0.0.1:4173/';
const items=JSON.parse(await readFile(new URL('../items.json',import.meta.url),'utf8'));
const goals=JSON.parse(await readFile(new URL('../goals.json',import.meta.url),'utf8'));
const blueprints=JSON.parse(await readFile(new URL('../blueprints.json',import.meta.url),'utf8'));
if(!items.length||!goals.length||!blueprints.length)throw new Error('Safety fixtures are incomplete');

const fixtureItems=items.slice(0,Math.min(items.length,60));
const firstItem=fixtureItems[0];
const firstGoal=goals[0];
const firstBlueprint=blueprints[0];
const firstGoalKey=`${firstGoal.id}:${firstGoal.levels?.[0]?.level}`;
const questUrl='https://raw.githubusercontent.com/RaidTheory/arcraiders-data/main/quests/quality_gate_user_data.json';
const quest={id:'quality_gate_user_data',name:{de:'Nutzerdatentest',en:'User data test'},trader:'Test',objectives:[{de:'Test',en:'Test'}],requiredItemIds:[],rewardItemIds:[],grantedItemIds:[]};
const jsonKeys=new Set(['rftWeaponPlansV1','rftAmplifiedPlansV1','rftAmplifiedResearchV1','arcOutpostBuildTasksV1','arcPlanningPersonal','arcPlanningHistory','arcOwned','arcActiveGoals','arcQuestStatus','arcQuestObjectiveProgress','arc_blueprints_learned_v1','arcNextRaid','arcEventReminders']);
const trackedKeys=['rftWeaponPlansV1','rftAmplifiedPlansV1','rftAmplifiedResearchV1','arcOutpostBuildTasksV1','arcUiLanguage','arcPlanningMigrationV1','arcPlanningPersonal','arcPlanningHistory','arcLang','arcTheme','arcPaletteSurface','arcPaletteAccent','arcOwned','arcActiveGoals','arcQuestStatus','arcQuestObjectiveProgress','arc_blueprints_learned_v1','arcNextRaid','arcEventRegion','arcEventLead','arcEventReminders'];
const reminderStart=new Date(Date.now()+24*60*60*1000).toISOString();
const reminderEnd=new Date(Date.now()+25*60*60*1000).toISOString();
const seed={
  rftWeaponPlansV1:JSON.stringify({anvil:{active:true,from:'1',to:'2',label:'Anvil',materials:[{itemId:firstItem.id,quantity:1}]}}),
  rftAmplifiedPlansV1:JSON.stringify({anvil:['anvil:core']}),rftAmplifiedResearchV1:JSON.stringify({anvil_core:true}),
  arcOutpostBuildTasksV1:JSON.stringify({photo:true,materials:false}),
  arcUiLanguage:'en',arcPlanningMigrationV1:'1',arcPlanningPersonal:JSON.stringify({[firstItem.id]:{itemId:firstItem.id,target:100,status:'active'},[fixtureItems[1].id]:{itemId:fixtureItems[1].id,target:7,status:'paused'},[fixtureItems[2].id]:{itemId:fixtureItems[2].id,target:2,status:'done'}}),arcPlanningHistory:'[]',
  arcLang:'en',arcTheme:'dark',arcPaletteSurface:'black',arcPaletteAccent:'cyan',
  arcOwned:JSON.stringify({[firstItem.id]:42}),arcActiveGoals:JSON.stringify({[firstGoalKey]:true}),
  arcQuestStatus:JSON.stringify({quality_gate_user_data:'done'}),arcQuestObjectiveProgress:JSON.stringify({quality_gate_user_data:['0123456789abcdef-0']}),arc_blueprints_learned_v1:JSON.stringify([firstBlueprint.id]),
  arcNextRaid:JSON.stringify({[firstItem.id]:{target:10,done:false,personal:true,found:5}}),arcEventRegion:'europe',arcEventLead:'15',
  arcEventReminders:JSON.stringify([{key:'quality-gate-reminder',start:reminderStart,end:reminderEnd,name:'Quality Gate',map:'Blue Gate',lead:15,notified:false}])
};

const norm=(raw,key)=>raw===null?null:(jsonKeys.has(key)?JSON.parse(raw):raw);
const equal=(a,b,label)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw new Error(`${label}: expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`)};

async function installRoutes(page){
  await page.route('https://fonts.googleapis.com/**',route=>route.fulfill({status:200,contentType:'text/css',body:''}));
  await page.route('https://fonts.gstatic.com/**',route=>route.fulfill({status:200,contentType:'font/woff2',body:Buffer.alloc(0)}));
  await page.route('https://static.cloudflareinsights.com/**',route=>route.fulfill({status:200,contentType:'text/javascript',body:''}));
  await page.route('https://raw.githubusercontent.com/RamasFieldTool/Arc-companion/live-events-data/live-events.json',route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({conditions:[{type:'major',conditionName:'Safety fixture',mapDisplayName:'Fixture map',regions:{europe:{start:'2099-01-01T00:00:00Z',end:'2099-01-02T00:00:00Z'}}}]})}));
  await page.route('https://raw.githubusercontent.com/RaidTheory/arcraiders-data/2a4abebb2486a633070f4e260058bcd5ad4511d6/bots.json',route=>route.fulfill({status:200,contentType:'application/json',body:'[]'}));
  await page.route('https://arcdata.mahcks.com/v1/items**',async route=>{
    const url=new URL(route.request().url());
    const offset=Math.max(0,Number(url.searchParams.get('offset'))||0),limit=Math.max(1,Number(url.searchParams.get('limit'))||45);
    const pageItems=fixtureItems.slice(offset,offset+limit);
    const body={type:'items',total:fixtureItems.length,count:pageItems.length,offset,limit,items:pageItems};
    if(offset+limit<fixtureItems.length)body.next=`/v1/items?full=true&offset=${offset+limit}&limit=${limit}`;
    await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(body)});
  });
  await page.route('https://raw.githubusercontent.com/RamasFieldTool/Arc-companion/catalog-data/items-full-snapshot.json',route=>route.fulfill({status:503,body:'{}'}));
  await page.route('https://api.github.com/repos/RaidTheory/arcraiders-data/contents/items?ref=main',route=>route.fulfill({status:503,body:'{}'}));
  await page.route('https://api.github.com/repos/RaidTheory/arcraiders-data/contents/quests?ref=main',route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify([{name:'quality_gate_user_data.json',type:'file',download_url:questUrl}])}));
  await page.route(questUrl,route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(quest)}));
}
async function waitReady(page){await page.waitForFunction(()=>document.querySelector('#dataStatusPersistent')?.dataset.state==='live',{timeout:30000});}
async function snapshot(page){return page.evaluate(({keys,json})=>Object.fromEntries(keys.map(key=>{const raw=localStorage.getItem(key);return [key,raw===null?null:(json.includes(key)?JSON.parse(raw):raw)]})),{keys:trackedKeys,json:[...jsonKeys]});}
async function openBackup(page){
  if(!(await page.locator('#appLauncher').isVisible())){await page.locator('#appBack').click();await page.locator('#appLauncher').waitFor({state:'visible'});}
  await page.locator('[data-app-target="backupPanel"]').click();
  await page.waitForFunction(()=>document.querySelector('#backupPanel')?.classList.contains('launcher-active'));
}
async function importBackup(page,path){
  let confirmed=false,warning='';
  page.once('dialog',async dialog=>{confirmed=true;warning=dialog.message();await dialog.accept();});
  const reloaded=page.waitForNavigation({waitUntil:'domcontentloaded'});
  await page.locator('#backupFile').setInputFiles(path);
  await reloaded;
  await waitReady(page);
  await page.waitForFunction(()=>!!window.RFTPlanningUI);
  if(!confirmed)throw new Error('Backup confirmation was not shown');
  if(!/create a backup before continuing/i.test(warning))throw new Error('Import confirmation does not advise saving current data first');
}

const browser=await chromium.launch({headless:true});
const temp=await mkdtemp(join(tmpdir(),'rft-user-data-'));
try{
  const context=await browser.newContext({viewport:{width:412,height:915},screen:{width:412,height:915},isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (Linux; Android 16; RamasFieldToolSafetyTest) AppleWebKit/537.36 Chrome/140 Mobile Safari/537.36'});
  await context.addInitScript(data=>{if(sessionStorage.getItem('__rft_seeded')==='1')return;for(const [k,v] of Object.entries(data))localStorage.setItem(k,v);sessionStorage.setItem('__rft_seeded','1');},seed);
  const page=await context.newPage();
  const pageErrors=[],consoleErrors=[];let deliberateOffline=false;
  page.on('pageerror',e=>pageErrors.push(String(e)));
  page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('Backup import failed')&&!(deliberateOffline&&m.text().includes('net::ERR_INTERNET_DISCONNECTED')))consoleErrors.push(m.text())});
  await installRoutes(page);
  await page.goto(BASE_URL,{waitUntil:'domcontentloaded'});await waitReady(page);

  const initial=await snapshot(page);
  for(const key of trackedKeys)equal(initial[key],norm(seed[key]??null,key),`Startup/update changed ${key}`);
  console.log('PASS existing user data survives app startup/update');

  deliberateOffline=true;await context.setOffline(true);
  await page.locator('[data-app-target="itemsSection"]').click();
  const label=firstItem?.name?.en||firstItem?.name?.de||firstItem.id;
  await page.locator('#q').fill(String(label).slice(0,8));
  if(await page.locator('#out .card').count()<1)throw new Error('Loaded catalog became unusable after connection loss');
  equal(await snapshot(page),initial,'Connection loss changed persisted user data');
  await context.setOffline(false);deliberateOffline=false;await page.locator('#appBack').click();
  console.log('PASS loaded browser session survives simulated connection loss');

  await openBackup(page);
  const downloadPromise=page.waitForEvent('download');await page.locator('#backupExport').click();
  const download=await downloadPromise,backupPath=join(temp,'roundtrip.json');await download.saveAs(backupPath);
  const backup=JSON.parse(await readFile(backupPath,'utf8'));
  if(backup.schema!=='ramas-field-tool-backup'||backup.formatVersion!==2||!/^V?\d+\.\d+\.\d+$/.test(String(backup.appVersion||'')))throw new Error('Export metadata invalid');
  for(const key of trackedKeys)equal(backup.data[key],initial[key],`Export mismatch for ${key}`);
  await page.evaluate(()=>localStorage.clear());await importBackup(page,backupPath);
  equal(await snapshot(page),initial,'Backup round trip did not restore tracked data');
  console.log('PASS backup round trip restores active, paused and completed planning goals');
  const fresh=await browser.newContext();const freshPage=await fresh.newPage();await installRoutes(freshPage);await freshPage.goto(BASE_URL,{waitUntil:'domcontentloaded'});await waitReady(freshPage);await freshPage.waitForFunction(()=>!!window.RFTPlanningUI&&!!document.getElementById('arcLanguageButton'));
  if(await freshPage.locator('#arcLanguageFirstRun').isVisible())await freshPage.locator('#arcLanguageFirstRun [data-first-language="en"]').click();
  await openBackup(freshPage);await importBackup(freshPage,backupPath);equal(await snapshot(freshPage),initial,'Fresh browser context import differs');await fresh.close();
  console.log('PASS fresh browser context restores all tracked backup data');

  const legacyRaid={[firstItem.id]:{target:3,done:false}};
  const old={...backup,formatVersion:1,appVersion:'V12.9.0',exportedAt:'2026-01-01T00:00:00.000Z',data:{...backup.data,arcOwned:{[firstItem.id]:7},arcNextRaid:legacyRaid}};
  for(const key of ['arcPlanningPersonal','arcPlanningHistory','arcPlanningMigrationV1','arcUiLanguage','arcOutpostBuildTasksV1','rftWeaponPlansV1','rftAmplifiedPlansV1','rftAmplifiedResearchV1'])delete old.data[key];
  old.data.futureSafeSetting={untouched:true};
  const oldPath=join(temp,'older-version.json');await writeFile(oldPath,JSON.stringify(old));
  await openBackup(page);await importBackup(page,oldPath);
  equal((await snapshot(page)).arcOutpostBuildTasksV1,initial.arcOutpostBuildTasksV1,'V1 backup without Outpost changed local Outpost progress');
  equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('arcOwned')||'{}')),old.data.arcOwned,'Older app-version backup was not restored');
  equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('arcNextRaid')||'{}')),legacyRaid,'Legacy raid entry was not restored');
  const afterOld=await snapshot(page);
  for(const key of ['arcPlanningPersonal','arcPlanningHistory','arcPlanningMigrationV1','arcUiLanguage','arcOutpostBuildTasksV1','rftWeaponPlansV1','rftAmplifiedPlansV1','rftAmplifiedResearchV1'])equal(afterOld[key],initial[key],`V1 omitted key must be preserved: ${key}`);
  equal(await page.evaluate(()=>localStorage.getItem('futureSafeSetting')),null,'Unknown backup field was written');
  console.log('PASS old backup preserves omitted planning data and ignores unknown fields');
  const personalOld={...old,data:{...old.data,arcNextRaid:{[firstItem.id]:{target:10,done:true,personal:true,found:9},[fixtureItems[3].id]:{target:10,done:true,personal:true,found:9}},arcOwned:{[firstItem.id]:2}}};const personalOldPath=join(temp,'old-personal.json');await writeFile(personalOldPath,JSON.stringify(personalOld));await openBackup(page);await importBackup(page,personalOldPath);
  equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('arcOwned')||'{}')),personalOld.data.arcOwned,'Legacy progress changed stock');
  const migrated=await page.evaluate(()=>JSON.parse(localStorage.getItem('arcPlanningPersonal')||'{}'));equal(migrated[firstItem.id],initial.arcPlanningPersonal[firstItem.id],'Legacy migration overwrote newer personal goal');equal(migrated[fixtureItems[3].id],{itemId:fixtureItems[3].id,target:10,status:'active',source:'legacy-raid'},'Legacy personal migration differs');await page.reload();await waitReady(page);equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('arcPlanningPersonal')||'{}')),migrated,'Reload duplicated legacy migration');console.log('PASS old personal backup migrates once without interpreting found/done as stock or completion');

  const absentOutpost={...backup,data:{...backup.data,arcOutpostBuildTasksV1:null}};
  const absentOutpostPath=join(temp,'outpost-clear.json');await writeFile(absentOutpostPath,JSON.stringify(absentOutpost));
  await openBackup(page);await importBackup(page,absentOutpostPath);
  equal((await snapshot(page)).arcOutpostBuildTasksV1,null,'Explicit Outpost null did not clear the covered field');

  const beforeReject=await snapshot(page);await openBackup(page);
  await page.locator('#backupFile').setInputFiles({name:'broken.json',mimeType:'application/json',buffer:Buffer.from('{ broken')});
  await page.waitForFunction(()=>document.querySelector('#backupStatus')?.classList.contains('is-error'));equal(await snapshot(page),beforeReject,'Malformed backup changed data');
  const unsupported={...backup,formatVersion:999};
  await page.locator('#backupFile').setInputFiles({name:'future.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(unsupported))});
  await page.waitForFunction(()=>document.querySelector('#backupStatus')?.classList.contains('is-error'));equal(await snapshot(page),beforeReject,'Unsupported backup changed data');
  const polluted=structuredClone(backup);polluted.data.arcOwned=JSON.parse('{"__proto__":1,"safe":2}');
  await page.locator('#backupFile').setInputFiles({name:'polluted.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(polluted))});
  await page.waitForFunction(()=>document.querySelector('#backupStatus')?.classList.contains('is-error'));equal(await snapshot(page),beforeReject,'Unsafe backup changed data');
  const invalidObjectives=structuredClone(backup);invalidObjectives.data.arcQuestObjectiveProgress={quality_gate_user_data:['not-a-valid-objective-key']};
  await page.locator('#backupFile').setInputFiles({name:'invalid-objective-progress.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(invalidObjectives))});
  await page.waitForFunction(()=>document.querySelector('#backupStatus')?.classList.contains('is-error'));equal(await snapshot(page),beforeReject,'Invalid quest objective progress changed data');
  const failsOnWrite=structuredClone(backup);
  failsOnWrite.data.arcOutpostBuildTasksV1={photo:false,bully:true};
  failsOnWrite.data.arcOwned={[firstItem.id]:999};
  await page.evaluate(()=>{
    const native=Storage.prototype.setItem;
    Storage.prototype.setItem=function(key,value){
      if(key==='arcOwned'){Storage.prototype.setItem=native;throw new DOMException('Test quota','QuotaExceededError')}
      return native.call(this,key,value);
    };
  });
  await page.locator('#backupStatus').evaluate(el=>el.classList.remove('is-error'));
  const quotaDialog=new Promise(resolve=>page.once('dialog',async dialog=>{await dialog.accept();resolve()}));
  await page.locator('#backupFile').setInputFiles({name:'quota-check.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(failsOnWrite))});
  await quotaDialog;
  await page.waitForFunction(()=>document.querySelector('#backupStatus')?.classList.contains('is-error'));
  equal(await snapshot(page),beforeReject,'Partially written backup did not roll back to the original state');
  console.log('PASS simulated quota failure rolls back a partial backup without data loss');

  console.log('PASS invalid and unsafe backups are rejected without data loss');

  if(pageErrors.length)throw new Error(`Uncaught browser errors: ${pageErrors.join(' | ')}`);
  if(consoleErrors.length)throw new Error(`Unexpected console errors: ${consoleErrors.join(' | ')}`);
  const recovery=await browser.newContext();
  const recoveryPage=await recovery.newPage();
  await recoveryPage.addInitScript(()=>{if(sessionStorage.getItem('recoverySeeded'))return;sessionStorage.setItem('recoverySeeded','1');localStorage.setItem('arcOwned','{unterminated');localStorage.setItem('arcUiLanguage','en');localStorage.setItem('arcQuestStatus','{\"bad_state\":123}');localStorage.setItem('arcOwned.recovery','previous raw data')});
  await installRoutes(recoveryPage);
  await recoveryPage.goto(BASE_URL,{waitUntil:'domcontentloaded'});await waitReady(recoveryPage);
  await recoveryPage.locator('#progressStorageWarning[role=alert]').filter({hasText:'Some saved progress could not be read'}).waitFor();
  await recoveryPage.waitForFunction(()=>!!window.RFTPlanningUI);
  await recoveryPage.waitForFunction(()=>!!document.getElementById('arcLanguageButton'));
  if(await recoveryPage.locator('#arcLanguageFirstRun').isVisible())await recoveryPage.locator('#arcLanguageFirstRun [data-first-language="en"]').click();
  for(const [locale,fragment] of Object.entries({de:'nicht lesbar',en:'could not be read',fr:'illisible',es:'no se puede leer',it:'non è leggibile'})){
    await recoveryPage.evaluate(locale=>{localStorage.setItem('arcUiLanguage',locale);window.dispatchEvent(new Event('arc-language-change'))},locale);
    await recoveryPage.locator('#progressStorageWarning').filter({hasText:fragment}).waitFor();
  }
  await recoveryPage.evaluate(()=>{localStorage.setItem('arcUiLanguage','en');window.dispatchEvent(new Event('arc-language-change'))});
  const corrupt=await recoveryPage.evaluate(id=>{
    saveOwned(id,123);setQuestState('bad_state','active');
    return ['arcOwned','arcOwned.recovery','arcOwned.recovery.latest','arcQuestStatus','arcQuestStatus.recovery'].map(k=>localStorage.getItem(k));
  },firstItem.id);
  equal(corrupt,['{unterminated','previous raw data','{unterminated','{"bad_state":123}','{"bad_state":123}'],'Unreadable progress was overwritten or recovery copy missing');
  await openBackup(recoveryPage);await importBackup(recoveryPage,backupPath);
  equal(await recoveryPage.locator('#progressStorageWarning').count(),0,'Valid recovery import did not clear warning');
  equal(await snapshot(recoveryPage),initial,'Recovery import did not restore tracked data');
  await recovery.close();
  console.log('PASS malformed local stock does not stop startup and remains recoverable');

  await context.close();console.log('All user-data safety scenarios passed.');
}finally{await browser.close();await rm(temp,{recursive:true,force:true});}
