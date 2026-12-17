// V13.0.7 test — opt-in Weapon Case overlays for every tactical map.
let weaponCaseData=null;
let weaponCaseMap=null;

const WC_FILES={
  'spaceport':'spaceport-weapon-cases.json',
  'buried-city':'buried-city-weapon-cases.json',
  'dam-battlegrounds':'dam-battlegrounds-weapon-cases.json',
  'the-blue-gate':'the-blue-gate-weapon-cases.json',
  'stella-montis-upper':'stella-montis-upper-weapon-cases.json',
  'stella-montis-lower':'stella-montis-lower-weapon-cases.json',
  'riven-tides':'riven-tides-weapon-cases.json'
};

const WC_COPY={
  de:['Waffenkisten','Mögliche Waffenkiste','Möglicher Fundort · nicht in jedem Raid garantiert.','Zugang','Status','Quelle für Waffenkisten','Community-Daten','Quellenübergreifend bestätigt','Gut durch Community-Quellen belegt','Position ungefähr','Kandidat · noch in Prüfung','Originaltext · Übersetzung fehlt','Kartierte mögliche Positionen','Gemeldete Kandidaten','Fundorte nicht garantiert','Raider-Startpunkte'],
  en:['Weapon Cases','Possible Weapon Case','Possible location · not guaranteed in every raid.','Access','Status','Weapon Case source','Community data','Cross-source verified','Strong community evidence','Approximate position','Candidate · under review','Original text · translation unavailable','Mapped possible locations','Reported candidates','Locations not guaranteed','Raider starting points'],
  fr:['Caisses d’armes','Caisse d’armes possible','Emplacement possible · non garanti à chaque raid.','Accès','Statut','Source sur les caisses d’armes','Données de la communauté','Confirmé par plusieurs sources','Bien étayé par la communauté','Position approximative','Emplacement à vérifier','Texte original · traduction indisponible','Emplacements possibles cartographiés','Emplacements signalés','Emplacements non garantis','Points de départ des Raiders'],
  es:['Cajas de armas','Posible caja de armas','Ubicación posible · no garantizada en cada incursión.','Acceso','Estado','Fuente sobre cajas de armas','Datos de la comunidad','Confirmado por varias fuentes','Bien respaldado por la comunidad','Posición aproximada','Ubicación pendiente de revisión','Texto original · traducción no disponible','Ubicaciones posibles cartografiadas','Ubicaciones notificadas','Ubicaciones no garantizadas','Puntos de inicio de los Raiders'],
  it:['Casse di armi','Possibile cassa di armi','Posizione possibile · non garantita in ogni incursione.','Accesso','Stato','Fonte sulle casse di armi','Dati della comunità','Confermato da più fonti','Ben documentato dalla comunità','Posizione approssimativa','Posizione da verificare','Testo originale · traduzione non disponibile','Posizioni possibili mappate','Posizioni segnalate','Posizioni non garantite','Punti di partenza dei Raider']
};

function wcCopy(){return WC_COPY[spawnLang()]||WC_COPY.en}

function wcText(value){
  if(!value)return'';
  const language=spawnLang();
  const translated=typeof value==='string'?(language==='en'?value:''):value[language];
  if(translated)return translated;
  const original=typeof value==='string'?value:value.en||value.de||value.fr||value.es||value.it;
  return original?`${original} (${wcCopy()[11]})`:'';
}

function wcConfidence(value){
  const labels=new Map([['verified-cross-source',7],['community-strong',8],['approx',9],['candidate',10]]);
  return wcCopy()[labels.get(value)??6];
}

async function loadWeaponCases(map){
  const file=WC_FILES[map];
  weaponCaseData=null;
  weaponCaseMap=map;
  if(!file)return null;
  try{
    const response=await fetch(`${file}?v=1307`,{cache:'no-store'});
    if(!response.ok)throw new Error(`weapon cases ${response.status}`);
    weaponCaseData=await response.json();
  }catch(error){
    console.warn('Weapon Case data unavailable',error);
    weaponCaseData=null;
  }
  return weaponCaseData;
}

function wcCard(point){
  const [title,,possible,accessLabel,status]=wcCopy();
  const poi=wcText(point.poi);
  const location=wcText(point.location);
  const access=wcText(point.access);
  const note=wcText(point.note);
  return `<div data-weapon-case-details><b>${title.toLocaleUpperCase(spawnLang())} // ${escapeHtml(point.id)}</b><br>${possible}${poi?`<br>📍 ${escapeHtml(poi)}`:''}${location?`<br>${escapeHtml(location)}`:''}${access?`<br>🔑 ${accessLabel}: ${escapeHtml(access)}`:''}<br>◈ ${status}: ${wcConfidence(point.confidence)}${note?`<br>⚠️ ${escapeHtml(note)}`:''}</div>`;
}

function renderWeaponCaseSources(){
  const row=document.getElementById('spawnSources');
  if(!row)return;
  row.querySelectorAll('[data-weapon-case-source]').forEach(link=>link.remove());
  (weaponCaseData?.sources||[]).forEach(source=>{
    try{if(!['https:','http:'].includes(new URL(source.url).protocol))return}catch{return;}
    const link=document.createElement('a');
    link.href=source.url;
    link.target='_blank';
    link.rel='noopener noreferrer';
    link.dataset.weaponCaseSource='true';
    link.textContent=source.label?`${wcCopy()[5]}: ${source.label}`:wcCopy()[5];
    row.appendChild(link);
  });
}

async function renderWeaponCases(){
  const layer=document.getElementById('weaponCaseMarkers');
  if(!layer)return;
  const map=document.getElementById('spawnMapSelect')?.value;
  const enabled=document.getElementById('layerWeaponCases')?.getAttribute('aria-pressed')==='true';
  if(!enabled){
    layer.hidden=true;
    layer.innerHTML='';
    return;
  }
  if(map!==weaponCaseMap)await loadWeaponCases(map);
  if(!weaponCaseData){
    layer.hidden=true;
    layer.innerHTML='';
    return;
  }
  const points=(weaponCaseData.points||[]).filter(point=>Number.isFinite(point.x)&&Number.isFinite(point.y));
  const [cases,markerLabel,,,,,,,,,,,mappedLabel,reportedLabel,notGuaranteed,raiderLabel]=wcCopy();
  const box=document.getElementById('spawnSelected');
  const selected=box&&!box.hidden&&box.querySelector('[data-weapon-case-details]')?layer.querySelector('.weapon-case-marker.active')?.dataset.wc:null;
  layer.innerHTML=points.map((point,index)=>`<button class="weapon-case-marker" type="button" style="left:${point.x}%;top:${point.y}%" data-wc="${index}" aria-label="${markerLabel} ${escapeHtml(point.id)}" title="${markerLabel} ${escapeHtml(point.id)}"><span>◆</span></button>`).join('');
  layer.hidden=false;
  if(selected!=null&&points[selected]){
    layer.querySelectorAll('.weapon-case-marker')[selected]?.classList.add('active');
    box.innerHTML=wcCard(points[selected]);
  }
  layer.querySelectorAll('.weapon-case-marker').forEach((marker,index)=>marker.addEventListener('click',event=>{
    event.stopPropagation();
    layer.querySelectorAll('.weapon-case-marker').forEach((item,itemIndex)=>item.classList.toggle('active',itemIndex===index));
    const box=document.getElementById('spawnSelected');
    if(box){
      box.hidden=false;
      box.innerHTML=wcCard(points[index]);
      box.scrollIntoView({block:'nearest',behavior:'smooth'});
    }
  }));
  renderWeaponCaseSources();

  const title=document.getElementById('spawnPendingTitle');
  const body=document.getElementById('spawnPendingBody');
  const legend=document.getElementById('spawnLegendText');
  const raidersEnabled=document.getElementById('layerRaiders')?.getAttribute('aria-pressed')==='true';
  const mapName=mapLabel()||map;
  const mapped=points.length;
  const reported=Number(weaponCaseData.reportedPool)||mapped;
  if(title){
    if(raidersEnabled){
      const raiderCount=Number(spawnData?.reportedPool||(spawnData?.points||[]).length||0);
      title.textContent=`${raiderLabel}: ${raiderCount} · ${cases}: ${mapped}`;
    }else{
      title.textContent=`${cases} // ${mapName}`;
    }
  }
  if(body)body.textContent=`${mappedLabel}: ${mapped}${reported!==mapped?` · ${reportedLabel}: ${reported}`:''} · ${notGuaranteed}`;
  if(legend&&!raidersEnabled)legend.textContent=markerLabel;
}

async function refreshWeaponCases(){
  const map=document.getElementById('spawnMapSelect')?.value;
  if(map!==weaponCaseMap)await loadWeaponCases(map);
  await renderWeaponCases();
}

document.getElementById('layerWeaponCases')?.addEventListener('click',()=>setTimeout(refreshWeaponCases,0));
document.getElementById('spawnMapSelect')?.addEventListener('change',event=>{
  weaponCaseData=null;
  weaponCaseMap=null;
  document.querySelectorAll('[data-weapon-case-source]').forEach(link=>link.remove());
});
document.getElementById('deBtn')?.addEventListener('click',()=>setTimeout(renderWeaponCases,40));
document.getElementById('enBtn')?.addEventListener('click',()=>setTimeout(renderWeaponCases,40));

window.addEventListener('arc-language-change',()=>{void renderWeaponCases()});
