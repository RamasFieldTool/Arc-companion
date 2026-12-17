const q=document.querySelector('#q');
const out=document.querySelector('#out');
const status=document.querySelector('#status');
const goalsEl=document.querySelector('#goals');
const summaryEl=document.querySelector('#summary');
const deBtn=document.querySelector('#deBtn');
const enBtn=document.querySelector('#enBtn');
const questDrawer=document.querySelector('#questDrawer');
const questQ=document.querySelector('#questQ');
const questsList=document.querySelector('#questsList');
const questStatus=document.querySelector('#questStatus');
const questResultCount=document.querySelector('#questResultCount');
const questSummary=document.querySelector('#questSummary');
const questToggleLabel=document.querySelector('#questToggleLabel');

let items=[],goals=[],quests=[],usingFallback=false,questLoadError=false;
let questLoadState='loading',questLoadCounts={loaded:0,total:0},questLoadGeneration=0;
let questFilter='all';
let lang='de';
try{lang=localStorage.getItem('arcLang')==='en'?'en':'de'}catch{}

const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const escapeHtml=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const damagedProgress=new Set();
const progressCopy={
  de:'Ein Teil deines gespeicherten Fortschritts ist nicht lesbar. Betroffene Daten lassen sich nicht überschreiben. Stelle sie unter „Daten & Backup“ aus einer intakten Datei wieder her.',
  en:'Some saved progress could not be read. Affected data cannot be overwritten. Use Data & Backup to restore it from a valid file.',
  fr:'Une partie de la progression enregistrée est illisible. Les données concernées sont protégées. Restaurez-les depuis un fichier valide dans Données et sauvegarde.',
  es:'Parte del progreso guardado no se puede leer. Los datos afectados están protegidos. Restáuralos desde un archivo válido en Datos y copia de seguridad.',
  it:'Parte dei progressi salvati non è leggibile. I dati interessati sono protetti. Ripristinali da un file valido in Dati e backup.'
};
function showProgressWarning(text){
  let notice=document.getElementById('progressStorageWarning');
  if(!notice){
    notice=document.createElement('p');notice.id='progressStorageWarning';
    notice.setAttribute('role','alert');notice.className='status warn';
    document.querySelector('main').prepend(notice);
  }
  notice.textContent=text;
}
function renderProgressWarning(){
  if(!damagedProgress.size)return;
  let locale=lang;
  try{locale=localStorage.getItem('arcUiLanguage')||lang}catch{}
  showProgressWarning(progressCopy[locale]||progressCopy.en);
}
window.addEventListener('arc-language-change',renderProgressWarning);
function readProgressRecord(key){
  let raw=null;
  try{
    raw=localStorage.getItem(key);
    if(raw===null)return {};
    const value=JSON.parse(raw);
    const valid=(k,v)=>key==='arcOwned'?typeof v==='number'&&Number.isSafeInteger(v)&&v>=0&&v<=1000000000:
      key==='arcQuestStatus'?['open','active','done'].includes(v):
      key==='arcActiveGoals'?v===true:
      ['photo','materials','flying','bully'].includes(k)&&typeof v==='boolean';
    if(value&&typeof value==='object'&&!Array.isArray(value)&&Object.entries(value).every(([k,v])=>!['__proto__','constructor','prototype'].includes(k)&&valid(k,v)))return value;
    throw new Error('Invalid progress record');
  }catch(error){
    damagedProgress.add(key);
    if(raw!==null)try{
      const saved=localStorage.getItem(key+'.recovery');
      if(saved===null)localStorage.setItem(key+'.recovery',raw);
      else if(saved!==raw&&localStorage.getItem(key+'.recovery.latest')!==raw)localStorage.setItem(key+'.recovery.latest',raw);
    }catch{}
    renderProgressWarning();
    console.warn('Unable to read progress record',key,error);
    return {};
  }
}
function assertProgressWritable(...keys){
  if(keys.some(key=>damagedProgress.has(key))){renderProgressWarning();throw new Error('Unreadable progress is protected')}
}
const owned=readProgressRecord('arcOwned');
const active=readProgressRecord('arcActiveGoals');
const questStates=readProgressRecord('arcQuestStatus');

const T={
  de:{
    activeGoals:'AKTIVE ZIELE',manageGoals:'Stationen & Stufen verwalten',change:'ÄNDERN',
    goalHint:'Aktiviere alle Stationen/Stufen, auf die du gerade hinarbeitest.',
    totalNeed:'Gesamtbedarf',searchItem:'ITEM SUCHEN',placeholder:'z. B. Kabel, Metall, ARC ...',
    level:'Stufe',noneGoal:'Noch kein Ausbauziel oder aktive Quest mit Itembedarf.',
    total:'Gesamt',owned:'vorhanden',missing:'fehlen',value:'Wert',weight:'Gewicht',stack:'Stapel',
    use:'Beschreibung',recycle:'Recycling',noRecycle:'Keine Recyclingdaten',
    searchPrompt:'Suchbegriff eingeben',records:'Items geladen',matches:'Treffer',
    noHit:'Kein Treffer.',free:'FREI – für deine aktiven Ziele aktuell nicht benötigt',
    fulfilled:'ZIEL ERFÜLLT – du hast genug',keepA:'BEHALTEN – dir fehlen insgesamt noch',
    keepB:'von',loadError:'Vollständiger Katalog nicht erreichbar – lokaler Basisdatensatz aktiv.',
    quests:'QUESTS',questSummary:'Quest-Tracker öffnen',show:'ANZEIGEN',hide:'SCHLIESSEN',
    questPlaceholder:'Quest suchen …',all:'ALLE',open:'OFFEN',active:'AKTIV',done:'ERLEDIGT',
    questLoading:'Quests werden geladen …',questLoadError:'Questdaten konnten nicht geladen werden.',
    questsLoaded:'Quests geladen',shown:'angezeigt',objectives:'Ziele',required:'Benötigte Items',
    rewards:'Belohnungen',granted:'Bereitgestellt',trader:'Auftraggeber',noRequired:'Kein Itembedarf',
    noRewards:'Keine Itembelohnungen',questReason:'Quest',activeCount:'aktiv'
  },
  en:{
    activeGoals:'ACTIVE GOALS',manageGoals:'Manage stations & levels',change:'CHANGE',
    goalHint:'Activate every station/level you are currently working toward.',
    totalNeed:'Total requirements',searchItem:'SEARCH ITEM',placeholder:'e.g. Wires, Metal, ARC ...',
    level:'Level',noneGoal:'No upgrade goal or active quest with item requirements.',
    total:'Total',owned:'owned',missing:'missing',value:'Value',weight:'Weight',stack:'Stack',
    use:'Description',recycle:'Recycling',noRecycle:'No recycling data',
    searchPrompt:'Enter a search term',records:'items loaded',matches:'matches',
    noHit:'No results.',free:'FREE – not currently needed for your active goals',
    fulfilled:'GOAL MET – you have enough',keepA:'KEEP – you still need',
    keepB:'of',loadError:'Full catalog unavailable – local base dataset active.',
    quests:'QUESTS',questSummary:'Open quest tracker',show:'SHOW',hide:'CLOSE',
    questPlaceholder:'Search quests …',all:'ALL',open:'OPEN',active:'ACTIVE',done:'DONE',
    questLoading:'Loading quests …',questLoadError:'Quest data could not be loaded.',
    questsLoaded:'quests loaded',shown:'shown',objectives:'Objectives',required:'Required items',
    rewards:'Rewards',granted:'Granted',trader:'Quest giver',noRequired:'No item requirements',
    noRewards:'No item rewards',questReason:'Quest',activeCount:'active'
  }
};

const rarityDE={Common:'Gewöhnlich',Uncommon:'Ungewöhnlich',Rare:'Selten',Epic:'Episch',Legendary:'Legendär'};
const typeDE={
  'Basic Material':'Grundmaterial','Topside Material':'Topside-Material','Refined Material':'Veredeltes Material',
  'Recyclable':'Recycelbar','Quick Use':'Schnellgegenstand','Modification':'Modifikation','Blueprint':'Bauplan',
  'Assault Rifle':'Sturmgewehr','Battle Rifle':'Kampfgewehr','Hand Cannon':'Handkanone','Pistol':'Pistole',
  'SMG':'Maschinenpistole','Shotgun':'Schrotflinte','LMG':'Leichtes Maschinengewehr','Sniper Rifle':'Scharfschützengewehr',
  'Ammunition':'Munition','Trinket':'Wertgegenstand','Key':'Schlüssel','Augment':'Augmentierung',
  'Shield':'Schild','Nature':'Natur','Misc':'Sonstiges','Miscellaneous':'Sonstiges','Special':'Spezial'
};

function tr(k){return T[lang][k]}
function text(obj){if(typeof obj==='string')return obj;const ui=window.RFTDataLabels?.language()||lang;return obj?.[ui]||obj?.en||obj?.de||''}
let catalogNameSnapshot=null,catalogNameRequest=null,catalogNameAttempt=0;
const normalizedItemIdentity=value=>typeof value==='string'?value.normalize('NFC').trim().replace(/\s+/g,' ').toLowerCase():'';
function snapshotNamesFor(i){
  if(!i?.id||!catalogNameSnapshot||!Object.hasOwn(catalogNameSnapshot,i.id))return null;
  const source=catalogNameSnapshot[i.id],english=normalizedItemIdentity(i.name?.en||i.en);
  return english&&english===normalizedItemIdentity(source.en)?source:null;
}
function exactItemName(i,locale){
  const local=window.RFTWeaponCopy?.item(i?.id,locale);
  return [local,i?.name?.[locale],i?.[locale]].find(hasCatalogText)||'';
}
function localizedItemName(i,locale=catalogLocale()){
  return exactItemName(i,locale)||snapshotNamesFor(i)?.[locale]?.trim()||'';
}
function requestCatalogNameTranslations(){
  if(catalogNameSnapshot||catalogNameRequest||Date.now()-catalogNameAttempt<300000||!window.RFTReadSnapshotItemNames)return;
  const locale=catalogLocale();
  if(locale==='en'||!items.some(item=>!exactItemName(item,locale)&&normalizedItemIdentity(item.name?.en||item.en)))return;
  catalogNameAttempt=Date.now();
  catalogNameRequest=window.RFTReadSnapshotItemNames().then(index=>{
    catalogNameSnapshot=index;
    if(q.value.trim())window.RFTRefreshSearchNames?.();
  }).catch(()=>{}).finally(()=>{catalogNameRequest=null});
}
function itemName(i,locale=catalogLocale()){
  const original=localizedItemName(i,locale)||(i?.name?text(i.name):(i?.en||i?.de))||i?.id||'';
  if(locale==='de'&&/^anvil_(i|ii|iii|iv)$/.test(i?.id||''))return original.replace(/^Amboss\b/i,'Anvil');
  return original;
}
function itemNameNotice(i,locale=catalogLocale()){
  if(locale==='en'||localizedItemName(i,locale))return '';
  return {de:'Originalname · Übersetzung fehlt',fr:'Nom d’origine · traduction manquante',es:'Nombre original · falta traducción',it:'Nome originale · traduzione mancante'}[locale]||'';
}
const catalogTextCopy={
  de:{description:'Beschreibung noch nicht auf Deutsch verfügbar.',recycle:'Recyclinghinweis noch nicht auf Deutsch verfügbar.',noRecycle:'Keine Recyclingdaten',notRecyclable:'Nicht recycelbar'},
  en:{description:'Description not available in English yet.',recycle:'Recycling note not available in English yet.',noRecycle:'No recycling data',notRecyclable:'Not recyclable'},
  fr:{description:'Description pas encore disponible en français.',recycle:'Note de recyclage pas encore disponible en français.',noRecycle:'Aucune donnée de recyclage',notRecyclable:'Non recyclable'},
  es:{description:'Descripción aún no disponible en español.',recycle:'Nota de reciclaje aún no disponible en español.',noRecycle:'No hay datos de reciclaje',notRecyclable:'No reciclable'},
  it:{description:'Descrizione non ancora disponibile in italiano.',recycle:'Nota sul riciclo non ancora disponibile in italiano.',noRecycle:'Nessun dato sul riciclo',notRecyclable:'Non riciclabile'}
};
function catalogLocale(){return window.RFTDataLabels?.language()||lang}
function itemCatalogCopy(locale=catalogLocale()){return catalogTextCopy[locale]||catalogTextCopy.en}
function hasCatalogText(value){return typeof value==='string'&&value.trim()!==''&&value.trim()!=='—'}
function localizedCatalogField(value,locale){
  if(typeof value==='string')return locale==='en'&&hasCatalogText(value)?value:'';
  const exact=value?.[locale];
  return hasCatalogText(exact)?exact:'';
}
function hasAnyCatalogText(value){
  return hasCatalogText(value)||Boolean(value&&typeof value==='object'&&Object.values(value).some(hasCatalogText));
}
function itemDesc(i){
  const locale=catalogLocale();
  const legacy=(locale==='de'?(i?.use||i?.useDe||i?.use_de):locale==='en'?(i?.useEn||i?.use_en):'');
  return localizedCatalogField(i?.description,locale)||localizedCatalogField(i?.rftUse,locale)||
    (hasCatalogText(legacy)?legacy:'')||
    ([i?.description,i?.rftUse,i?.use,i?.useDe,i?.use_de,i?.useEn,i?.use_en].some(hasAnyCatalogText)?itemCatalogCopy(locale).description:'');
}
function itemWeight(i){return i?.weightKg ?? i?.weight ?? null}
function itemStack(i){return i?.stackSize ?? i?.stack ?? null}
let itemIndexSource=null,itemIndexLength=-1,itemIndex=new Map();
function itemById(id){
  if(itemIndexSource!==items||itemIndexLength!==items.length){
    itemIndex=new Map();
    for(const item of items)if(!itemIndex.has(item.id))itemIndex.set(item.id,item);
    itemIndexSource=items;itemIndexLength=items.length;
  }
  return itemIndex.get(id);
}
const missingStationLabel={de:'Stationsname nicht verfügbar',en:'Station name unavailable',fr:'Nom de l’atelier indisponible',es:'Nombre de la estación no disponible',it:'Nome della stazione non disponibile'};
const missingItemLabel={de:'Gegenstandsname fehlt',en:'Item name unavailable',fr:'Nom de l’objet indisponible',es:'Nombre del objeto no disponible',it:'Nome dell’oggetto non disponibile'};
// Keep the ID visible for identification, but do not turn it into an English-looking name.
function referenceItemName(id,names,locale=catalogLocale()){
  const item=itemById(id);
  if(item&&localizedItemName(item,locale))return itemName(item,locale);
  const translated=window.RFTWeaponCopy?.item(id,locale)||names?.[id]?.[locale];
  if(hasCatalogText(translated))return translated;
  if(item){
    const name=itemName(item,locale),notice=itemNameNotice(item,locale);
    return notice?`${name} (${notice})`:name;
  }
  return `${missingItemLabel[locale]||missingItemLabel.en} [${id}]`;
}

function key(goalId,level){return `${goalId}:${level}`}
const QUEST_SOURCE_COPY={
  de:['Originaltitel · Übersetzung fehlt','Originalziel · Übersetzung fehlt','Quest ohne Titel'],
  en:['Original title · translation unavailable','Original objective · translation unavailable','Untitled quest'],
  fr:['Titre original · traduction indisponible','Objectif original · traduction indisponible','Quête sans titre'],
  es:['Título original · traducción no disponible','Objetivo original · traducción no disponible','Misión sin título'],
  it:['Titolo originale · traduzione non disponibile','Obiettivo originale · traduzione non disponibile','Missione senza titolo']
};
function questDisplayText(raw,kind){
  const locale=window.RFTDataLabels?.language()||lang;
  const copy=QUEST_SOURCE_COPY[locale]||QUEST_SOURCE_COPY.en;
  if(typeof raw==='string'&&raw.trim())return locale==='en'?raw:`${raw} (${copy[kind]})`;
  const local=raw?.[locale];
  if(typeof local==='string'&&local.trim())return local;
  for(const source of ['en','de','fr','es','it']){
    const original=raw?.[source];
    if(typeof original==='string'&&original.trim())return `${original} (${copy[kind]})`;
  }
  return '';
}
function questName(x){
  const label=questDisplayText(x?.name,0);
  const locale=window.RFTDataLabels?.language()||lang;
  if(label||!x?.id)return label;
  return `${(QUEST_SOURCE_COPY[locale]||QUEST_SOURCE_COPY.en)[2]} [${x.id}]`;
}
function getQuestState(id){return questStates[id]||'open'}

function goalExtras(level){const copy=level?.otherByLocale?.[catalogLocale()]??level?.other;return Array.isArray(copy)?copy.filter(Boolean):[]}
function goalExtrasLabel(){return {de:'Zusätzliche Anforderungen',en:'Additional requirements',fr:'Conditions supplémentaires',es:'Requisitos adicionales',it:'Requisiti aggiuntivi'}[catalogLocale()]}
function goalName(g){const ui=window.RFTDataLabels?.language()||lang;return g[ui]||g.en||g.de||g.id}
function rarityName(r){return window.RFTDataLabels?.value(r,'rarity')||r}
function typeName(type){return window.RFTDataLabels?.value(type,'type')||type||''}
function formatNum(n){
  if(n===null||n===undefined||n==='') return '—';
  return new Intl.NumberFormat(lang==='de'?'de-DE':'en-US',{maximumFractionDigits:2}).format(n);
}

function requirementMap(){
  if(window.RFTPlanning)return window.RFTPlanning.requirementMap();
  const map={};
  const add=(itemId,quantity,reason)=>{
    if(!itemId||!quantity) return;
    if(!map[itemId]) map[itemId]={total:0,reasons:[]};
    map[itemId].total+=Number(quantity)||0;
    map[itemId].reasons.push(reason);
  };

  goals.forEach(g=>g.levels.forEach(l=>{
    if(!active[key(g.id,l.level)]) return;
    l.requirements.forEach(r=>add(r.itemId,r.quantity,`${goalName(g)} ${tr('level')} ${l.level}: ${r.quantity}`));
  }));

  quests.forEach(x=>{
    if(getQuestState(x.id)!=='active') return;
    (x.requiredItemIds||[]).forEach(r=>add(r.itemId,r.quantity,`${tr('questReason')} – ${questName(x)}: ${r.quantity}`));
  });
  return map;
}

function saveOwned(id,val){
  const amount=Number(val);if(!Number.isSafeInteger(amount)||amount<0)throw new Error('Invalid stock quantity');
  const next={...owned,[id]:amount};
  let completed;
  try{
    assertProgressWritable('arcOwned');
    completed=window.RFTPlanning?window.RFTPlanning.commitStock(next):[];
    if(!window.RFTPlanning){localStorage.setItem('arcOwned',JSON.stringify(next));Object.assign(owned,next)}
  }catch{drawSummary();drawItems();return []}
  window.dispatchEvent(new Event('planning-changed'));
  drawSummary(); drawItems();return completed;
}

function toggleGoal(k,checked){
  const next={...active};
  if(checked) next[k]=true; else delete next[k];
  try{assertProgressWritable('arcActiveGoals');localStorage.setItem('arcActiveGoals',JSON.stringify(next))}
  catch{drawGoals();return}
  if(checked) active[k]=true;else delete active[k];
  drawSummary(); drawItems();
}

// Independent Outpost milestone checklist: never treat active material goals as completed tasks.
const OUTPOST_TASK_KEY='arcOutpostBuildTasksV1';
const OUTPOST_TASKS=[
  ['photo','Farmhaus auf Blue Gate fotografieren','Photograph the farmhouse on Blue Gate'],
  ['materials','Baumaterialien abgegeben','Handed in construction materials'],
  ['flying','800 Schaden an fliegenden ARC verursacht','Dealt 800 damage to flying ARC'],
  ['bully','300 Schaden an einem Bully verursacht','Dealt 300 damage to a Bully']
];
function outpostTasks(){return readProgressRecord(OUTPOST_TASK_KEY)}
function outpostChecklist(){
 const state=outpostTasks(),done=OUTPOST_TASKS.filter(([id])=>state[id]).length;
 return `<fieldset class="outpost-checklist" style="margin-top:12px;border:1px solid var(--ui-line,#666);border-radius:10px;padding:12px"><legend>${lang==='de'?'Baufortschritt':'Construction progress'} · ${done}/4</legend>
 ${OUTPOST_TASKS.map(([id,de,en])=>`<label style="display:flex;gap:10px;align-items:flex-start;margin:8px 0"><input type="checkbox" data-outpost-task="${id}" ${state[id]?'checked':''}><span>${escapeHtml(lang==='de'?de:en)}</span></label>`).join('')}
 <small>${lang==='de'?'Materialbedarf über die bestehende Zielauswahl aktivieren. Häkchen markieren erledigte Aufgaben.':'Activate material requirements in existing goals. Checkboxes mark completed tasks.'}</small></fieldset>`;
}
function drawGoals(){
  goalsEl.innerHTML=goals.map(g=>`
    <div class="goalbox">
      <div class="goalhead">${escapeHtml(goalName(g))}</div>
      ${g.id==='rft_outpost_materials'?outpostChecklist():''}
      <div class="levelrow">
        ${g.levels.map(l=>`
          <label class="levelbtn">
            <input type="checkbox" data-key="${escapeHtml(key(g.id,l.level))}" ${active[key(g.id,l.level)]?'checked':''}>
            ${escapeHtml(tr('level'))} ${escapeHtml(l.level)}
          </label>`).join('')}
      </div>
    </div>`).join('');
  goalsEl.querySelectorAll('[data-outpost-task]').forEach(el=>el.addEventListener('change',()=>{
    const next={...outpostTasks(),[el.dataset.outpostTask]:el.checked};
    try{assertProgressWritable(OUTPOST_TASK_KEY);localStorage.setItem(OUTPOST_TASK_KEY,JSON.stringify(next));drawGoals()}catch{el.checked=!el.checked}
  }));
  goalsEl.querySelectorAll('input[data-key][type=checkbox]').forEach(el=>{
    el.addEventListener('change',e=>toggleGoal(e.target.dataset.key,e.target.checked));
  });
}

function drawSummary(){
  const req=requirementMap();
  const entries=Object.entries(req);
  if(!entries.length){
    summaryEl.innerHTML=`<div class="empty">${tr('noneGoal')}</div>`;
    return;
  }
  summaryEl.innerHTML=entries.map(([id,r])=>{
    const name=referenceItemName(id);
    const have=owned[id]||0;
    const missing=Math.max(0,r.total-have);
    return `<div class="sumrow">
      <div>
        <div class="sumname">${escapeHtml(name)}</div>
        <div class="summeta">${tr('total')} ${r.total} · ${tr('owned')} ${have} · ${tr('missing')} ${missing}</div>
        <div class="summeta">${escapeHtml(r.reasons.join(' · '))}</div>
      </div>
      <input class="qty" type="number" min="0" inputmode="numeric" value="${have}" data-id="${escapeHtml(id)}" aria-label="${escapeHtml(tr('owned')+' '+name)}">
    </div>`;
  }).join('');
  summaryEl.querySelectorAll('.qty').forEach(el=>el.addEventListener('input',e=>saveOwned(e.target.dataset.id,e.target.value)));
}

function goalDecision(i){
  const req=requirementMap()[i.id];
  if(!req) return `<div class="need free">${tr('free')}</div>`;
  const have=owned[i.id]||0;
  const missing=Math.max(0,req.total-have);
  if(missing===0){
    return `<div class="need ok">${tr('fulfilled')}<div class="reasons">${escapeHtml(req.reasons.join(' · '))}</div></div>`;
  }
  return `<div class="need keep">${tr('keepA')} ${missing} ${tr('keepB')} ${req.total}<div class="reasons">${escapeHtml(req.reasons.join(' · '))}</div></div>`;
}

function recyclingText(i){
  const locale=catalogLocale(),copy=itemCatalogCopy(locale);
  if(i.recyclingPending)return itemDesc(i);
  const rec=i.recyclesInto;
  if(i.recyclable===false)return copy.notRecyclable;
  if(rec && typeof rec==='object' && Object.keys(rec).length){
    return Object.entries(rec).map(([id,n])=>{
      return `${n}× ${referenceItemName(id)}`;
    }).join(' · ');
  }
  const legacy=locale==='de'?(i.recycle||i.recycleDe||i.recycle_de):locale==='en'?(i.recycleEn||i.recycle_en):'';
  if(hasCatalogText(legacy))return legacy;
  return [i.recycle,i.recycleDe,i.recycle_de,i.recycleEn,i.recycle_en].some(hasCatalogText)?copy.recycle:copy.noRecycle;
}

// One recipe presentation for every regular item, independent of release date or type.
function itemRecipeHtml(i){
  if(!i.recipe||typeof i.recipe!=='object'||Array.isArray(i.recipe))return '';
  const materials=Object.entries(i.recipe).filter(([id,n])=>typeof id==='string'&&Number.isFinite(n)&&n>0);
  if(!materials.length)return '';
  const locale=window.RFTDataLabels?.language()||lang;
  const labels={de:['Herstellung','Bauplan erforderlich','API-dokumentiert · noch nicht im Spiel bestätigt','Quelle'],en:['Crafting','Blueprint required','API-documented · not yet confirmed in-game','Source'],fr:['Fabrication','Plan requis','Documenté par l’API · non confirmé en jeu','Source'],es:['Fabricación','Plano necesario','Documentado por la API · sin confirmar en el juego','Fuente'],it:['Creazione','Progetto richiesto','Documentato dall’API · non confermato nel gioco','Fonte']}[locale]||['Crafting','Blueprint required','API-documented · not yet confirmed in-game','Source'];
  const materialName=id=>referenceItemName(id,i.rftRecipeMaterialNames,locale);
  const station=goals.find(goal=>goal.id===i.craftBench);
  const bench=i.craftBench?(i.craftBench==='weapon_bench'?window.RFTWeaponCopy.label('Gunsmith',locale):station?.[locale]||`${missingStationLabel[locale]||missingStationLabel.en} [${i.craftBench}]`):'';
  const evidence=i.rftRecipeEvidence;
  const url=evidence?.source&&/^https:\/\//.test(evidence.source)?evidence.source:null;
  return `<details class="item-recipe" data-item-recipe><summary>${escapeHtml(labels[0])}</summary>${bench?`<p>${escapeHtml(bench)}</p>`:''}${i.blueprintLocked===true?`<p>${escapeHtml(labels[1])}</p>`:''}<ul>${materials.map(([id,n])=>`<li>${formatNum(n)}× ${escapeHtml(materialName(id))}</li>`).join('')}</ul>${evidence?`<small>${escapeHtml(labels[2])}</small>`:''}${url?`<p><a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(labels[3])}</a></p>`:''}</details>`;
}

const amplifiedCardCopy={
  de:{legendary:'Legendäre verstärkte Variante',tier:'Verstärkt: 5. Qualitätsstufe',note:'Modulklasse nach Seltenheit; Kosten und Werte noch nicht bestätigt.',options:'Aufwertungsoptionen (Community, unbestätigt)',open:'Waffenplaner öffnen'},
  en:{legendary:'Legendary amplified variant',tier:'Amplified: 5th quality tier',note:'Module class by rarity; costs and stats not yet confirmed.',options:'Upgrade options (community, unverified)',open:'Open weapon planner'},
  fr:{legendary:'Variante amplifiée légendaire',tier:'Amplifiée : 5e niveau de qualité',note:'Classe de module selon la rareté ; coûts et caractéristiques non confirmés.',options:'Options d’amélioration (communauté, non confirmées)',open:'Ouvrir le planificateur d’armes'},
  es:{legendary:'Variante amplificada legendaria',tier:'Amplificada: 5.º nivel de calidad',note:'Clase del módulo según la rareza; costes y estadísticas sin confirmar.',options:'Opciones de mejora (comunidad, sin confirmar)',open:'Abrir el planificador de armas'},
  it:{legendary:'Variante potenziata leggendaria',tier:'Potenziata: 5º grado di qualità',note:'Classe del modulo in base alla rarità; costi e statistiche non ancora confermati.',options:'Opzioni di miglioramento (community, non verificate)',open:'Apri il pianificatore delle armi'}
};

function card(i){
  const amplified=window.RFTAmplified?.byId?.[i.id]||window.RFTAmplified?.data?.families?.find(f=>i.id===f.id+'_amplified');
  const locale=catalogLocale();
  const copy=amplifiedCardCopy[locale]||amplifiedCardCopy.en;
  const amplifiedLabel=['aphelion','equalizer','jupiter'].includes(amplified?.family||amplified?.id)?copy.legendary:copy.tier;
  const amplifiedOptions=amplified?.researchedUpgradeOptions||[];
  const optionHtml=amplifiedOptions.length?`<div class="amplified-search-note"><strong>${escapeHtml(copy.options)}</strong><ul>${amplifiedOptions.map(option=>`<li>${escapeHtml(window.RFTAmplified.optionName(option.name,locale))}</li>`).join('')}</ul></div>`:'';
  const type=typeName(i.type);
  const rarity=rarityName(i.rarity||'');
  const desc=itemDesc(i);
  return `<article class="card" data-item-id="${escapeHtml(i.id)}">
    <div class="card-head">
      <div class="item-identity">
        ${window.RFTItemImages?.thumbnail(i)||''}
        <div class="item-title">
        <h3>${escapeHtml(itemName(i))}</h3>
        ${itemNameNotice(i)?`<small class="item-type">${escapeHtml(itemNameNotice(i))}</small>`:''}
        ${type?`<div class="item-type">${escapeHtml(type)}</div>`:''}
        </div>
      </div>
      ${rarity?`<div class="rarity">${escapeHtml(rarity)}</div>`:''}
    </div>
    <div class="facts">
      <div class="fact"><span>${tr('value')}</span><b>${formatNum(i.value)}</b></div>
      <div class="fact"><span>${tr('weight')}</span><b>${itemWeight(i)==null?'—':formatNum(itemWeight(i))+' kg'}</b></div>
      <div class="fact"><span>${tr('stack')}</span><b>${formatNum(itemStack(i))}</b></div>
    </div>
    ${amplified?`<div class="amplified-search-note"><strong>${escapeHtml(amplifiedLabel)}</strong> · MK ${escapeHtml(amplified.moduleMark)}<small>${escapeHtml(copy.note)}</small></div>`:''}
    ${optionHtml}
    ${amplified?`<button type="button" class="rft-amplified-open" data-amplified-family="${escapeHtml(amplified.family||amplified.id)}">${escapeHtml(copy.open)}</button>`:''}
    ${itemRecipeHtml(i)}
    ${window.RFTAmplified?.materialUseHtml(i.id)||''}
    ${desc?`<div class="desc"><b>${escapeHtml(tr('use'))}:</b> ${escapeHtml(desc)}</div>`:''}
    <div class="recycle"><b>${escapeHtml(tr('recycle'))}:</b> ${recyclingHtml(i)}</div>
    ${goalDecision(i)}
  </article>`;
}

document.addEventListener('click',event=>{const b=event.target.closest('[data-amplified-family]');if(!b)return;const host=document.getElementById('outpostAmplifiedHost');if(host){let parent=host.closest('details');while(parent){parent.open=true;parent=parent.parentElement?.closest('details')}window.RFTAmplifiedPlanner?.open(b.dataset.amplifiedFamily)}});
window.addEventListener('rft-amplified-data-ready',()=>{if(typeof drawItems==='function')drawItems()});
window.addEventListener('arc-language-change',()=>{if(typeof drawItems==='function')drawItems()});

function drawItems(){
  const x=norm(q.value.trim());
  if(!x){
    out.innerHTML='';
    status.textContent=`${items.length} ${tr('records')} · ${tr('searchPrompt')}${usingFallback?' · ⚠':''}`;
    if(usingFallback) status.classList.add('load-error'); else status.classList.remove('load-error');
    return;
  }
  const r=items.filter(i=>
    norm(itemName(i)).includes(x) ||
    norm(i?.name?.de).includes(x) ||
    norm(i?.name?.en).includes(x) ||
    norm(i?.de).includes(x) ||
    norm(i?.en).includes(x)
  );
  status.classList.remove('load-error');
  status.textContent=`${r.length} ${tr('matches')} · ${items.length} ${tr('records')}`;
  out.innerHTML=r.length?r.map(card).join(''):`<div class="empty">${tr('noHit')}</div>`;
}

function questItemsText(arr){
  if(!Array.isArray(arr)||!arr.length) return '';
  return arr.map(r=>{
    return `${r.quantity}× ${referenceItemName(r.itemId)}`;
  }).join(' · ');
}

function questItemsHtml(arr){
  return (Array.isArray(arr)?arr:[]).map(row=>{
    return window.RFTItemImages.label(row.itemId,`${row.quantity}× ${referenceItemName(row.itemId)}`);
  }).join(' · ');
}
function recyclingHtml(item){
  if(!item.recyclingPending&&item.recyclable!==false&&item.recyclesInto&&typeof item.recyclesInto==='object'&&Object.keys(item.recyclesInto).length){
    return Object.entries(item.recyclesInto).map(([id,quantity])=>window.RFTItemImages.label(id,`${quantity}× ${referenceItemName(id)}`)).join(' · ');
  }
  return escapeHtml(recyclingText(item));
}

function setQuestState(id,state){
  if(state==='done'&&window.RFTCompletion){window.RFTCompletion.finish('quest',id,{allowIncomplete:true});return}
  const next={...questStates,[id]:state};
  try{assertProgressWritable('arcQuestStatus');localStorage.setItem('arcQuestStatus',JSON.stringify(next))}catch{return}
  Object.assign(questStates,next);
  window.dispatchEvent(new Event('planning-changed'));
  drawQuestHeader();
  drawQuests();
  drawSummary();
  drawItems();
}

function drawQuestHeader(){
  if(!questSummary) return;
  const n=quests.filter(x=>getQuestState(x.id)==='active').length;
  const done=quests.filter(x=>getQuestState(x.id)==='done').length;
  questSummary.textContent=quests.length
    ? `${quests.length} ${tr('questsLoaded')} · ${n} ${tr('activeCount')} · ${done} ${tr('done').toLowerCase()}`
    : (questLoadError?tr('questLoadError'):tr('questSummary'));
  questToggleLabel.textContent=questDrawer.open?tr('hide'):tr('show');
}

function questCard(x){
  const st=getQuestState(x.id);
  const objectives=(x.objectives||[]).map(o=>questDisplayText(o,1)).filter(Boolean);
  const required=questItemsText(x.requiredItemIds);
  const rewards=questItemsText(x.rewardItemIds);
  const granted=questItemsText(x.grantedItemIds);
  return `<article class="quest-card quest-${st}">
    <div class="quest-card-head">
      <div>
        <h3>${escapeHtml(questName(x))}</h3>
        ${x.trader?`<div class="quest-trader">${escapeHtml(tr('trader'))}: ${escapeHtml(x.trader)}</div>`:''}
      </div>
      <div class="quest-state">
        <button type="button" data-qid="${escapeHtml(x.id)}" data-state="open" class="${st==='open'?'selected':''}">${tr('open')}</button>
        <button type="button" data-qid="${escapeHtml(x.id)}" data-state="active" class="${st==='active'?'selected':''}">${tr('active')}</button>
        <button type="button" data-qid="${escapeHtml(x.id)}" data-state="done" class="${st==='done'?'selected':''}">${tr('done')}</button>
      </div>
    </div>
    ${objectives.length?`<div class="quest-section"><b>${tr('objectives')}</b><ul>${objectives.map(o=>`<li>${escapeHtml(o)}</li>`).join('')}</ul></div>`:''}
    <div class="quest-grid">
      <div class="quest-mini ${required?'has-required':''}"><b>${tr('required')}</b><span>${required?questItemsHtml(x.requiredItemIds):escapeHtml(tr('noRequired'))}</span></div>
      ${granted?`<div class="quest-mini"><b>${tr('granted')}</b><span>${questItemsHtml(x.grantedItemIds)}</span></div>`:''}
      <div class="quest-mini"><b>${tr('rewards')}</b><span>${rewards?questItemsHtml(x.rewardItemIds):escapeHtml(tr('noRewards'))}</span></div>
    </div>
  </article>`;
}

function drawQuests(){
  const counts={
    all:quests.length,
    open:quests.filter(x=>getQuestState(x.id)==='open').length,
    active:quests.filter(x=>getQuestState(x.id)==='active').length,
    done:quests.filter(x=>getQuestState(x.id)==='done').length
  };
  document.querySelectorAll('.quest-filter').forEach(btn=>{
    const key=btn.dataset.filter;
    const labels=lang==='de'
      ? {all:'ALLE',open:'OFFEN',active:'AKTIV',done:'ERLEDIGT'}
      : {all:'ALL',open:'OPEN',active:'ACTIVE',done:'DONE'};
    if(labels[key]) btn.textContent=`${labels[key]} (${counts[key]})`;
  });
  if(!questDrawer.open) return;
  if(questLoadError){
    questStatus.classList.add('load-error');
    questsList.innerHTML='';
    return;
  }
  const needle=norm(questQ.value.trim());
  const filtered=quests.filter(x=>{
    const st=getQuestState(x.id);
    if(questFilter!=='all'&&st!==questFilter) return false;
    if(!needle) return true;
    const hay=[
      questName(x),x?.name?.de,x?.name?.en,x.trader,
      ...(x.objectives||[]).flatMap(o=>[o?.de,o?.en])
    ].map(norm).join(' ');
    return hay.includes(needle);
  });
  if(questResultCount){
    const locale=window.RFTDataLabels?.language()||localStorage.getItem('arcUiLanguage')||lang;
    const labels={
      de:(shown,total)=>`${shown} angezeigt · ${total} Quests geladen`,
      en:(shown,total)=>`${shown} shown · ${total} quests loaded`,
      fr:(shown,total)=>`${shown} affichées · ${total} quêtes chargées`,
      es:(shown,total)=>`${shown} mostradas · ${total} misiones cargadas`,
      it:(shown,total)=>`${shown} mostrate · ${total} missioni caricate`
    };
    questResultCount.textContent=(labels[locale]||labels.en)(filtered.length,quests.length);
  }
  questsList.innerHTML=filtered.length?filtered.map(questCard).join(''):`<div class="empty">${tr('noHit')}</div>`;
  questsList.querySelectorAll('.quest-state button').forEach(btn=>{
    btn.addEventListener('click',()=>setQuestState(btn.dataset.qid,btn.dataset.state));
  });
}

const QUEST_STATUS_COPY={
  de:{loading:'Questdaten werden geladen …',live:'Questdaten vollständig aus der Live-Quelle geladen.',snapshot:'Lokaler Quest-Snapshot aktiv: 100 Quests aus RaidTheory, Stand des Quest-Verzeichnisses 29.05.2026. Vollständig gegenüber der öffentlichen Quelle, aber nicht im Spiel bestätigt und möglicherweise veraltet.',partial:'Questdaten nur teilweise verfügbar: {loaded} von {total} Live-Dateien geladen. Der vollständige lokale Snapshot ist nicht verfügbar.',error:'Questdaten konnten nicht geladen werden. Deine gespeicherten Questzustände bleiben erhalten.',retry:'Erneut versuchen'},
  en:{loading:'Loading quest data …',live:'Quest data loaded from the live source.',snapshot:'Local quest snapshot active: 100 quests from RaidTheory; quest directory last changed 29 May 2026. Complete against the public source, but not confirmed in-game and may be outdated.',partial:'Quest data is only partially available: {loaded} of {total} live files loaded. The complete local snapshot is unavailable.',error:'Quest data could not be loaded. Your saved quest states are preserved.',retry:'Try again'},
  fr:{loading:'Chargement des données de quêtes …',live:'Données des quêtes chargées depuis la source en direct.',snapshot:'Snapshot local actif : 100 quêtes de RaidTheory ; le dossier des quêtes a été modifié le 29 mai 2026. Complet par rapport à la source publique, non confirmé en jeu et potentiellement obsolète.',partial:'Données de quêtes partielles : {loaded} fichiers sur {total} chargés. Le snapshot local complet est indisponible.',error:'Impossible de charger les quêtes. Votre progression enregistrée est conservée.',retry:'Réessayer'},
  es:{loading:'Cargando datos de misiones …',live:'Datos de misiones cargados desde la fuente en directo.',snapshot:'Snapshot local activo: 100 misiones de RaidTheory; la carpeta de misiones se modificó por última vez el 29 de mayo de 2026. Completo según la fuente pública, no confirmado en el juego y posiblemente desactualizado.',partial:'Datos de misiones parciales: se cargaron {loaded} de {total} archivos en directo. El snapshot local completo no está disponible.',error:'No se pudieron cargar las misiones. Se conserva tu progreso guardado.',retry:'Reintentar'},
  it:{loading:'Caricamento dati missioni …',live:'Dati missioni caricati dalla fonte online.',snapshot:'Snapshot locale attivo: 100 missioni di RaidTheory; la cartella delle missioni è stata aggiornata il 29 maggio 2026. Completo rispetto alla fonte pubblica, non confermato nel gioco e potenzialmente obsoleto.',partial:'Dati missioni parziali: caricati {loaded} file su {total}. Lo snapshot locale completo non è disponibile.',error:'Impossibile caricare le missioni. I progressi salvati vengono conservati.',retry:'Riprova'}
};
function questStatusText(){
  const locale=window.RFTDataLabels?.language()||localStorage.getItem('arcUiLanguage')||lang;
  const copy=QUEST_STATUS_COPY[locale]||QUEST_STATUS_COPY.en;
  if(questLoadState==='partial')return copy.partial.replace('{loaded}',questLoadCounts.loaded).replace('{total}',questLoadCounts.total);
  return copy[questLoadState]||copy.loading;
}
function renderQuestSourceStatus(){
  if(!questStatus)return;
  const locale=window.RFTDataLabels?.language()||localStorage.getItem('arcUiLanguage')||lang;
  const added=questLoadState==='loading'?0:quests.filter(q=>q.rftSupplement===true).length;
  const supplementLabels={
    de:'Community-Quests ergänzt (ARC Tracker, Stand 20.11.2026).',
    en:'community quests added (ARC Tracker, data updated 20 Nov 2026).',
    fr:'quêtes communautaires ajoutées (ARC Tracker, données du 20 nov. 2026).',
    es:'misiones de la comunidad añadidas (ARC Tracker, datos del 20 nov. 2026).',
    it:'missioni della community aggiunte (ARC Tracker, dati del 20 nov. 2026).'
  };
  questStatus.textContent=questStatusText()+(added?` ${added} ${supplementLabels[locale]||supplementLabels.en}`:'');
  questStatus.dataset.state=questLoadState;
  questStatus.classList.toggle('load-error',questLoadState==='error');
  questStatus.classList.toggle('load-partial',questLoadState==='partial'||questLoadState==='snapshot');
  const retry=document.getElementById('questRetry');
  if(retry){
    const locale=window.RFTDataLabels?.language()||localStorage.getItem('arcUiLanguage')||lang;
    retry.textContent=(QUEST_STATUS_COPY[locale]||QUEST_STATUS_COPY.en).retry;
    retry.hidden=!['snapshot','partial','error'].includes(questLoadState);
  }
}

async function loadQuestSnapshot(){
  const response=await fetch('catalog-data/quests-full-snapshot.json?v=quest-snapshot-20261018',{cache:'no-store'});
  if(!response.ok)throw new Error(`Local quest snapshot ${response.status}`);
  const snapshot=await response.json();
  if(snapshot?.schema!=='ramas-field-tool-quest-snapshot'||snapshot?.formatVersion!==1||snapshot?.completeAtCapture!==true||!Array.isArray(snapshot.quests)||snapshot.count!==snapshot.quests.length)throw new Error('Invalid local quest snapshot metadata');
  const ids=snapshot.quests.map(quest=>quest?.id);
  if(ids.some(id=>typeof id!=='string'||!id)||new Set(ids).size!==ids.length)throw new Error('Invalid or duplicate IDs in local quest snapshot');
  if(!window.crypto?.subtle)throw new Error('Quest snapshot integrity check is unavailable');
  const bytes=new TextEncoder().encode(JSON.stringify(snapshot.quests));
  const digest=await window.crypto.subtle.digest('SHA-256',bytes);
  const actual=[...new Uint8Array(digest)].map(value=>value.toString(16).padStart(2,'0')).join('');
  if(actual!==snapshot.contentSha256)throw new Error('Local quest snapshot checksum mismatch');
  return snapshot.quests;
}

async function loadQuests(){
  // Primary source: RaidTheory directly on GitHub. This avoids the Mahcks
  // pagination failure that prevented the quest tracker from starting.
  const dirUrl='https://api.github.com/repos/RaidTheory/arcraiders-data/contents/quests?ref=main';
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),20000);
  let dirResponse;
  try{dirResponse=await fetch(dirUrl,{cache:'no-store',signal:controller.signal})}
  catch(error){clearTimeout(timeout);throw error}
  if(!dirResponse.ok){clearTimeout(timeout);throw new Error(`RaidTheory quest index ${dirResponse.status}`)}
  let files;
  try{files=await dirResponse.json()}catch(error){clearTimeout(timeout);throw error}
  if(!Array.isArray(files)||!files.length){clearTimeout(timeout);throw new Error('Invalid RaidTheory quest index')}

  const questFiles=files.filter(f=>f?.type==='file'&&f?.name?.endsWith('.json')&&f?.download_url);
  if(!questFiles.length){clearTimeout(timeout);throw new Error('No quest files found')}

  // Fetch in small batches. Individual file failures are isolated so one
  // transient GitHub/raw-file error cannot wipe the complete quest tracker.
  const loaded=[];
  const failed=[];
  const batchSize=10;
  for(let i=0;i<questFiles.length;i+=batchSize){
    const batch=questFiles.slice(i,i+batchSize);
    const results=await Promise.allSettled(batch.map(async f=>{
      const r=await fetch(f.download_url,{cache:'no-store',signal:controller.signal});
      if(!r.ok) throw new Error(`Quest file ${f.name}: ${r.status}`);
      const data=await r.json();
      if(!data?.id) throw new Error(`Quest file ${f.name}: missing id`);
      return data;
    }));

    results.forEach((result,index)=>{
      if(result.status==='fulfilled') loaded.push(result.value);
      else failed.push({file:batch[index]?.name||'unknown',reason:result.reason});
    });
  }

  const unique=[...new Map(loaded.map(x=>[x.id,x])).values()];
  clearTimeout(timeout);
  if(!unique.length) throw new Error('No quest files could be loaded');
  if(failed.length || unique.length!==questFiles.length){
    console.warn(`Quest source partial: ${unique.length}/${questFiles.length} loaded`,failed);
    try{return {quests:await loadQuestSnapshot(),state:'snapshot',loaded:unique.length,total:questFiles.length}}
    catch(snapshotError){console.warn('Complete quest snapshot unavailable',snapshotError);return {quests:unique,state:'partial',loaded:unique.length,total:questFiles.length}}
  }
  return {quests:unique,state:'live',loaded:unique.length,total:questFiles.length};
}

async function refreshQuests(){
  const generation=++questLoadGeneration;
  questLoadState='loading';questLoadCounts={loaded:0,total:0};renderQuestSourceStatus();drawQuestHeader();
  try{
    let result;
    try{result=await loadQuests()}
    catch(remoteError){
      console.warn(remoteError);
      result={quests:await loadQuestSnapshot(),state:'snapshot',loaded:0,total:0};
    }
    if(generation!==questLoadGeneration)return;
    quests=window.RFTQuestSupplement?.merge(result.quests)||result.quests;
    questLoadError=false;
    questLoadState=result.state;
    questLoadCounts={loaded:result.loaded,total:result.total};
  }catch(error){
    if(generation!==questLoadGeneration)return;
    console.error(error);
    quests=[];questLoadError=true;questLoadState='error';questLoadCounts={loaded:0,total:0};
  }
  quests=window.RFTFrozenTrailData.references(quests);
  renderQuestSourceStatus();drawQuestHeader();drawQuests();drawSummary();drawItems();
}

function applyLanguage(){
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-t]').forEach(el=>el.textContent=tr(el.dataset.t));
  q.placeholder=tr('placeholder');
  questQ.placeholder=tr('questPlaceholder');
  document.querySelectorAll('.quest-filter').forEach(btn=>btn.textContent=tr(btn.dataset.filter));
  deBtn.classList.toggle('active',lang==='de');
  enBtn.classList.toggle('active',lang==='en');
  localStorage.setItem('arcLang',lang);
  drawGoals();drawQuestHeader();renderQuestSourceStatus();drawQuests();drawSummary();drawItems();
}

deBtn.addEventListener('click',()=>{lang='de';applyLanguage()});
enBtn.addEventListener('click',()=>{lang='en';applyLanguage()});
q.addEventListener('input',drawItems);
questQ.addEventListener('input',drawQuests);
questDrawer.addEventListener('toggle',()=>{drawQuestHeader();drawQuests()});
document.querySelectorAll('.quest-filter').forEach(btn=>{
  btn.addEventListener('click',()=>{
    questFilter=btn.dataset.filter;
    document.querySelectorAll('.quest-filter').forEach(x=>x.classList.toggle('active',x===btn));
    drawQuests();
  });
});

async function loadFullCatalog(){
  const limit=45;
  for(let pass=0;pass<2;pass++){
    let all=[],offset=0,total=null,selectedSource=null;
    try{
      while(true){
        const url=`https://arcdata.mahcks.com/v1/items?full=true&offset=${offset}&limit=${limit}`;
        const r=await (globalThis.window?.RFTCatalogFetch||fetch)(url,{cache:'no-store'});
        if(!r.ok) throw new Error(`API ${r.status}`);
        // The resilience layer marks its synthetic backup responses. If a backup is
        // selected mid-pagination, discard the mixed pages and restart at offset 0.
        const pageSource=r.headers?.get('X-ARC-Catalog-Source')||'mahcks';
        if(selectedSource===null)selectedSource=pageSource;
        else if(pageSource!==selectedSource){
          const error=new Error(`Catalog source changed during pagination (${selectedSource} -> ${pageSource})`);
          error.catalogSourceChanged=true;
          throw error;
        }
        const data=await r.json();
        const pageTotal=Number(data.total ?? data.count ?? 0) || null;
        if(total===null) total=pageTotal;
        else if(total!==pageTotal){
          const error=new Error('Catalog total changed during pagination');
          error.catalogIncomplete=true;
          throw error;
        }
        if(!Array.isArray(data.items)) throw new Error('Invalid item response');
        all.push(...data.items);
        if(!data.next) break;
        offset+=limit;
        if(offset>2000) throw new Error('Pagination guard');
      }
      const unique=[...new Map(all.map(i=>[i.id,i])).values()];
      if(total && unique.length!==total){
        const error=new Error(`Catalog incomplete ${unique.length}/${total}`);
        error.catalogIncomplete=true;
        throw error;
      }
      return mergeManualCatalogItems(unique);
    }catch(error){
      if(error?.catalogSourceChanged&&pass===0){
        console.warn('Catalog source changed during pagination; restarting from the selected backup.',error);
        continue;
      }
      if(pass===0&&selectedSource==='mahcks'&&error.catalogIncomplete&&await window.RFTCatalogSelectBackup?.(error))continue;
      throw error;
    }
  }
  throw new Error('Catalog source changed repeatedly during pagination');
}

const MANUAL_CATALOG_SUPPLEMENT_URL='catalog-data/souls-offering-items-2-3-0.json?v=locales-2';
let manualCatalogSupplementPromise=null;
async function loadManualCatalogSupplement(){
  if(!manualCatalogSupplementPromise){
    manualCatalogSupplementPromise=(async()=>{
      const response=await fetch(MANUAL_CATALOG_SUPPLEMENT_URL,{cache:'no-store'});
      if(!response.ok)throw new Error(`Manual item supplement ${response.status}`);
      const data=await response.json();
      if(data?.schema!=='rft-manual-item-supplement'||data?.formatVersion!==1||!Array.isArray(data.items))throw new Error('Invalid manual item supplement');
      const ids=new Set();
      for(const item of data.items){
        if(!item?.id||typeof item.id!=='string'||ids.has(item.id))throw new Error('Manual item supplement has an invalid or duplicate id');
        ids.add(item.id);
      }
      return data.items;
    })().catch(error=>{
      manualCatalogSupplementPromise=null;
      console.warn('Manual item supplement unavailable; continuing with the selected catalog.',error);
      return [];
    });
  }
  return manualCatalogSupplementPromise;
}
const COVERAGE_CATALOG_SUPPLEMENT_URL='catalog-data/catalog-coverage-2-9-0.json?v=1';
let coverageCatalogSupplementPromise=null;
function loadCoverageCatalogSupplement(){
  if(!coverageCatalogSupplementPromise){
    coverageCatalogSupplementPromise=(async()=>{
      const response=await fetch(COVERAGE_CATALOG_SUPPLEMENT_URL,{cache:'no-store'});
      if(!response.ok)throw new Error(`Catalog coverage supplement ${response.status}`);
      const data=await response.json();
      if(data?.schema!=='rft-manual-item-supplement'||data.formatVersion!==1||!Array.isArray(data.items))throw new Error('Invalid coverage supplement');
      const ids=new Set();
      for(const item of data.items){
        if(!/^[a-z0-9_]+$/.test(item?.id||'')||ids.has(item.id)||!item.name?.en||!['Key','Trinket'].includes(item.type))throw new Error('Invalid coverage item');
        ids.add(item.id);
      }
      return data.items;
    })().catch(error=>{
      coverageCatalogSupplementPromise=null;
      console.warn('Catalog coverage supplement unavailable; continuing with selected catalog.',error);
      return [];
    });
  }
  return coverageCatalogSupplementPromise;
}
async function mergeManualCatalogItems(catalog){
  const [additions,coverage]=await Promise.all([loadManualCatalogSupplement(),loadCoverageCatalogSupplement()]);
  if(!additions.length&&!coverage.length)return catalog;
  const merged=new Map(catalog.map(item=>[item.id,item]));
  let changed=0;
  for(const addition of additions){
    const current=merged.get(addition.id);
    if(!current){merged.set(addition.id,structuredClone(addition));changed++;continue}
    const item={...addition,...current};
    for(const key of ['name','description']){
      if(addition[key]&&typeof addition[key]==='object'&&current[key]&&typeof current[key]==='object'&&!Array.isArray(current[key])){
        item[key]={...addition[key],...current[key]};
      }
    }
    // Explicit empty/null fields belong to the selected source. Do not revive stale media or claim verified current values.
    if(Object.hasOwn(current,'imageFilename')&&!Object.hasOwn(current,'rftImageEvidence'))delete item.rftImageEvidence;
    merged.set(addition.id,item);
  }
  // Coverage records are only fallbacks. Never replace a provider item or change a saved ID.
  const nameKey=item=>`${item.type||''}:${String(item.name?.en||item.en||'').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g,'')}`;
  const names=new Set([...merged.values()].map(nameKey));
  let coverageAdded=0;
  for(const item of coverage){
    const key=nameKey(item);
    if(merged.has(item.id)||names.has(key))continue;
    merged.set(item.id,structuredClone(item));names.add(key);coverageAdded++;
  }
  if(window.__arcCatalogMeta){
    window.__arcCatalogMeta.total=merged.size;
    window.__arcCatalogMeta.manualSupplemental=changed;
    window.__arcCatalogMeta.coverageSupplemental=coverageAdded;
  }
  if(changed)console.info(`Added ${changed} pinned manual item records to the selected catalog.`);
  return [...merged.values()];
}

const CATALOG_CACHE_KEY='rftItemCatalogCacheV1';
const CATALOG_CHECK_KEY='rftItemCatalogLastCheckV1';
const CATALOG_REFRESH_INTERVAL=6*60*60*1000;
const CATALOG_RECOVERY_CHECK_KEY='rftItemCatalogRecoveryCheckV1';
const CATALOG_RECOVERY_INTERVAL=15*60*1000;
const CATALOG_BACKUP_INTERVAL=6*60*60*1000;
function catalogIsDegraded(source){return source==='local-fallback'||source==='github-partial'}

function readCatalogCache(){
  try{
    const saved=JSON.parse(localStorage.getItem(CATALOG_CACHE_KEY)||'null');
    const minimumCount=['local-fallback','github-partial'].includes(saved?.source)?1:500;
    if(saved?.version!==1||!Array.isArray(saved.items)||saved.items.length<minimumCount||!['mahcks','snapshot','github','github-partial','local-fallback'].includes(saved.source)||(!Number.isFinite(Date.parse(saved.checkedAt))||Date.parse(saved.checkedAt)>Date.now()+5*60*1000))return null;
    const ids=new Set();
    for(const item of saved.items){if(!item?.id||typeof item.id!=='string'||ids.has(item.id))return null;ids.add(item.id)}
    return saved;
  }catch{return null}
}
function saveCatalogCache(catalog,source,checkedAt=new Date().toISOString(),generatedAt=globalThis.window?.__arcCatalogMeta?.generatedAt){
  try{
    localStorage.setItem(CATALOG_CACHE_KEY,JSON.stringify({version:1,source,checkedAt,generatedAt,items:catalog}));
    return true;
  }catch(error){console.warn('Catalog cache could not be saved.',error);return false}
}
function catalogCheckIsDue(cache){
  try{
    const degraded=catalogIsDegraded(cache?.source);
    const interval=degraded?CATALOG_RECOVERY_INTERVAL:cache?.source==='snapshot'||cache?.source==='github'?CATALOG_BACKUP_INTERVAL:CATALOG_REFRESH_INTERVAL;
    const checked=Date.parse(degraded?localStorage.getItem(CATALOG_RECOVERY_CHECK_KEY)||'':localStorage.getItem(CATALOG_CHECK_KEY)||cache?.checkedAt||'');
    return !Number.isFinite(checked)||Date.now()-checked>=interval;

  }catch{return true}
}

function restoreCatalogMetadata(cache){
  window.RFTCatalogUseCachedMeta?.(cache.source,cache.checkedAt,{partial:cache.source==='github-partial',generatedAt:cache.generatedAt});
}
function markCatalogCheck(checkedAt){
  try{
    localStorage.setItem(CATALOG_CHECK_KEY,checkedAt);
    localStorage.setItem(CATALOG_RECOVERY_CHECK_KEY,checkedAt);
  }catch{}
}
let catalogRequest=null;
function runCatalogRequest(work){
  if(catalogRequest)return catalogRequest;
  window.RFTCatalogUpdating=true;
  window.RFTCatalogRefreshFailed=false;
  catalogRequest=Promise.resolve().then(work).finally(()=>{
    catalogRequest=null;
    window.RFTCatalogUpdating=false;
    window.renderDataStatus?.();
  });
  window.renderDataStatus?.();
  return catalogRequest;
}

async function boot(){
  // Quest retrieval must never gate the search catalog or existing planning UI.
  void refreshQuests();
  const cached=readCatalogCache();
  if(cached){
    items=cached.items;
    usingFallback=cached.source==='local-fallback';
    restoreCatalogMetadata(cached);
  }
  try{
    goals=await fetch('goals.json?v=weapon-locales-1',{cache:'no-store'}).then(r=>r.json());
    if(cached){
      items=items.map(window.RFTCatalogUpdate.correct);
      items=await mergeManualCatalogItems(items);
      if(items.length!==cached.items.length)saveCatalogCache(items,cached.source,cached.checkedAt);
      ({items,goals}=window.RFTFrozenTrailData.extend(items,goals));
      applyLanguage();
      if(catalogCheckIsDue(cached))void window.RFTCatalogRefresh();
      return;
    }
  }catch(err){
    console.error(err);
    if(cached){
      items=items.map(window.RFTCatalogUpdate.correct);
      items=await mergeManualCatalogItems(items);
      if(items.length!==cached.items.length)saveCatalogCache(items,cached.source,cached.checkedAt);
      ({items,goals}=window.RFTFrozenTrailData.extend(items,goals));
      applyLanguage();
      return;
    }
    status.textContent=tr('loadError');status.classList.add('load-error');return;
  }

  const checkedAt=new Date().toISOString();
  markCatalogCheck(checkedAt);
  try{
    items=await loadFullCatalog();
    const source=window.__arcCatalogMeta?.source||'mahcks';
    usingFallback=source==='local-fallback';
    saveCatalogCache(items,source,checkedAt);
    if(source!=='mahcks')window.RFTCatalogUseCachedMeta?.(source,checkedAt,{partial:window.__arcCatalogMeta?.partial===true,generatedAt:window.__arcCatalogMeta?.generatedAt});
    else if(window.__arcCatalogMeta)window.__arcCatalogMeta.checkedAt=checkedAt;
  }catch(err){
    console.error(err);
    try{
      window.RFTCatalogUseCachedMeta?.('local-fallback',checkedAt);
      items=await fetch('items.json?v=offline-item-locales-2',{cache:'no-store'}).then(r=>r.json());
      items=await mergeManualCatalogItems(items);
      if(!goals.length)goals=await fetch('goals.json?v=weapon-locales-1',{cache:'no-store'}).then(r=>r.json());
      usingFallback=true;
      window.RFTCatalogUseCachedMeta?.('local-fallback',checkedAt);
      saveCatalogCache(items,'local-fallback',checkedAt);
    }catch{
      status.textContent=tr('loadError');
      status.classList.add('load-error');
      return;
    }
  }
  items=items.map(window.RFTCatalogUpdate.correct);
  ({items,goals}=window.RFTFrozenTrailData.extend(items,goals));

  applyLanguage();
  if(usingFallback){
    status.textContent=tr('loadError');
    status.classList.add('load-error');
  }
}

async function refreshCatalogFromNetwork(cached){
  const priorMeta=window.__arcCatalogMeta;
  const checkedAt=new Date().toISOString();
  markCatalogCheck(checkedAt);
  window.RFTCatalogRetryLive?.();
  try{
    const fresh=await loadFullCatalog();
    const source=window.__arcCatalogMeta?.source||'mahcks';
    // Don't replace a known complete on-device catalog with a partial remote result.
    if(cached&&!catalogIsDegraded(cached.source)&&catalogIsDegraded(source))throw new Error('New catalog is partial');
    const corrected=fresh.map(window.RFTCatalogUpdate.correct);
    const expanded=window.RFTFrozenTrailData.extend(corrected,goals);
    items=expanded.items;
    usingFallback=source==='local-fallback';
    saveCatalogCache(fresh,source,checkedAt);
    if(source!=='mahcks')window.RFTCatalogUseCachedMeta?.(source,checkedAt,{partial:window.__arcCatalogMeta?.partial===true,generatedAt:window.__arcCatalogMeta?.generatedAt});
    else if(window.__arcCatalogMeta)window.__arcCatalogMeta.checkedAt=checkedAt;
    status.classList.remove('load-error');
    applyLanguage();
    window.renderDataStatus?.();
  }catch(error){
    console.warn('Catalog refresh failed; retaining available items.',error);
    window.RFTCatalogRefreshFailed=true;
    if(cached){
      usingFallback=cached.source==='local-fallback';
      restoreCatalogMetadata(cached);
    }else if(priorMeta){
      window.__arcCatalogMeta=priorMeta;
    }
    window.renderDataStatus?.();
  }
}
window.RFTCatalogRefresh=()=>runCatalogRequest(()=>refreshCatalogFromNetwork(readCatalogCache()));
window.RFTCatalogBooting=true;
void boot().finally(()=>{window.RFTCatalogBooting=false;window.renderDataStatus?.()});

document.getElementById('questRetry')?.addEventListener('click',()=>void refreshQuests());

window.addEventListener('arc-language-change',()=>{drawGoals();drawQuestHeader();renderQuestSourceStatus();drawQuests();drawSummary();drawItems()});
