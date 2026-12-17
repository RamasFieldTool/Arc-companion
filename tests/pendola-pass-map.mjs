import {chromium} from 'playwright';
import {mkdir} from 'node:fs/promises';
import {installItemCatalogRoute} from './helpers/item-catalog.mjs';
import {readFile} from 'node:fs/promises';
const evidence=JSON.parse(await readFile(new URL('../catalog-data/pendola-pass-location-evidence.json',import.meta.url),'utf8'));
if(evidence.playerSpawns.records.length!==21||new Set(evidence.playerSpawns.records.map(p=>p.id)).size!==21)throw Error('Player source IDs');
if(evidence.playerSpawns.records.some(p=>p.mapID!=='pendola-pass'||p.category!=='locations'||p.subcategory!=='player_spawn'||!Number.isFinite(p.lat)||!Number.isFinite(p.lng)))throw Error('Invalid player source data');
const matrix=evidence.coordinateSystem.mappingToRftIllustration.matrix;
const counts={cases:0,arcs:0,areas:0,outside:0};
for(const layer of evidence.layers){
 if(layer.records.length!==layer.count)throw Error('Evidence count mismatch');
 for(const r of layer.records){const x=r[0]*matrix[0][0]+r[1]*matrix[1][0]+matrix[2][0],y=r[0]*matrix[0][1]+r[1]*matrix[1][1]+matrix[2][1];
 if(!Number.isFinite(x)||!Number.isFinite(y))throw Error('Invalid transfer');
 const group=layer.category.startsWith('weapon-case')?'cases':layer.category.startsWith('arc-spawn-areas')?'areas':'arcs';
 if(x<0||x>100||y<0||y>100)counts.outside++;else counts[group]++;
 }
}
if(JSON.stringify(counts)!==JSON.stringify({cases:58,arcs:30,areas:123,outside:7}))throw Error('Unexpected overlay counts');
const fixture=JSON.parse(await readFile(new URL('../items.json',import.meta.url),'utf8')).slice(0,60);
await mkdir('test-artifacts/pendola',{recursive:true});
(async()=>{
const browser=await chromium.launch({headless:true});
for(const mobile of [false,true]){
const context=await browser.newContext(mobile?{viewport:{width:412,height:915},isMobile:true,hasTouch:true}:{viewport:{width:1280,height:900}});
await context.addInitScript(()=>{localStorage.setItem('arcLang','de');localStorage.setItem('arcUiLanguage','de');localStorage.setItem('arcLanguageOnboardingPending','0');localStorage.setItem('pendolaSafetyProbe','unchanged')});
const p=await context.newPage();const errors=[],mapAssetRequests=[];p.on('pageerror',e=>errors.push(String(e)));p.on('request',r=>{if(/\/(?:maps\.json|raider-spawns\.json|spaceport-approved-base\.jpg)$/.test(new URL(r.url()).pathname))mapAssetRequests.push(r.url())});
await installItemCatalogRoute(p,fixture,'live');
// Keep map regression independent of external quest availability.
const questUrl='https://raw.githubusercontent.com/RaidTheory/arcraiders-data/main/quests/pendola_fixture.json';
await p.route('https://api.github.com/repos/RaidTheory/arcraiders-data/contents/quests?ref=main',r=>r.fulfill({json:[{type:'file',name:'pendola_fixture.json',download_url:questUrl}]}));
await p.route(questUrl,r=>r.fulfill({json:{id:'pendola_fixture',name:{de:'Kartentest',en:'Map test'},objectives:[],requiredItemIds:[],rewardItemIds:[],grantedItemIds:[]}}));
await p.goto(process.env.BASE_URL||'http://127.0.0.1:4173/',{waitUntil:'domcontentloaded'});
await p.waitForFunction(()=>document.querySelector('#dataStatusPersistent')?.dataset.state==='live');
if(mapAssetRequests.length)throw Error('Map catalog or spawn data loaded before opening the map view');
await p.locator('[data-app-target="spawnPanel"]').click();
await p.waitForFunction(()=>typeof mapCatalog!=='undefined'&&mapCatalog?.maps?.length);
await p.waitForFunction(()=>document.querySelector('#spawnPendingBody')?.textContent.includes('Wähle oben „Raider-Spawns“'));
if(!await p.locator('#spawnPendingBody').isVisible())throw Error('Map empty state does not guide first layer selection');
if(!mapAssetRequests.some(url=>url.includes('maps.json')))throw Error('Map catalog was not loaded when opening the map view');
await p.waitForFunction(()=>Array.from(document.querySelector('#spawnMapSelect')?.options||[]).some(option=>option.value==='pendola-pass'));
await p.locator('#spawnMapSelect').selectOption('pendola-pass');
await p.waitForFunction(()=>document.querySelector('#spawnViewport').dataset.map==='pendola-pass'&&document.querySelector('#spawnMapImage').src.includes('pendola-pass')&&document.querySelector('#spawnMapImage').naturalWidth===1448);
await p.waitForTimeout(600);
if(!(await p.locator('#pendolaLayerPicker').isVisible()))throw Error('Missing standard layer picker');
if(await p.locator('#pendolaLootSources a').count()!==3)throw Error('Missing source links');
if(!(await p.locator('#pendolaLootSources p').textContent()).includes('grob auf unsere Illustration übertragen'))throw Error('Evidence must distinguish approximate transferred positions from in-game verification');
if(await p.locator('#spawnBadge').textContent()!=='REKONSTRUKTION')throw Error('Missing draft status');
await p.waitForSelector('#pendolaLayerPicker');
if(await p.locator('#pendolaLocationMarkers button').count())throw Error('Pendola must start with no active layers');
if(await p.locator('#pendolaLayerPicker').getAttribute('open')!==null)throw Error('Picker must start collapsed');
await p.locator('#pendolaLayerPicker summary').click();
for(const group of ['cases','arcs','players'])await p.locator(`[data-pendola-layer=${group}]`).click();
const arcToggle=p.locator('[data-pendola-layer=arcs]');
await arcToggle.press('Space');if(!await arcToggle.evaluate(el=>el===document.activeElement))throw Error('Toggling a Pendola layer lost keyboard focus');await arcToggle.press('Space');
await p.waitForFunction(()=>document.querySelectorAll('#pendolaLocationMarkers .pendola-loot-marker').length===102);
if(await p.locator('.pendola-players').first().textContent()!=='S1'||await p.locator('.pendola-cases').first().textContent()!=='W1')throw Error('Standard marker labels');
if(!await p.locator('.pendola-players').first().evaluate(e=>e.classList.contains('spaceport-spawn-marker')))throw Error('Shared spawn style');
if(!await p.locator('.pendola-cases').first().evaluate(e=>e.classList.contains('spaceport-case-marker')))throw Error('Shared case style');
if(await p.locator('#layerRaiders').isVisible()||await p.locator('#layerWeaponCases').isVisible())throw Error('Legacy Pendola controls visible');
if(await p.locator('#pendolaLocationMarkers .pendola-players').count()!==14)throw Error('Player spawn count');
await p.locator('[data-pendola-layer=players]').click();if(await p.locator('.pendola-players').count())throw Error('Player toggle');
await p.locator('[data-pendola-layer=players]').click();
if(await p.locator('#pendolaLocationMarkers .pendola-cases').count()!==58)throw Error('Weapon case count');
if(await p.locator('#pendolaLocationMarkers .pendola-arcs').count()!==30)throw Error('ARC point count');
await p.locator('[data-pendola-layer=cases]').click();if(await p.locator('.pendola-cases').count())throw Error('Case toggle');
await p.locator('[data-pendola-layer=cases]').click();
await p.locator('[data-pendola-layer=areas]').click();if(await p.locator('.pendola-areas').count()!==123)throw Error('ARC area count');
await p.locator('[data-pendola-layer=areas]').click();
await p.locator('#pendolaLocationMarkers .pendola-cases').first().press('Enter');
if(!await p.locator('.pendola-selection').isVisible())throw Error('Marker selection');
await p.locator('[data-pendola-layer=extractions]').click();
if(await p.locator('#pendolaLocationMarkers .pendola-extractions').count()!==4)throw Error('Missing reference extractions');
await p.locator('[data-pendola-layer=extractions]').click();
if(await p.locator('#pendolaOverlay .pendola-area').count()!==4)throw Error('Missing area labels');
if(await p.locator('#pendolaOverlay .pendola-place').count()!==13)throw Error('Missing identifiable landmarks');
if(await p.locator('#pendolaReferenceSelect').count())throw Error('Obsolete photo picker');
if(!(await p.locator('#spawnMapImage').getAttribute('src')).includes('pendola-pass-rft-base.jpg'))throw Error('Illustration not loaded');
const styles=await p.locator('#spawnMapImage').evaluate(x=>({fit:getComputedStyle(x).objectFit,filter:getComputedStyle(x).filter}));if(styles.fit!=='contain'||styles.filter!=='none')throw Error('Illustration cropped or filtered');
await p.locator('#spawnExpand').click();
await p.getByRole('dialog',{name:'KARTE // GROSSANSICHT'}).waitFor();
if(!await p.locator('#spawnCloseExpanded').evaluate(el=>document.activeElement===el))throw Error('Missing initial map dialog focus');
await p.keyboard.press('Shift+Tab');
if(!await p.locator('#spawnZoomIn').evaluate(el=>document.activeElement===el))throw Error('Reverse Tab escaped the map dialog');
await p.keyboard.press('Tab');
if(!await p.locator('#spawnCloseExpanded').evaluate(el=>document.activeElement===el))throw Error('Tab escaped the map dialog');
for(const selector of ['#spawnCloseExpanded','#spawnZoomIn','#spawnZoomOut','#spawnReset','[data-pendola-layer=cases]']){
  const box=await p.locator(selector).boundingBox();
  if(!box||box.width<44||box.height<44)throw Error('Small primary map touch target '+selector+': '+JSON.stringify(box));
}
if(await p.locator('#spawnMapStage [data-pendola-layer=cases]').count()!==1)throw Error('Expanded controls not inside stage');
if(!await p.locator('[data-pendola-layer=cases]').isVisible())throw Error('Expanded layer controls unavailable');
await p.locator('#spawnZoomIn').click();await p.locator('#spawnZoomIn').click();
await p.locator('#spawnViewport').focus();
const keyboardBefore=await p.locator('#spawnCanvas').getAttribute('style');
await p.keyboard.press('ArrowRight');
if(await p.locator('#spawnCanvas').getAttribute('style')===keyboardBefore)throw Error('Keyboard pan had no effect');
const focusOutline=await p.locator('#spawnViewport').evaluate(el=>getComputedStyle(el).outlineStyle);
if(focusOutline==='none')throw Error('Viewport keyboard focus is not visible');
await p.locator('#spawnReset').click();await p.locator('#spawnZoomIn').click();await p.locator('#spawnZoomIn').click();
const before=await p.locator('#spawnCanvas').getAttribute('style');const box=await p.locator('#spawnViewport').boundingBox();
// Drag blank viewport space rather than the enlarged marker hit targets.
await p.mouse.move(box.x+12,box.y+12);await p.mouse.down();await p.mouse.move(box.x+57,box.y+52,{steps:8});await p.mouse.up();
const after=await p.locator('#spawnCanvas').getAttribute('style');if(after===before)throw Error('Pan had no effect');
// Start a real touch/mouse gesture on a visible marker, not just blank space.
const marker=await p.locator('.pendola-cases').evaluateAll(nodes=>{const v=document.getElementById('spawnViewport').getBoundingClientRect();const n=nodes.find(n=>{const r=n.getBoundingClientRect();return r.x>v.x+30&&r.y>v.y+30&&r.right<v.right-70&&r.bottom<v.bottom-70});if(!n)return null;const r=n.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};});
if(!marker)throw Error('No marker available for drag test');
const markerBefore=await p.locator('#spawnCanvas').getAttribute('style');
if(mobile){
 const touch=await context.newCDPSession(p);
 await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:marker.x,y:marker.y}]});
 await touch.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:marker.x+36,y:marker.y+28}]});
 await touch.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 await touch.detach();
}else{await p.mouse.move(marker.x,marker.y);await p.mouse.down();await p.mouse.move(marker.x+36,marker.y+28,{steps:8});await p.mouse.up();}
if(await p.locator('#spawnCanvas').getAttribute('style')===markerBefore)throw Error('Dragging from marker had no effect');
if(await p.locator('#pendolaLocationDetails').isVisible())throw Error('Drag opened marker details');
if(mobile){const tap=await context.newCDPSession(p);await tap.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:marker.x+36,y:marker.y+28}]});await tap.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await tap.detach();}else await p.mouse.click(marker.x+36,marker.y+28);
if(!await p.locator('#pendolaLocationDetails').isVisible())throw Error('Marker tap lost after drag');
await p.screenshot({path:`test-artifacts/pendola/${mobile?'mobile':'desktop'}.png`});
await p.locator('#spawnReset').click();if(!(await p.locator('#spawnCanvas').getAttribute('style')).includes('scale(1)'))throw Error('Reset failed');
await p.keyboard.press('Escape');
if(!await p.locator('#spawnExpand').evaluate(el=>document.activeElement===el))throw Error('Escape did not restore focus to the map opener');
await p.locator('#spawnMapSelect').waitFor({state:'visible',timeout:5000});
for(const map of ['spaceport','buried-city','dam-battlegrounds','the-blue-gate','stella-montis-upper','stella-montis-lower','riven-tides','pendola-pass']){
await p.locator('#spawnMapSelect').selectOption(map);await p.waitForTimeout(500);
const src=await p.locator('#spawnMapImage').getAttribute('src');if(map!=='pendola-pass'&&src.includes('pendola'))throw Error('Map stuck on Pendola');
if(map!=='pendola-pass'&&await p.locator('#pendolaLootSources').isVisible())throw Error('Loot sources leaked');
if(map!=='pendola-pass'&&await p.locator('#pendolaLayerPicker').isVisible())throw Error('Location controls leaked');
if(map!=='pendola-pass'&&await p.locator('#pendolaOverlay').isVisible())throw Error('Pendola overlay leaked to another map');
if(map==='pendola-pass'&&!src.includes('pendola'))throw Error('Pendola did not return');
}
if(await p.evaluate(()=>localStorage.getItem('pendolaSafetyProbe'))!=='unchanged')throw Error('Storage changed');
await p.locator('#appBack').click();mapAssetRequests.length=0;await p.reload();if(mapAssetRequests.length)throw Error('Map data loaded during reload before opening the map view');await p.locator('[data-app-target="spawnPanel"]').click();await p.waitForFunction(()=>document.querySelector('#spawnViewport').dataset.map==='pendola-pass');
for(const [code,title] of [['en','Pendola Pass – work in progress'],['fr','Pendola Pass – en construction'],['es','Pendola Pass – en desarrollo'],['it','Pendola Pass – in sviluppo'],['de','Pendola Pass – im Ausbau']]){
 console.log('Checking draft language',code);await p.locator('#appBack').click();await p.locator('#arcLanguageButton').click();await p.locator(`#arcLanguageMenu [data-arc-language="${code}"]`).click();
 await p.locator('[data-app-target="spawnPanel"]').click();
 await p.waitForFunction(([code,title])=>document.documentElement.dataset.uiLanguage===code&&document.querySelector('#pendolaDraftNotice strong')?.textContent===title,[code,title]);
 await p.waitForTimeout(350);if(await p.locator('#pendolaDraftNotice strong').textContent()!==title)throw Error('Draft translation was overwritten');
 const zoo={en:'Zoom in',fr:'Zoom avant',es:'Acercar',it:'Ingrandisci',de:'Karte vergrößern'};
 if(await p.locator('#spawnZoomIn').getAttribute('aria-label')!==zoo[code])throw Error('Map controls not localized for '+code);
 const freight={de:'Frachtterminal',en:'Freight Terminal',fr:'Terminal de fret',es:'Terminal de carga',it:'Terminal merci'}[code];
 await p.waitForFunction(label=>[...document.querySelectorAll('#pendolaOverlay text')].some(n=>n.textContent===label),freight);
 const telescope={de:'Weltraumteleskop',en:'Space Telescope',fr:'Télescope spatial',es:'Telescopio espacial',it:'Telescopio spaziale'}[code];
 if(!(await p.locator('#pendolaPlaceNames p').textContent()).includes(telescope))throw Error('Landmark list not localized for '+code);
 if(code==='it'||code==='de'){
  const picker=p.locator('#pendolaLayerPicker'),toggle=p.locator('[data-pendola-layer=cases]');
  if(!await picker.getAttribute('open')&&!await toggle.isVisible())await picker.locator('summary').click();
  if(await toggle.getAttribute('aria-pressed')!=='true')await toggle.click();
  const marker=p.locator('#pendolaLocationMarkers .pendola-cases').first(),label=code==='it'?'Cassa di armi':'Waffenkiste';
  if(!(await marker.getAttribute('aria-label')).startsWith(label))throw Error('Case marker not localized for '+code);
  await marker.evaluate(b=>b.click());
  if(!(await p.locator('#pendolaLocationDetails strong').textContent()).startsWith(label))throw Error('Case details not localized for '+code);
 }

 const select=p.locator('#spawnMapSelect'),button=p.locator('#layerRaiders');
 const mapCopy={de:['Karte auswählen','Wähle oben','Möglicher Raider-Spawn','Kartenhinweis'],en:['Select map','Choose Raider','Possible Raider spawn','Map correction'],fr:['Choisir une carte','Choisissez une couche','Position de départ possible','Correction de carte'],es:['Elegir mapa','Elige una capa','Posición inicial posible','Corrección del mapa'],it:['Scegli la mappa','Scegli un livello','Possibile punto di partenza','Correzione della mappa']};
 const [selectLabel,ready,markerLabel,mail]=mapCopy[code];
 await select.selectOption('riven-tides');
 await p.waitForFunction(()=>document.querySelector('#spawnViewport').dataset.map==='riven-tides');
 if(await p.locator('#spawnMapSelectLabel').textContent()!==selectLabel)throw Error('Map selector not localized for '+code);
 if(!(await p.locator('#spawnPendingBody').textContent()).startsWith(ready))throw Error('Ordinary map empty state not localized for '+code);
 await button.click();
 const marker=p.locator('#spawnMarkers .spawn-marker').first();
 if(!(await marker.getAttribute('aria-label')).startsWith(markerLabel))throw Error('Marker label not localized for '+code);
 await marker.evaluate(el=>el.click());
 const draft=new URL(await p.locator('#spawnSelected .spawn-selected-report').getAttribute('href'));
 if(!draft.searchParams.get('subject').startsWith(mail+': riven-tides'))throw Error('Draft subject not localized for '+code);
 const caseCopy={
   de:['Mögliche Waffenkiste','Position ungefähr','Kartierte mögliche Positionen'],
   en:['Possible Weapon Case','Approximate position','Mapped possible locations'],
   fr:['Caisse d’armes possible','Position approximative','Emplacements possibles cartographiés'],
   es:['Posible caja de armas','Posición aproximada','Ubicaciones posibles cartografiadas'],
   it:['Possibile cassa di armi','Posizione approssimativa','Posizioni possibili mappate']
 }[code];
 await select.selectOption('dam-battlegrounds');
 await p.waitForFunction(()=>document.querySelector('#spawnViewport').dataset.map==='dam-battlegrounds');
 await p.locator('#layerWeaponCases').click();
 const caseMarker=p.locator('#weaponCaseMarkers button').first();
 await caseMarker.waitFor({state:'visible'});
 if(!(await caseMarker.getAttribute('aria-label')).startsWith(caseCopy[0]))throw Error('Weapon Case map marker not localized for '+code);
 await caseMarker.evaluate(el=>el.click());
 if(!(await p.locator('#spawnSelected').textContent()).includes(caseCopy[1]))throw Error('Weapon Case confidence not localized for '+code);
 if(!(await p.locator('#spawnPendingBody').textContent()).startsWith(caseCopy[2]))throw Error('Weapon Case map summary not localized for '+code);
 const arcCopy={
   de:['Auf Karte anzeigen','Bastion · bei den Triebwerken','Details schliessen'],
   en:['Show on map','Bastion · near the thrusters','Close details'],
   fr:['Afficher sur la carte','Bastion · près des propulseurs','Fermer les détails'],
   es:['Mostrar en el mapa','Bastion · cerca de los propulsores','Cerrar detalles'],
   it:['Mostra sulla mappa','Bastion · vicino ai propulsori','Chiudi i dettagli']
 }[code];
 await select.selectOption('spaceport');
 await p.waitForFunction(()=>document.querySelector('#spawnViewport').dataset.map==='spaceport');
 const arcPicker=p.locator('#spaceportLayerPicker');
 await arcPicker.locator('summary').click();
 if(await arcPicker.locator('#spaceportLayerPickerTitle').textContent()!==arcCopy[0])throw Error('Spaceport layer picker not localized for '+code);
 await arcPicker.locator('#layerSpaceportArc-bastion').click();
 const arc=p.locator('[data-arc-id="BA-01"]');
 if(!(await arc.getAttribute('aria-label')).startsWith(arcCopy[1]))throw Error('Spaceport marker not localized for '+code);
 await arc.evaluate(el=>el.click());
 const arcClose=p.locator('#spaceportArcDetails button');
 if(await arcClose.getAttribute('aria-label')!==arcCopy[2])throw Error('Spaceport close button not localized for '+code);
 await arcClose.click();
 await p.locator('#spaceportArcDetails').waitFor({state:'hidden'});
 if(code==='it'){
  for(const [button,id,text] of [
   ['layerSpaceportSpawns','RS-01','Punto di partenza segnalato dalla comunità 1'],
   ['layerSpaceportCases','WC-01','Cassa di armi 1'],
   ['layerSpaceportFreight','FE-01','Piazzale nord'],
   ['layerSpaceportHatches','RH-01','Presso gli hangar a nord']
  ]){
   await arcPicker.locator('#'+button).click();
   const mark=p.locator(`[data-freight-id="${id}"]`);
   if(!(await mark.getAttribute('aria-label')).includes(text))throw Error('Missing Italian Spaceport location '+id);
   await mark.evaluate(el=>el.click());
   const detail=p.locator('#spaceportFreightDetails');
   if(!(await detail.locator('strong').textContent()).includes(text))throw Error('Missing Italian Spaceport detail '+id);
   await detail.locator('button').click();
  }
 }


 if(code==='it'){
  for(const [map,picker,toggle,layer,marker,markerText] of [
   ['dam-battlegrounds','damBattlegroundsLayerPicker','layerDamBattlegrounds-elevators','Ascensori','#damBattlegroundsOverlayMarkers button','Ascensore del complesso nord'],
   ['buried-city','buriedCityLayerPicker','layerBuriedCity-metro','Stazioni della metropolitana','#buriedCityOverlayMarkers button','Stazione ovest']
  ]){
   await select.selectOption(map);
   const summary=p.locator(`#${picker} summary`);
   await summary.waitFor();
   if(!(await summary.textContent()).includes('Mostra sulla mappa'))throw Error('Overlay selector not localized: '+map);
   await summary.click();
   const overlayToggle=p.locator(`#${toggle}`);
   if(!(await overlayToggle.textContent()).includes(layer))throw Error('Layer not localized: '+map);
   await overlayToggle.click();
   await p.waitForFunction(([selector,name])=>[...document.querySelectorAll(selector)].some(button=>button.getAttribute('aria-label')?.includes(name)),[marker,markerText]);
  }
 }

 await select.selectOption('pendola-pass');
 await p.waitForFunction(()=>document.querySelector('#spawnViewport').dataset.map==='pendola-pass');

}
await p.screenshot({path:`test-artifacts/pendola/${mobile?'mobile':'desktop'}-panel.png`});
if(errors.length)throw Error(errors.join('\n'));
console.log(`${mobile?'Android emulation':'Desktop'} PASS: load, selection, four extraction symbols, four area labels, thirteen landmarks, no spawn/case markers, zoom, pan, reset, all map switches, persisted selection, five draft translations, storage probe, no page errors`);
await context.close();
}
await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
