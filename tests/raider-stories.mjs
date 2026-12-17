import { chromium } from 'playwright';
import { installCommunityMediaRoutes } from './helpers/community-media-externals.mjs';
import { readFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const storyContext={window:{},document:{documentElement:{lang:'de'},readyState:'loading',addEventListener(){}},MutationObserver:class{observe(){}}};
storyContext.window.addEventListener=()=>{};
vm.runInNewContext(await readFile(new URL('../raider-stories.js',import.meta.url),'utf8'),storyContext);
const buriedMemorySource=storyContext.window.RFTCommunityStories.find(story=>story.id==='ergeht-es-euch-auch-manchmal-so');
assert.equal(buriedMemorySource.title,'Ergeht es euch auch manchmal so ?');
assert.equal(buriedMemorySource.author,'Zoe Bristow');
assert.equal(buriedMemorySource.theme,'buried-memory');
assert.equal(buriedMemorySource.image,'assets/stories/ergeht-es-euch-auch-manchmal-so-zoe-bristow.webp');
assert.equal(buriedMemorySource.imageWidth,1229);
assert.equal(buriedMemorySource.imageHeight,1536);
assert.equal(createHash('sha256').update(await readFile(new URL('../assets/stories/ergeht-es-euch-auch-manchmal-so-zoe-bristow.webp',import.meta.url))).digest('hex'),'bf2db454440e83afdaa83869a573487b5ed26f49fbbfdb02f83ce7076a751915');
const lastBlowSource=storyContext.window.RFTCommunityStories.find(story=>story.id==='der-letzte-schlag');
assert.equal(lastBlowSource.author,'Zoe Bristow');
assert.equal(lastBlowSource.title,'Der letzte Schlag');
assert.equal(lastBlowSource.editorialNote,'Redaktioneller Titel – Originaltitel nicht bestätigt');
assert.equal(lastBlowSource.content,"Mitten im Sumpf stand dieser eine Baum. Und dort hing sie...\nEine Wespe. Allein.\nDer Panzer aufgerissen, die metallenen Flügel zerfetzt. Das sonst so aggressive Leuchten ihrer Sensoren flackerte nur noch schwach, als würde ihr Kern jeden Moment endgültig verlöschen.\nSie griff nicht an. Sie konnte vermutlich gar nicht mehr. Nur dieses leise, kaputte Sirren lag in der Luft... ein Geräusch, das eher nach Schmerz klang als nach Gefahr.\nIch blieb vor ihr stehen und hielt meine Spitzhacke fest umklammert. Kein Gewehr. Kein heldenhafter letzter Schuss. Nur kalter Stahl in einer Welt, die längst vergessen hat, was Gnade eigentlich bedeutet.\nFür einen Moment sah sie mich an und plötzlich wirkte sie nicht mehr wie eine Maschine aus dem endlosen Krieg Mensch gegen Maschine. Nur wie etwas, das zu lange gelitten hatte.\nVielleicht war sie zu diesem Baum geflogen, weil sie wusste, dass es vorbei war. Vielleicht wartete sie einfach nur darauf, dass endlich jemand den Mut hat, es zu beenden.\nDann hob ich die Spitzhacke.\nEin einziger Schlag. Schnell. Endgültig.\nDanach war da nur noch Stille zwischen den Bäumen des Sumpfes.\nUnd für einen winzigen Augenblick hatte ich das Gefühl, als wäre sie mir dankbar gewesen.");
assert.equal(lastBlowSource.imageWidth,1536);
assert.equal(lastBlowSource.imageHeight,864);
const lastBlowTitles={de:'Der letzte Schlag',en:'The Final Blow',fr:'Le dernier coup',es:'El golpe final',it:'Il colpo finale'};
for(const lang of ['de','en','fr','es','it']){
  assert.equal(lastBlowSource.translations[lang].title,lastBlowTitles[lang]);
  assert.ok(lastBlowSource.translations[lang].summary);
  assert.ok(lastBlowSource.translations[lang].content.length>800);
  assert.ok(lastBlowSource.translations[lang].editorialNote);
}

const pickaxeTherapySource=storyContext.window.RFTCommunityStories.find(story=>story.id==='spitzhacken-therapie');
assert.equal(pickaxeTherapySource.author,'Zoe Bristow');
assert.equal(pickaxeTherapySource.imageWidth,1536);
assert.equal(pickaxeTherapySource.imageHeight,898);
assert.equal(createHash('sha256').update(await readFile(new URL('../assets/stories/spitzhacken-therapie-zoe-bristow.jpg',import.meta.url))).digest('hex'),'eed31c12652af89511bb924755927bdf5281fab93875f5af2ed4ce2563c65a1b');

const zoeSource=storyContext.window.RFTCommunityStories.find(story=>story.id==='captain-defib');
assert.equal(createHash('sha256').update(zoeSource.content).digest('hex'),'d1120f76cb09b6df1e25e35e819da53e9b34f4fb6eeb1232caf0c25e794e07b4');
const zoeTitles={de:'Die Legende von CaptainDefib',en:'The Legend of CaptainDefib',fr:'La légende de CaptainDefib',es:'La leyenda de CaptainDefib'};
for(const lang of ['de','en','fr','es']){
  assert.equal(zoeSource.translations[lang].title,zoeTitles[lang]);
  assert.ok(zoeSource.translations[lang].content.length>2500);
  assert.ok(zoeSource.translations[lang].content.includes(zoeSource.translations[lang].nameQuestion));
  assert.equal(zoeSource.translations[lang].content.split('"CaptainDefib"').length,2);
}

const leaperSource=storyContext.window.RFTCommunityStories.find(story=>story.id==='leaper');
assert.equal(leaperSource.author,'Zoe Bristow');
assert.equal(createHash('sha256').update(leaperSource.content).digest('hex'),'b960714c1a5cbb9cdb907155340b47e75258a872c7a0d6bf271c0354057e9386');
assert.ok(leaperSource.content.endsWith('Der Springer ist eine Tragikomödie auf vier Beinen.'));
assert.ok(!leaperSource.content.includes('Eine Anmerkung zu meinem Bild'));
assert.equal(createHash('sha256').update(await readFile(new URL('../assets/stories/leaper-zoe-bristow.jpg',import.meta.url))).digest('hex'),'1912297ffaa1b9fb1fce69f72ad1e3282f5c6313c34425d6a2cc38b32a656229');
for(const lang of ['de','en','fr','es']){
  assert.ok(leaperSource.translations[lang].content.length>3500);
  assert.ok(leaperSource.translations[lang].title);
  assert.ok(leaperSource.translations[lang].editorialNote);
}

const BASE_URL=process.env.BASE_URL||'http://127.0.0.1:4173/';
const requestedWidth=process.env.STORY_TEST_WIDTH;
assert.ok(requestedWidth===undefined||['360','390','430'].includes(requestedWidth),'STORY_TEST_WIDTH must be 360, 390 or 430');
const widths=values=>values.filter(width=>requestedWidth===undefined||requestedWidth===String(width));
const bluffSource=storyContext.window.RFTCommunityStories.find(story=>story.id==='veraeppelt');
assert.equal(bluffSource.author,'Zoe Bristow');
assert.equal(createHash('sha256').update(bluffSource.content).digest('hex'),'0dbc80ffde9cac5c0f9ca4214d02c910b928dfead4a6d71078d0bad328b3de0b');
assert.equal(createHash('sha256').update(await readFile(new URL('../assets/stories/veraeppelt-zoe-bristow.jpg',import.meta.url))).digest('hex'),'3a1db039d6cee1e2ba64ab16f54bd07b24d24430c2ad48f6683a0fae94d3fabd');
for(const lang of ['de','en','fr','es','it']){
  assert.ok(bluffSource.translations[lang].title);
  assert.ok(bluffSource.translations[lang].content.length>6000);
  assert.equal(bluffSource.translations[lang].content.split('\n').length,43);
}
const items=JSON.parse(await readFile(new URL('../items.json',import.meta.url),'utf8'));
const originalHash='7ab9b61aa40f645f6304258baaffdc878cafd7c55eef508d200cd1d67607ea39';
const imageHash='028adc01c3ac543acc0850b0bb91fb9e21505dc610be963190549bd35e8aef14';
assert.equal(createHash('sha256').update(await readFile(new URL('../assets/stories/versteckspiel-chris-fenzelino.jpg',import.meta.url))).digest('hex'),imageHash);
const labels={
  de:['Geschichte lesen','← Zurück zu den Geschichten','← Zurück zu den Fanwerken'],
  en:['Read story','← Back to Raider Stories','← Back to Fan Creations'],
  fr:['Lire l’histoire','← Retour aux récits','← Retour aux créations des fans'],
  es:['Leer historia','← Volver a las historias','← Volver a las creaciones de fans']
};
const storyExpected={
  de:{title:'Versteckspiel',summary:'Drei gegen einen. Geduldig warten sie im Dunkeln auf ihr Opfer.',first:'Ich warte. Warte bis endlich jemand kommt.',last:'Sie machen es uns so einfach…',credit:'Geschichte von Chris Fenzelino'},
  en:{title:'Hide and Seek',summary:'Three against one. They wait patiently in the darkness for their victim.',first:'I wait. I wait for someone to finally come.',last:'They make it so easy for us…',credit:'Community Story by Chris Fenzelino'},
  fr:{title:'Cache-cache',summary:'Trois contre un. Ils attendent patiemment leur victime dans l’obscurité.',first:'J’attends. J’attends que quelqu’un finisse enfin par arriver.',last:'Ils nous rendent les choses tellement faciles…',credit:'Histoire de la communauté par Chris Fenzelino'},
  es:{title:'El escondite',summary:'Tres contra uno. Esperan pacientemente a su víctima en la oscuridad.',first:'Espero. Espero hasta que por fin aparezca alguien.',last:'Nos lo ponen demasiado fácil…',credit:'Historia de la comunidad de Chris Fenzelino'}
};
assert.equal(createHash('sha256').update(await readFile(new URL('../assets/stories/captain-defib-zoe-bristow.jpg',import.meta.url))).digest('hex'),'5553adcdc9ceae95525486ccc0e6c7ede6ff9c8189e3c5a350840d9fae194e6e');
const songs=['https://suno.com/s/vbkPccvrI66ij4gJ','https://suno.com/s/trsx9nLKROxaw5fW','https://suno.com/s/vkAaYpLp5LkJyuVz','https://suno.com/s/xqxasdeSvRKfs74o'];

async function installRoutes(page){
  await page.route('https://arcdata.mahcks.com/v1/items**',route=>{
    const url=new URL(route.request().url());
    const offset=Number(url.searchParams.get('offset'))||0,limit=Number(url.searchParams.get('limit'))||45;
    const body={type:'items',total:items.length,count:items.slice(offset,offset+limit).length,offset,limit,items:items.slice(offset,offset+limit)};
    if(offset+limit<items.length)body.next=`/v1/items?full=true&offset=${offset+limit}&limit=${limit}`;
    return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(body)});
  });
  await page.route('https://api.github.com/repos/RaidTheory/arcraiders-data/contents/quests?ref=main',route=>route.fulfill({status:200,contentType:'application/json',body:'[]'}));
}
async function visible(page,selector){await page.locator(selector).waitFor({state:'visible'});}
async function hash(page,value){await page.waitForFunction(expected=>location.hash===expected,value);}
async function waitForStoryControls(page){
  await page.waitForFunction(()=>typeof window.arcSetLanguage==='function'&&Boolean(document.querySelector('#arcLanguageButton')));
}
async function checkText(page,language){
  const expected=storyExpected[language];
  await waitForStoryControls(page);
  await page.waitForFunction(({language,title,credit})=>document.querySelector('.fan-story-body')?.lang===language&&document.querySelector('.fan-story-title')?.textContent===title&&!document.querySelector('.fan-story-body h3')&&document.querySelector('.fan-story-credit p')?.textContent===credit,{language,title:expected.title,credit:expected.credit});
  const text=await page.locator('.fan-story-body').evaluate(el=>[...el.children].map(node=>node.textContent).join('\n\n'));
  assert.equal(await page.locator('.fan-story-body').getAttribute('lang'),language);
  assert.equal(await page.locator('.fan-story-title').textContent(),expected.title);
  assert.ok(text.startsWith(expected.first),text.slice(0,180));
  assert.ok(text.endsWith(expected.last),text.slice(-180));
  assert.equal(await page.locator('.fan-story-body h3').count(),0,'Story title must not be repeated inside the reading body');
  assert.equal(await page.locator('.fan-story-credit p').first().textContent(),expected.credit);
  if(language==='de')assert.equal(createHash('sha256').update(text).digest('hex'),originalHash,'German original prose, punctuation and whitespace must remain verbatim');
}
async function checkLayout(page,expectedInk='rgb(238, 231, 220)'){
  const metrics=await page.evaluate(()=>{
    const body=document.querySelector('.fan-story-body'),style=getComputedStyle(body.querySelector('p'));
    const buttons=[...document.querySelectorAll('.fan-story-view>.fan-view-back,.fan-story-social')].map(el=>el.getBoundingClientRect().height);
    return {overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,bodyOverflow:body.scrollWidth-body.clientWidth,font:parseFloat(style.fontSize),line:parseFloat(style.lineHeight),ink:style.color,buttons,paragraphInks:[...body.querySelectorAll('p:not(.fan-legend-reveal)')].map(p=>getComputedStyle(p).color)};
  });
  assert.ok(metrics.overflow<=1,JSON.stringify(metrics));
  assert.ok(metrics.bodyOverflow<=1,JSON.stringify(metrics));
  assert.ok(metrics.font>=17&&metrics.line/metrics.font>=1.7,JSON.stringify(metrics));
  assert.equal(metrics.ink,expectedInk);
  assert.ok(metrics.paragraphInks.every(ink=>ink===metrics.ink),JSON.stringify(metrics));
  assert.ok(metrics.buttons.every(height=>height>=44),JSON.stringify(metrics));
}

await mkdir(new URL('../test-artifacts/stories/',import.meta.url),{recursive:true});
const browser=await chromium.launch({headless:true});
try{
  for(const width of widths([360,430]))for(const surface of ['light','dark','black']){
    const context=await browser.newContext({viewport:{width,height:900},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    await installCommunityMediaRoutes(context);
    await context.addInitScript(surface=>{
      if(!localStorage.getItem('arcUiLanguage')){
        localStorage.setItem('arcLang','de');
        localStorage.setItem('arcUiLanguage','de');
      }
      localStorage.setItem('arcLanguageOnboardingPending','0');
      localStorage.setItem('arcPaletteSurface',surface);
    },surface);
    const page=await context.newPage(),errors=[];
    page.on('pageerror',error=>errors.push(String(error)));
    await installRoutes(page);
    await page.goto(BASE_URL+'#raiderRadio/stories/veraeppelt',{waitUntil:'domcontentloaded'});
    await waitForStoryControls(page);
    await visible(page,'.fan-story-detail');
    for(const language of ['de','en','fr','es','it']){
      const expected=bluffSource.translations[language];
      console.log(`Veräppelt language check ${width}px ${surface}: ${language}`);
      await page.locator('#appBack').tap();await visible(page,'#appLauncher');
      await page.locator('#arcLanguageButton').tap();
      await page.locator(`#arcLanguageMenu [data-arc-language="${language}"]`).tap();
      await page.waitForFunction(lang=>document.documentElement.lang===lang,language);
      await page.locator('[data-app-target="raiderRadio"]').tap();
      await page.locator('[data-fan-view="stories"]').tap();await visible(page,'.fan-stories-grid');
      await page.locator('[data-story-id="veraeppelt"] .fan-story-read').tap();await visible(page,'.fan-story-detail');
      try{
        await page.waitForFunction(({lang,title})=>document.querySelector('.fan-story-body')?.lang===lang&&document.querySelector('.fan-story-title')?.textContent===title,{lang:language,title:expected.title});
      }catch(error){
        console.error(await page.evaluate(()=>({hash:location.hash,lang:document.documentElement.lang,title:document.querySelector('.fan-story-title')?.textContent,bodyLang:document.querySelector('.fan-story-body')?.lang})));
        throw error;
      }
      assert.equal(await page.locator('.fan-story-body').evaluate(el=>[...el.children].map(node=>node.textContent).join('\n\n')),expected.content);
      assert.equal(await page.locator('.fan-story-detail .fan-story-author').textContent(),'Zoe Bristow');
      const cover=page.locator('.fan-story-hero>img');
      await page.waitForFunction(()=>document.querySelector('.fan-story-hero>img')?.naturalWidth===1229);
      assert.equal(await cover.evaluate(img=>img.naturalHeight),1536);
      const ratio=await cover.evaluate(img=>{const r=img.getBoundingClientRect();return r.width/r.height});
      assert.ok(Math.abs(ratio-1229/1536)<0.01,'Portrait cover must retain its aspect ratio');
      await checkLayout(page);
      if(width===360&&surface==='dark'&&language==='de')await page.screenshot({path:new URL('../test-artifacts/stories/veraeppelt-de-dark-360.png',import.meta.url).pathname,fullPage:true});
    }
    await page.reload({waitUntil:'domcontentloaded'});
    await page.waitForFunction(()=>document.querySelector('.fan-story-body')?.lang==='it');
    await page.locator('.fan-story-view>.fan-view-back').tap();await visible(page,'.fan-stories-grid');
    assert.equal(await page.locator('[data-story-id="veraeppelt"] .fan-story-card-title').textContent(),bluffSource.translations.it.title);
    assert.deepEqual(errors,[]);
    console.log(`PASS Veräppelt ${width}px ${surface}: five languages, full prose, portrait cover, reload and back navigation`);
    await context.close();
  }
  for(const width of widths([360,390,430]))for(const surface of ['light','dark','black'])for(const language of ['de','en','fr','es']){
    const context=await browser.newContext({viewport:{width,height:900},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    await installCommunityMediaRoutes(context);
    await context.addInitScript(({language,surface})=>{
      localStorage.setItem('arcLang',language==='de'?'de':'en');
      localStorage.setItem('arcUiLanguage',language);
      localStorage.setItem('arcLanguageOnboardingPending','0');
      localStorage.setItem('arcPaletteSurface',surface);
    },{language,surface});
    const page=await context.newPage(),errors=[];
    await context.route('https://suno.com/s/**',route=>route.fulfill({status:200,contentType:'text/html',body:'<title>Suno destination fixture</title>'}));
    page.on('pageerror',error=>errors.push(String(error)));
    await installRoutes(page);
    await page.goto(BASE_URL,{waitUntil:'domcontentloaded'});
    await page.waitForFunction(l=>document.documentElement.lang===l&&typeof window.arcSetLanguage==='function',language);
    const hubName=({de:'Fanwerke',en:'Fan Creations',fr:'Créations des fans',es:'Creaciones de fans',it:'Creazioni dei fan'})[language];
    await page.waitForFunction(expected=>document.querySelector('#raiderRadio')?.getAttribute('aria-label')===expected,hubName);
    assert.equal(await page.locator('[data-app-target="raiderRadio"] b').textContent(),hubName);
    await page.locator('[data-app-target="raiderRadio"]').tap();
    await visible(page,'.fan-creations-hub');
    await page.locator('[data-fan-view="stories"]').tap();
    await visible(page,'.fan-stories-grid');
    assert.equal(await page.locator('.fan-story-card').count(),7);
    assert.equal(await page.locator('.fan-story-card').first().getAttribute('data-story-id'),'ergeht-es-euch-auch-manchmal-so');
    assert.equal(await page.locator('.fan-story-new').textContent(),({de:'Neu',en:'New',fr:'Nouveau',es:'Nuevo'})[language]);
    if(width===360&&surface==='light'&&language==='de'){
      const targetCard=page.locator('[data-story-id="ergeht-es-euch-auch-manchmal-so"]');
      await page.waitForFunction(()=>{const image=document.querySelector('[data-story-id="ergeht-es-euch-auch-manchmal-so"] img');return image?.complete&&image.naturalWidth===1229&&image.naturalHeight===1536});
      assert.equal(await targetCard.locator('.fan-story-card-title').textContent(),buriedMemorySource.title);
      assert.equal(await targetCard.locator('.fan-story-author').textContent(),'Zoe Bristow');
      assert.equal(await targetCard.locator('img').getAttribute('src'),buriedMemorySource.image);
      await targetCard.locator('.fan-story-read').tap();
      await hash(page,'#raiderRadio/stories/ergeht-es-euch-auch-manchmal-so');
      await visible(page,'.fan-story-detail');
      const hero=page.locator('.fan-story-hero>img');
      await page.waitForFunction(()=>{const image=document.querySelector('.fan-story-hero>img');return image?.complete&&image.naturalWidth===1229&&image.naturalHeight===1536});
      assert.equal(await page.locator('.fan-story-title').textContent(),buriedMemorySource.title);
      assert.equal(await page.locator('.fan-story-detail .fan-story-author').textContent(),'Zoe Bristow');
      assert.equal(await page.locator('.fan-story-detail').getAttribute('data-story-theme'),'buried-memory');
      assert.equal(await page.locator('.fan-story-body').evaluate(el=>[...el.children].map(node=>node.textContent).join('\n\n')),buriedMemorySource.content);
      assert.ok(await hero.evaluate(image=>Math.abs(image.getBoundingClientRect().width/image.getBoundingClientRect().height-image.naturalWidth/image.naturalHeight)<0.01),'The complete portrait cover must retain its natural aspect ratio on mobile');
      await page.locator('.fan-story-view>.fan-view-back').tap();
      await visible(page,'.fan-stories-grid');
    }
    const listMetrics=await page.locator('.fan-stories-grid').evaluate(grid=>{
      const cards=[...grid.querySelectorAll('.fan-story-card')];
      return {height:grid.getBoundingClientRect().height,covers:cards.map(card=>card.querySelector('img').getBoundingClientRect().width),links:cards.map(card=>{const r=card.getBoundingClientRect(),a=card.querySelector('.fan-story-read').getBoundingClientRect();return {row:r.width,link:a.width,height:r.height,linkHeight:a.height}})};
    });
    assert.ok(listMetrics.height<900,JSON.stringify(listMetrics));
    assert.ok(listMetrics.covers.every(width=>width<=65),JSON.stringify(listMetrics));
    assert.ok(listMetrics.links.every(r=>Math.abs(r.row-r.link)<=3&&Math.abs(r.height-r.linkHeight)<=3),'Whole story row must be clickable');
    await page.waitForFunction(({language,title})=>document.querySelector('[data-story-id="versteckspiel"] .fan-story-card-title')?.lang===language&&document.querySelector('[data-story-id="versteckspiel"] .fan-story-card-title')?.textContent===title,{language,title:storyExpected[language].title});
    assert.equal(await page.locator('.fan-story-card[data-story-id="versteckspiel"] .fan-story-card-title').textContent(),storyExpected[language].title);
    assert.equal(await page.locator('.fan-story-card[data-story-id="versteckspiel"] .fan-story-summary').textContent(),storyExpected[language].summary);
    assert.equal(await page.locator('.fan-story-card[data-story-id="versteckspiel"] .fan-story-read').textContent(),labels[language][0]);
    assert.equal(await page.locator('.fan-story-card[data-story-id="versteckspiel"] .fan-story-read').getAttribute('aria-label'),`${labels[language][0]}: ${storyExpected[language].title}`);
    assert.equal(await page.locator('.fan-view:has(.fan-stories-grid)>.fan-view-back').textContent(),labels[language][2]);
    await page.locator('.fan-story-card[data-story-id="versteckspiel"] .fan-story-read').tap();
    await hash(page,'#raiderRadio/stories/versteckspiel');
    await visible(page,'.fan-story-detail');
    await page.waitForFunction(()=>document.querySelector('.fan-story-hero>img')?.naturalWidth===1536);
    assert.equal(await page.locator('.fan-story-hero>img').evaluate(img=>img.naturalHeight),1024);
    assert.equal(await page.locator('.fan-story-view>.fan-view-back').textContent(),labels[language][1]);
    assert.equal(await page.locator('.fan-story-social').getAttribute('target'),'_blank');
    assert.equal(await page.locator('.fan-story-social').getAttribute('rel'),'noopener noreferrer');
    await checkText(page,language);await checkLayout(page);
    if(width===390&&language==='de')await page.screenshot({path:new URL(`../test-artifacts/stories/${surface}-390.png`,import.meta.url).pathname,fullPage:true});
    await page.goBack();await visible(page,'.fan-stories-grid');
    await page.waitForFunction(({language,title})=>document.querySelector('[data-story-id="versteckspiel"] .fan-story-card-title')?.lang===language&&document.querySelector('[data-story-id="versteckspiel"] .fan-story-card-title')?.textContent===title,{language,title:storyExpected[language].title});
    await page.goForward();await visible(page,'.fan-story-detail');await checkText(page,language);
    await page.reload({waitUntil:'domcontentloaded'});await visible(page,'.fan-story-detail');await checkText(page,language);
    await page.locator('.fan-story-view>.fan-view-back').tap();await visible(page,'.fan-stories-grid');
    await page.locator('.fan-view:has(.fan-stories-grid)>.fan-view-back').tap();await visible(page,'.fan-creations-hub');
    await page.locator('[data-fan-view="radio"]').tap();await visible(page,'#raiderRadioSongs');
    assert.deepEqual(await page.locator('#raiderRadioSongs .radio-listen').evaluateAll(links=>links.map(link=>link.href)),songs);
    await page.waitForFunction(()=>[...document.querySelectorAll('#raiderRadioSongs .radio-song img')].every(img=>img.complete&&img.naturalWidth>0));
    if(width===390&&surface==='light'&&language==='en'){
      for(let index=0;index<4;index++){
        const popupPromise=context.waitForEvent('page');await page.locator('#raiderRadioSongs .radio-listen').nth(index).tap();const popup=await popupPromise;
        await popup.waitForLoadState('domcontentloaded');assert.equal(popup.url(),songs[index]);await popup.close();
      }
    }
    await page.locator('#appBack').tap();await visible(page,'#appLauncher');
    await page.locator('[data-app-target="raiderRadio"]').tap();await visible(page,'.fan-creations-hub');
    assert.equal(await page.locator('.fan-story-view').isVisible(),false);
    await page.evaluate(()=>{location.hash='raiderRadio/stories/missing';});await visible(page,'.fan-stories-grid');
    await page.goto(BASE_URL+'#raiderRadio/stories/versteckspiel',{waitUntil:'domcontentloaded'});await visible(page,'.fan-story-detail');
    await checkText(page,language);
    // A real language switch must update the story title, summary/prose and credit too.
    await page.evaluate(()=>window.arcSetLanguage('fr'));await page.waitForFunction(()=>document.documentElement.lang==='fr');
    await page.waitForFunction(()=>document.querySelector('.fan-story-view>.fan-view-back').textContent==='← Retour aux récits');
    await checkText(page,'fr');
    assert.equal(await page.locator('[data-app-target="raiderRadio"] b').textContent(),'Créations des fans');
    // Zoe's story follows the selected app language, including a switch while open.
    await page.goto(BASE_URL+'#raiderRadio/stories/captain-defib',{waitUntil:'domcontentloaded'});
    await visible(page,'.fan-story-detail');
    await waitForStoryControls(page);
    for(const targetLanguage of [language,...['de','en','fr','es'].filter(value=>value!==language)]){
      const expected=zoeSource.translations[targetLanguage];
      await page.evaluate(lang=>window.arcSetLanguage(lang),targetLanguage);
      await page.waitForFunction(({lang,title,note,question})=>
        document.querySelector('.fan-story-body')?.lang===lang&&
        document.querySelector('.fan-story-title')?.textContent===title&&
        document.querySelector('.fan-story-editorial-note')?.textContent===note&&
        document.querySelector('.fan-legend-question')?.textContent===question,
        {lang:targetLanguage,title:expected.title,note:expected.editorialNote,question:expected.nameQuestion});
      const zoeText=await page.locator('.fan-story-body').evaluate(el=>[...el.children].map(node=>node.textContent).join('\n\n'));
      assert.equal(zoeText,expected.content);
      assert.equal(await page.locator('.fan-story-title').getAttribute('lang'),targetLanguage);
      assert.equal(await page.locator('.fan-story-editorial-note').getAttribute('lang'),targetLanguage);
      assert.equal(await page.locator('.fan-legend-reveal').textContent(), '\"CaptainDefib\"');
    }
    await page.waitForFunction(()=>document.querySelector('.fan-story-hero>img')?.naturalWidth===1536);
    assert.equal(await page.locator('.fan-story-hero>img').evaluate(img=>img.naturalHeight),1536);
    assert.equal(await page.locator('.fan-story-detail .fan-story-author').textContent(),'Zoe Bristow');
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1));
    await page.reload({waitUntil:'domcontentloaded'});await visible(page,'.fan-legend-reveal');
    await waitForStoryControls(page);
    await page.locator('.fan-story-view>.fan-view-back').tap();await visible(page,'.fan-stories-grid');
    assert.equal(await page.locator('.fan-story-card').count(),7);
    const cardExpected=zoeSource.translations[await page.evaluate(()=>document.documentElement.lang)];
    assert.equal(await page.locator('[data-story-id="captain-defib"] .fan-story-card-title').textContent(),cardExpected.title);
    assert.equal(await page.locator('[data-story-id="captain-defib"] .fan-story-summary').textContent(),cardExpected.summary);
    // The third story uses the supplied cover and preserves Zoe's exact German text.
    await page.locator('[data-story-id="leaper"] .fan-story-read').tap();
    await hash(page,'#raiderRadio/stories/leaper');await visible(page,'.fan-story-detail');
    for(const targetLanguage of ['de','en','fr','es']){
      const expected=leaperSource.translations[targetLanguage];
      await page.evaluate(lang=>window.arcSetLanguage(lang),targetLanguage);
      await page.waitForFunction(({lang,title,note})=>document.querySelector('.fan-story-body')?.lang===lang&&document.querySelector('.fan-story-title')?.textContent===title&&document.querySelector('.fan-story-editorial-note')?.textContent===note,{lang:targetLanguage,title:expected.title,note:expected.editorialNote});
      const prose=await page.locator('.fan-story-body').evaluate(el=>[...el.children].map(node=>node.textContent).join('\n\n'));
      assert.equal(prose,expected.content);
      assert.equal(await page.locator('.fan-story-detail .fan-story-author').textContent(),'Zoe Bristow');
    }
    await page.waitForFunction(()=>document.querySelector('.fan-story-hero>img')?.naturalWidth===1536);
    assert.equal(await page.locator('.fan-story-hero>img').evaluate(img=>img.naturalHeight),1536);
    assert.equal(await page.locator('.fan-story-detail').getAttribute('data-story-theme'),'forest-tragicomedy');
    await checkLayout(page,'rgb(242, 241, 230)');
    if(width===390&&language==='de'){
      await page.evaluate(()=>window.arcSetLanguage('de'));
      await page.waitForFunction(()=>document.querySelector('.fan-story-body')?.lang==='de');
      await page.screenshot({path:new URL(`../test-artifacts/stories/leaper-${surface}-390.png`,import.meta.url).pathname,fullPage:true});
    }
    await page.reload({waitUntil:'domcontentloaded'});await visible(page,'.fan-story-detail');
    await page.waitForFunction(()=>document.querySelector('.fan-story-body p')&&document.querySelector('.fan-story-hero>img')?.naturalWidth===1536);
    await page.locator('.fan-story-view>.fan-view-back').tap();await visible(page,'.fan-stories-grid');
    assert.equal(await page.locator('[data-story-id="leaper"] .fan-story-author').textContent(),'Zoe Bristow');
    assert.deepEqual(errors,[]);
    console.log(`PASS community story ${width}px ${surface} ${language}: localized story/UI, verbatim DE original, image, layout, hash/history/reload/back, radio covers and links`);
    await context.close();
  }
  // Italian uses the existing selector overlay, rather than arcSetLanguage('it').
  for(const width of widths([360,390]))for(const surface of ['light','dark','black']){
    const context=await browser.newContext({viewport:{width,height:900},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    await installCommunityMediaRoutes(context);
    await context.addInitScript(surface=>{
      if(!localStorage.getItem('arcUiLanguage')){
        localStorage.setItem('arcLang','en');localStorage.setItem('arcUiLanguage','en');
      }
      localStorage.setItem('arcLanguageOnboardingPending','0');localStorage.setItem('arcPaletteSurface',surface);
    },surface);
    const page=await context.newPage(),errors=[];
    page.on('pageerror',error=>errors.push(String(error)));
    await installRoutes(page);
    await page.goto(BASE_URL,{waitUntil:'domcontentloaded'});
    await waitForStoryControls(page);
    for(const language of ['it','de','it','en','it']){
      if(await page.locator('#appBack').isVisible())await page.locator('#appBack').tap();
      await visible(page,'#appLauncher');
      await page.locator('#arcLanguageButton').tap();
      await page.locator(`#arcLanguageMenu [data-arc-language="${language}"]`).tap();
      await page.waitForFunction(lang=>document.documentElement.lang===lang,language);
      await page.locator('[data-app-target="raiderRadio"]').tap();
      await page.locator('[data-fan-view="stories"]').tap();await visible(page,'.fan-stories-grid');
      assert.equal(await page.locator('.fan-story-card').count(),7);
      for(const story of storyContext.window.RFTCommunityStories){
        const expected=story.translations?.[language]||story.translations?.[story.originalLanguage||story.language]||story.translations?.de||{title:story.title,summary:story.summary,content:story.content};
        const expectedLanguage=story.translations?.[language]?language:(story.originalLanguage||story.language||'de');
        assert.ok(expected?.content.length>(story.id==='der-letzte-schlag'?800:1500),`${story.id} ${language}: original story content missing`);
        // The story module and language overlay can update in different frames.
        // Capture each verified view together instead of reading across re-renders.
        const card=await (await page.waitForFunction(({id,title,summary,read})=>{
          const card=document.querySelector(`[data-story-id="${id}"]`);
          const actual={
            title:card?.querySelector('.fan-story-card-title')?.textContent,
            summary:card?.querySelector('.fan-story-summary')?.textContent,
            read:card?.querySelector('.fan-story-read')?.textContent,
          };
          return actual.title===title&&actual.summary===summary&&(!read||actual.read===read)?actual:false;
        },{id:story.id,title:expected.title,summary:expected.summary,read:language==='it'?'Leggi il racconto':null})).jsonValue();
        assert.equal(card.summary,expected.summary);
        if(language==='it')assert.equal(card.read,'Leggi il racconto');
        await page.locator(`[data-story-id="${story.id}"] .fan-story-read`).tap();await visible(page,'.fan-story-detail');
        const detail=await (await page.waitForFunction(({lang,title,content,back,credit})=>{
          const body=document.querySelector('.fan-story-body');
          const actual={
            lang:body?.lang,
            title:document.querySelector('.fan-story-title')?.textContent,
            prose:body?[...body.children].map(node=>node.textContent).join('\n\n'):'',
            back:document.querySelector('.fan-story-view>.fan-view-back')?.textContent,
            credit:document.querySelector('.fan-story-credit p')?.textContent,
          };
          return actual.lang===lang&&actual.title===title&&actual.prose===content&&
            (!back||actual.back===back)&&(!credit||actual.credit===credit)&&
            document.querySelector('.fan-story-hero>img')?.naturalWidth>0?actual:false;
        },{
          lang:expectedLanguage,title:expected.title,content:expected.content,
          back:language==='it'?'← Torna ai racconti':null,
          credit:language==='it'?`Racconto della community di ${story.author}`:null,
        })).jsonValue();
        assert.equal(detail.title,expected.title);
        assert.equal(detail.prose,expected.content);
        const originalNotice=page.locator('.fan-story-detail .fan-story-language-note');
        if(language==='it'&&expectedLanguage!=='it'){
          await originalNotice.waitFor({state:'visible'});
          assert.equal(await originalNotice.textContent(),'Versione originale · traduzione italiana non disponibile');
          assert.equal(await originalNotice.getAttribute('lang'),'it');
          if(story.id==='spitzhacken-therapie'){
            assert.equal(await page.locator('.fan-story-editorial-note').textContent(),'Titolo redazionale – titolo originale non indicato');
          }
        }else if(expectedLanguage===language){
          assert.equal(await originalNotice.count(),0,'A translated story must not be marked untranslated');
        }

        if(language==='it'){
          assert.equal(detail.back,'← Torna ai racconti');
          assert.equal(detail.credit,`Racconto della community di ${story.author}`);
          await checkLayout(page,story.id==='leaper'||story.id==='der-letzte-schlag'||story.id==='spitzhacken-therapie'?'rgb(242, 241, 230)':story.id==='captain-defib'?'rgb(255, 240, 217)':'rgb(238, 231, 220)');
          if(story.id==='captain-defib'){
            assert.equal(await page.locator('.fan-legend-question').textContent(),expected.nameQuestion);
            assert.equal(await page.locator('.fan-legend-reveal').textContent(),'"CaptainDefib"');
            assert.equal(await page.locator('.fan-legend-reveal').evaluate(el=>getComputedStyle(el).color),'rgb(255, 179, 103)');
          }
          await page.reload({waitUntil:'domcontentloaded'});await visible(page,'.fan-story-detail');
          const settledProse=await page.evaluate(async ({content,expectedLanguage})=>{
            const deadline=performance.now()+10000;let stableSince=null;
            while(performance.now()<deadline){
              await new Promise(resolve=>requestAnimationFrame(resolve));
              const body=document.querySelector('.fan-story-body');
              const prose=body?[...body.children].map(node=>node.textContent).join('\n\n'):'';
              if(document.documentElement.lang==='it'&&body?.lang===expectedLanguage&&prose===content){
                stableSince??=performance.now();
                if(performance.now()-stableSince>=600)return prose;
              }else stableSince=null;
            }
            throw new Error('Italian story prose did not remain stable after reload');
          },{content:expected.content,expectedLanguage});
          assert.equal(settledProse,expected.content);
          assert.equal(await page.evaluate(()=>localStorage.getItem('arcUiLanguage')),'it');
          if(width===390)await page.screenshot({path:new URL(`../test-artifacts/stories/${story.id}-it-${surface}-390.png`,import.meta.url).pathname,fullPage:true});
        }
        await page.locator('.fan-story-view>.fan-view-back').tap();await visible(page,'.fan-stories-grid');
      }
    }
    assert.deepEqual(errors,[]);
    console.log(`PASS Italian all seven stories ${width}px ${surface}: real selector IT–DE–IT–EN–IT, complete prose, cards, credits, reload, mobile layout and runtime`);
    await context.close();
  }
}finally{await browser.close();}
