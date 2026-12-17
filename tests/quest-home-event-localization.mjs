import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.env.BASE_URL || 'http://127.0.0.1:4173/';
const colors = rgb => rgb.match(/\d+(?:\.\d+)?/g).slice(0,3).map(Number);
const luminance = rgb => rgb.map(v=>v/255).map(v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4)
  .reduce((total,v,i)=>total+v*[0.2126,0.7152,0.0722][i],0);
const contrast = (ink,back) => {
  const [light,dark] = [luminance(colors(ink)),luminance(colors(back))].sort((a,b)=>b-a);
  return (light+0.05)/(dark+0.05);
};
const labels = {
  de:['Quests','Queststatus','HAUPTBEDINGUNG','Nordamerika','10 Min. vorher','Quell-ID'],
  en:['Quests','Quest status','MAJOR','North America','10 min before','Source ID'],
  fr:['Quêtes','Statut de la quête','CONDITION MAJEURE','Amérique du Nord','10 min avant','Identifiant source'],
  es:['Misiones','Estado de la misión','CONDICIÓN PRINCIPAL','Norteamérica','10 min antes','ID de origen'],
  it:['Missioni','Stato della missione','CONDIZIONE PRINCIPALE','Nord America','10 min prima','ID di origine']
};
const questCopy={
  de:['Testquest','Laufen','Check the tower (Originalziel · Übersetzung fehlt)'],
  en:['Test quest','Go','Check the tower'],
  fr:['Test quest (Titre original · traduction indisponible)','Aller','Check the tower (Objectif original · traduction indisponible)'],
  es:['Test quest (Título original · traducción no disponible)','Ir','Check the tower (Objetivo original · traducción no disponible)'],
  it:['Test quest (Titolo originale · traduzione non disponibile)','Vai','Check the tower (Obiettivo originale · traduzione non disponibile)']
};
const eventNames={
  de:['Waffenruhe','Pendola-Pass','Kartenbedingung ohne Übersetzung','Karte ohne Übersetzung'],
  en:['Ceasefire','Pendola Pass','Test Original Event','Test Original Map'],
  fr:['Cessez-le-feu','Col de Pendola','Condition sans traduction','Carte sans traduction'],
  es:['Alto el fuego','Paso de Pendola','Condición sin traducción','Mapa sin traducción'],
  it:['Cessate il fuoco','Passo di Pendola','Condizione senza traduzione','Mappa senza traduzione']
};
const browser = await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
try {
  const context = await browser.newContext({viewport:{width:360,height:800},isMobile:true,hasTouch:true});
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror',error=>errors.push(String(error)));
  await page.route('https://arcdata.mahcks.com/v1/items**',route=>route.fulfill({status:503,body:'{}'}));
  await page.route('https://raw.githubusercontent.com/RamasFieldTool/Arc-companion/catalog-data/items-full-snapshot.json',route=>route.fulfill({status:503,body:'{}'}));
  await page.route('https://api.github.com/repos/RaidTheory/arcraiders-data/contents/items?ref=main',route=>route.fulfill({status:503,body:'{}'}));
  const questUrl='https://raw.githubusercontent.com/RaidTheory/arcraiders-data/main/quests/test-shortcut.json';
  await page.route('https://api.github.com/repos/RaidTheory/arcraiders-data/contents/quests?ref=main',route=>route.fulfill({json:[{name:'test-shortcut.json',type:'file',download_url:questUrl}]}));
  await page.route(questUrl,route=>route.fulfill({json:{id:'quest-home-test',name:{en:'Test quest',de:'Testquest'},trader:'Celeste',objectives:[{en:'Go',de:'Laufen',fr:'Aller',es:'Ir',it:'Vai'},{en:'Check the tower'}],requiredItemIds:[{itemId:'unknown_test_required',quantity:1}],rewardItemIds:[],grantedItemIds:[]}}));
  const liveFeed='https://raw.githubusercontent.com/RamasFieldTool/Arc-companion/live-events-data/live-events.json';
  const recently=new Date(Date.now()-60000).toISOString();
  const later=new Date(Date.now()+7200000).toISOString();
  const tomorrow=new Date(Date.now()+86400000).toISOString();
  await page.route(liveFeed,route=>route.fulfill({json:{syncedAt:recently,conditions:[{conditionName:'Ceasefire',mapDisplayName:'Pendola Pass',type:'major',regions:{europe:{start:recently,end:later}}},{conditionName:'Test Original Event',mapDisplayName:'Test Original Map',type:'minor',regions:{europe:{start:later,end:tomorrow}}}]}}));

  await page.goto(base+'?firstlang=1');
  const dialog=page.getByRole('dialog',{name:'Choose your language'});
  await dialog.waitFor();
  const {ink,helper,back}=await dialog.evaluate(el=>{
    const card=el.querySelector('.arc-language-first-card');
    return {ink:getComputedStyle(card.querySelector('h2')).color,helper:getComputedStyle(card.querySelector('p')).color,back:getComputedStyle(card).backgroundColor};
  });
  assert(contrast(ink,back)>=4.5,'Insufficient dialog title contrast');
  assert(contrast(helper,back)>=4.5,'Insufficient dialog helper contrast');
  await dialog.getByRole('button',{name:'Deutsch'}).click();
  const progressKeys=['arcOwned','arcActiveGoals','arcPlanningPersonal','arcQuestStatus','arcQuestObjectiveProgress'];
  const progress=()=>page.evaluate(keys=>Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)])),progressKeys);
  const before=await progress();
  const home=()=>page.locator('#appBack').click();
  const shortcut=page.locator('#launcherQuestShortcut');
  const changeLanguage=async code=>{
    await page.locator('#arcLanguageButton').click();
    await page.locator('#arcLanguageMenu [data-arc-language="'+code+'"]').click();
  };
  let objectiveKeys;
  for (const [code,[name,status,event,region,lead,idLabel]] of Object.entries(labels)) {
    if(code!=='de')await changeLanguage(code);
    await shortcut.waitFor();
    await page.waitForFunction(name=>document.querySelector('#launcherQuestShortcut').textContent===name,name);
    assert((await shortcut.boundingBox()).height>=44,'Quest shortcut target under 44px');
    await shortcut.tap();
    const fixtureQuest=page.locator('#questDrawer [data-quest-record="quest-home-test"]');
    await fixtureQuest.waitFor();
    assert.equal(new URL(page.url()).hash,'#planningQuests');
    assert.equal(await page.locator('#planningTabGoals').getAttribute('aria-selected'),'true');
    assert.equal(await page.locator('[data-goal-category="quests"]').getAttribute('aria-pressed'),'true');
    assert.equal(await fixtureQuest.locator('.quest-state').getAttribute('aria-label'),status);
    assert.equal(await fixtureQuest.locator('.quest-state [data-state="open"]').getAttribute('aria-pressed'),'true');
    assert((await fixtureQuest.locator('.quest-localized-item').innerText()).includes(idLabel),'Missing source-ID fallback label');
    const [questTitle,...objectiveLabels]=questCopy[code];
    assert.equal(await fixtureQuest.locator('h3').innerText(),questTitle);
    await fixtureQuest.locator('summary').tap();
    assert.deepEqual(await fixtureQuest.locator('.quest-objective > span').allTextContents(),objectiveLabels);
    const keys=await fixtureQuest.locator('[data-objective-key]').evaluateAll(inputs=>inputs.map(input=>input.dataset.objectiveKey));
    objectiveKeys??=keys;
    assert.deepEqual(keys,objectiveKeys,'Locale changes must not change objective identities');
    const [unknown,known]=await page.evaluate(()=>questObjectiveEntries({
      rftSupplement:true,
      objectives:[{en:'Check the tower'},{en:'Locate the Nomad Camp below the Railyard.'}]
    }).map(entry=>entry.label));
    assert.equal(unknown,objectiveLabels[1],'Untranslated supplement text must be marked, not silently displayed');
    const curated=await page.evaluate(locale=>window.RFTDataLabels.translation('Locate the Nomad Camp below the Railyard.',locale),code);
    assert.equal(known,code==='en'?'Locate the Nomad Camp below the Railyard.':curated,'Keep the curated supplement translation');

    assert.deepEqual(await progress(),before,'Opening the quest tracker must not change saved progress');
    await home();
    await page.waitForFunction(()=>document.activeElement?.id==='launcherQuestShortcut');
    await page.locator('#appLauncher [data-app-target="liveEventsDrawer"]').tap();
    await page.locator('#liveEventsActive .live-event-card').waitFor();
    assert.equal(await page.locator('#liveEventsActive .live-event-card small').innerText(),event);
    assert.equal(await page.locator('#liveEventsRegion option[value="north-america"]').textContent(),region);
    assert.equal(await page.locator('#liveEventsLead option[value="10"]').textContent(),lead);
    const activeCard=page.locator('#liveEventsActive .live-event-card');
    const upcomingCard=page.locator('#liveEventsUpcoming .live-event-card');
    const [condition,map,unknownCondition,unknownMap]=eventNames[code];
    assert.equal(await activeCard.locator('strong').innerText(),condition);
    assert.equal(await activeCard.locator('.live-event-copy > span').innerText(),map);
    assert.equal(await upcomingCard.locator('strong').innerText(),unknownCondition);
    assert.equal(await upcomingCard.locator('.live-event-copy > span').innerText(),unknownMap);
    assert.equal(await upcomingCard.locator('button').getAttribute('data-event-key'),`europe|Test Original Event|Test Original Map|${later}`);
    await home();
  }
  await page.goto(new URL('#planningQuests',base).href);
  await page.locator('#questDrawer [data-quest-record="quest-home-test"]').waitFor();
  assert.equal(await page.locator('#planningTabGoals').getAttribute('aria-selected'),'true');
  assert((await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth))<=4,'Horizontal overflow at 360px');
  assert.deepEqual(errors,[]);
  console.log('PASS: first-run contrast, one-click/deep-linked quest view, protected local progress, event and quest UI in five languages, 360px emulation');
} finally { await browser.close(); }
