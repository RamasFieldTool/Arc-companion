// V2.12.3 – clearer quest tracker hierarchy without changing quest data/state semantics.

const QUEST_UX={
  de:{open:'OFFEN',active:'AKTIV',done:'ERLEDIGT',status:'Queststatus',objectives:'Ziele',oneObjective:'Ziel',trader:'Auftraggeber',granted:'Bereitgestellt',rewards:'Belohnungen',noRewards:'Keine Itembelohnungen',originalItem:'Originalname',sourceId:'Quell-ID',details:'DETAILS',hideDetails:'DETAILS SCHLIESSEN',requiredShort:'BENÖTIGT',noMaterial:'Kein Materialbedarf',affectsNeed:'Fließt in Gesamtbedarf ein',personalProgress:'Persönliche Checkliste · wird auf diesem Gerät gespeichert und ändert den Queststatus nicht.',markObjective:'Quest-Schritt abhaken',saveFailed:'Der Quest-Schritt konnte auf diesem Gerät nicht gespeichert werden.'},
  en:{open:'OPEN',active:'ACTIVE',done:'DONE',status:'Quest status',objectives:'Objectives',oneObjective:'Objective',trader:'Quest giver',granted:'Granted',rewards:'Rewards',noRewards:'No item rewards',originalItem:'Original name',sourceId:'Source ID',details:'DETAILS',hideDetails:'CLOSE DETAILS',requiredShort:'REQUIRED',noMaterial:'No material requirements',affectsNeed:'Included in total requirements',personalProgress:'Personal checklist · saved on this device and does not change quest status.',markObjective:'Mark quest step complete',saveFailed:'This quest step could not be saved on this device.'},
  fr:{open:'OUVERT',active:'ACTIF',done:'TERMINÉ',status:'Statut de la quête',objectives:'Objectifs',oneObjective:'Objectif',trader:'Donneur de quête',granted:'Fourni',rewards:'Récompenses',noRewards:'Aucun objet en récompense',originalItem:'Nom d’origine',sourceId:'Identifiant source',details:'DÉTAILS',hideDetails:'FERMER LES DÉTAILS',requiredShort:'REQUIS',noMaterial:'Aucun besoin en matériaux',affectsNeed:'Inclus dans les besoins totaux',personalProgress:'Liste personnelle · enregistrée sur cet appareil, sans modifier le statut de la quête.',markObjective:'Marquer cette étape comme terminée',saveFailed:'Cette étape n’a pas pu être enregistrée sur cet appareil.'},
  es:{open:'ABIERTA',active:'ACTIVA',done:'COMPLETADA',status:'Estado de la misión',objectives:'Objetivos',oneObjective:'Objetivo',trader:'Dador de la misión',granted:'Proporcionado',rewards:'Recompensas',noRewards:'No hay objetos como recompensa',originalItem:'Nombre original',sourceId:'ID de origen',details:'DETALLES',hideDetails:'CERRAR DETALLES',requiredShort:'NECESARIO',noMaterial:'Sin materiales necesarios',affectsNeed:'Incluido en los requisitos totales',personalProgress:'Lista personal · se guarda en este dispositivo y no cambia el estado de la misión.',markObjective:'Marcar paso de misión como completado',saveFailed:'No se pudo guardar este paso en este dispositivo.'},
  it:{open:'APERTA',active:'ATTIVA',done:'COMPLETATA',status:'Stato della missione',objectives:'Obiettivi',oneObjective:'Obiettivo',trader:'Chi assegna la missione',granted:'Fornito',rewards:'Ricompense',noRewards:'Nessun oggetto in ricompensa',originalItem:'Nome originale',sourceId:'ID di origine',details:'DETTAGLI',hideDetails:'CHIUDI DETTAGLI',requiredShort:'RICHIESTO',noMaterial:'Nessun materiale richiesto',affectsNeed:'Incluso nei requisiti totali',personalProgress:'Elenco personale · salvato su questo dispositivo e non modifica lo stato della missione.',markObjective:'Segna il passaggio come completato',saveFailed:'Impossibile salvare questo passaggio su questo dispositivo.'}
};
function questUiLocale(){return window.RFTDataLabels?.language()||localStorage.getItem('arcUiLanguage')||lang}
function qx(k){return QUEST_UX[questUiLocale()]?.[k]||QUEST_UX.en[k]||k}

// Use supplied local names when available. If only a source name or ID is known,
// identify it as such instead of guessing a localized in-game name.
function questLocalizedItemsHtml(rows){
  const locale=questUiLocale();
  return (Array.isArray(rows)?rows:[]).map(row=>{
    const id=String(row.itemId??'');
    const item=itemById(id);
    const fields=typeof item?.name==='object'&&item.name?item.name:null;
    const supplied=fields?.[locale]||item?.[locale];
    const originalEn=fields?.en||item?.en;
    const originalDe=fields?.de||item?.de;
    const sourceLocale=originalEn?'en':originalDe?'de':'';
    const shown=supplied?(itemName(item)||supplied):(originalEn||originalDe||(typeof item?.name==='string'?item.name:id.replaceAll('_',' ')));
    const note=!supplied?((originalEn||originalDe||typeof item?.name==='string')?qx('originalItem'):qx('sourceId')):'';
    const languageAttr=!supplied&&sourceLocale&&sourceLocale!==locale?` lang="${sourceLocale}"`:'';
    return `<span class="quest-localized-item"><span${languageAttr}>${window.RFTItemImages.label(id,`${row.quantity}× ${shown}`)}</span>${note?` <small>(${escapeHtml(note)})</small>`:''}</span>`;
  }).join(' · ');
}

const QUEST_OBJECTIVE_PROGRESS_KEY='arcQuestObjectiveProgress';
const safeRecord=value=>!!value&&typeof value==='object'&&!Array.isArray(value);
function readQuestObjectiveProgress(){
  try{
    const value=JSON.parse(localStorage.getItem(QUEST_OBJECTIVE_PROGRESS_KEY)||'{}');
    if(!safeRecord(value))return Object.create(null);
    const clean=Object.create(null);
    Object.entries(value).forEach(([questId,keys])=>{
      if(!questId||['__proto__','constructor','prototype'].includes(questId)||!Array.isArray(keys))return;
      const valid=keys.filter(key=>typeof key==='string'&&/^[a-f0-9]{16}-\d{1,5}$/.test(key));
      if(valid.length)clean[questId]=[...new Set(valid)];
    });
    return clean;
  }catch{return Object.create(null)}
}
let questObjectiveProgress=readQuestObjectiveProgress();
function stableObjectiveValue(value){
  if(Array.isArray(value))return value.map(stableObjectiveValue);
  if(safeRecord(value))return Object.fromEntries(Object.keys(value).sort().map(key=>[key,stableObjectiveValue(value[key])]));
  return value;
}
function objectiveIdentity(value){
  const source=JSON.stringify(stableObjectiveValue(value));
  let first=2166136261,second=2246822519;
  for(let i=0;i<source.length;i++){
    const code=source.charCodeAt(i);
    first=Math.imul(first^code,16777619)>>>0;
    second=Math.imul(second^(code+i),3266489917)>>>0;
  }
  return `${first.toString(16).padStart(8,'0')}${second.toString(16).padStart(8,'0')}`;
}
function questObjectiveEntries(quest){
  const occurrences=new Map();
  return (quest.objectives||[]).map(raw=>{
    const identity=objectiveIdentity(raw),occurrence=occurrences.get(identity)||0;
    occurrences.set(identity,occurrence+1);
    const locale=window.RFTDataLabels?.language();
    const curated=quest.rftSupplement&&locale&&!raw?.[locale]?window.RFTDataLabels.value(raw?.en,'quest-objective',locale):'';
    const label=curated||questDisplayText(raw,1);
    return {label,key:`${identity}-${occurrence}`};
  }).filter(entry=>entry.label);
}

function questCardV2115(x){
  const rawState=getQuestState(x.id);
  const st=['open','active','done'].includes(rawState)?rawState:'open';
  const objectives=questObjectiveEntries(x);
  // Frozen Trail 2.0 changed the photo interaction for these five existing quests.
  // This is a display-only hint: never change upstream objectives, quest IDs or saved progress.
  const cameraQuests=new Set(['the league','reduced to rubble','life of a pharmacist','battening down','groundbreaking']);
  const questIdentity=String(x.name?.en||x.en||x.id||'').toLowerCase().replace(/[_-]+/g,' ').replace(/\s+/g,' ').trim();
  const cameraHint=cameraQuests.has(questIdentity)?({
    de:'Frozen Trail 2.0: Für diese Quest werden jetzt Fotos mit einer Kamera benötigt. Prüfe die aktuellen Ziele im Spiel.',
    en:'Frozen Trail 2.0: This quest now requires camera photos. Check the current in-game objectives.',
    fr:'Frozen Trail 2.0 : cette quête demande désormais des photos avec un appareil photo. Vérifiez les objectifs dans le jeu.',
    es:'Frozen Trail 2.0: esta misión ahora requiere fotos con una cámara. Comprueba los objetivos en el juego.',
    it:'Frozen Trail 2.0: questa missione ora richiede foto con una fotocamera. Controlla gli obiettivi nel gioco.'
  }[window.RFTDataLabels?.language()||lang]||'This quest now requires camera photos.'):'';
  const required=questItemsText(x.requiredItemIds);
  const rewards=questItemsText(x.rewardItemIds);
  const granted=questItemsText(x.grantedItemIds);
  const reqCount=(x.requiredItemIds||[]).reduce((sum,r)=>sum+(Number(r.quantity)||0),0);
  const questId=escapeHtml(String(x.id??''));
  return `<article class="quest-card quest-${st}" data-quest-record="${questId}"${x.rftSupplement?' data-rft-supplement="true"':''}>
    <div class="quest-card-head">
      <div class="quest-title-block">
        <div class="quest-title-row"><h3>${escapeHtml(questName(x))}</h3><span class="quest-status-chip">${escapeHtml(qx(st))}</span></div>
        ${x.trader?`<div class="quest-trader">${escapeHtml(qx('trader'))}: ${escapeHtml(x.trader)}</div>`:''}
        <div class="quest-material-line ${required?'has-required':''}">
          <b>${escapeHtml(qx('requiredShort'))}</b><span>${required?questLocalizedItemsHtml(x.requiredItemIds):escapeHtml(qx('noMaterial'))}</span>
          ${st==='active'&&required?`<small>${escapeHtml(qx('affectsNeed'))}</small>`:''}
        </div>
      </div>
      <div class="quest-state" role="group" aria-label="${escapeHtml(qx('status'))}">
        <button type="button" data-qid="${questId}" data-state="open" aria-pressed="${st==='open'}" class="${st==='open'?'selected':''}">${escapeHtml(qx('open'))}</button>
        <button type="button" data-qid="${questId}" data-state="active" aria-pressed="${st==='active'}" class="${st==='active'?'selected':''}">${escapeHtml(qx('active'))}</button>
        <button type="button" data-qid="${questId}" data-state="done" aria-pressed="${st==='done'}" class="${st==='done'?'selected':''}">${escapeHtml(qx('done'))}</button>
      </div>
    </div>
    <details class="quest-details">
      <summary><span>${escapeHtml(qx('details'))}</span><small>${objectives.length} ${escapeHtml((objectives.length===1?qx('oneObjective'):qx('objectives')))}${reqCount?` · ${reqCount} ${escapeHtml(qx('requiredShort').toLowerCase())}`:''}</small></summary>
      <div class="quest-details-body">
        ${cameraHint?`<div class="quest-section"><b>Frozen Trail 2.0</b><p>${escapeHtml(cameraHint)}</p></div>`:''}
        ${x.rftSupplement?`<div class="quest-section"><b>Frozen Trail 2.0</b><p>${escapeHtml(({
          de:'Community-Daten, nicht im Spiel geprüft. Prüfe bei fehlenden oder abweichenden Details das Spiel.',
          en:'Community data, not verified in-game. Check the game for missing or differing details.',
          fr:'Données communautaires, non vérifiées en jeu. Vérifiez les détails dans le jeu.',
          es:'Datos de la comunidad, no verificados en el juego. Comprueba los detalles en el juego.',
          it:'Dati della community, non verificati nel gioco. Verifica i dettagli nel gioco.'
        })[window.RFTDataLabels?.language()||lang]||'Community data, not verified in-game.')}</p><a href="https://arctracker.io/quests" target="_blank" rel="noopener noreferrer">ARC Tracker</a></div>`:''}
        ${objectives.length?`<div class="quest-section quest-objectives-section"><b>${escapeHtml(qx('objectives'))}</b><p class="quest-objective-note" role="status" aria-live="polite">${escapeHtml(qx('personalProgress'))}</p><ul class="quest-objectives">${objectives.map(o=>{const checked=questObjectiveProgress[x.id]?.includes(o.key)||false;return `<li><label class="quest-objective${checked?' is-complete':''}"><input type="checkbox" data-quest-objective="true" data-quest-id="${questId}" data-objective-key="${escapeHtml(o.key)}" aria-label="${escapeHtml(`${qx('markObjective')}: ${o.label}`)}"${checked?' checked':''}><span>${escapeHtml(o.label)}</span></label></li>`}).join('')}</ul></div>`:''}
        <div class="quest-grid">
          ${granted?`<div class="quest-mini"><b>${escapeHtml(qx('granted'))}</b><span>${questLocalizedItemsHtml(x.grantedItemIds)}</span></div>`:''}
          <div class="quest-mini"><b>${escapeHtml(qx('rewards'))}</b><span>${rewards?questLocalizedItemsHtml(x.rewardItemIds):escapeHtml(qx('noRewards'))}</span></div>
        </div>
      </div>
    </details>
  </article>`;
}

questCard=questCardV2115;

// Objective checks are private local notes; they do not change quest completion or planning.
questsList.addEventListener('change',event=>{
  const input=event.target.closest('input[data-quest-objective="true"]');
  if(!input)return;
  const questId=input.dataset.questId,key=input.dataset.objectiveKey;
  if(!questId||['__proto__','constructor','prototype'].includes(questId)||!/^[a-f0-9]{16}-\d{1,5}$/.test(key||''))return;
  const next=Object.assign(Object.create(null),questObjectiveProgress),keys=new Set(next[questId]||[]);
  if(input.checked)keys.add(key);else keys.delete(key);
  if(keys.size)next[questId]=[...keys];else delete next[questId];
  try{
    localStorage.setItem(QUEST_OBJECTIVE_PROGRESS_KEY,JSON.stringify(next));
    questObjectiveProgress=next;
    input.closest('.quest-objective')?.classList.toggle('is-complete',input.checked);
    const note=input.closest('.quest-objectives-section')?.querySelector('.quest-objective-note');
    if(note){note.textContent=qx('personalProgress');note.classList.remove('is-error')}
  }catch{
    input.checked=!input.checked;
    const note=input.closest('.quest-objectives-section')?.querySelector('.quest-objective-note');
    if(note){note.textContent=qx('saveFailed');note.classList.add('is-error')}
  }
});

// Own the compact quest summary directly instead of wrapping the legacy header renderer.
drawQuestHeader=function(){
  if(!questSummary) return;
  questToggleLabel.textContent=questDrawer.open?tr('hide'):tr('show');
  if(!quests.length){
    questSummary.textContent=questLoadError?tr('questLoadError'):tr('questSummary');
    return;
  }
  const openN=quests.filter(x=>getQuestState(x.id)==='open').length;
  const activeN=quests.filter(x=>getQuestState(x.id)==='active').length;
  const doneN=quests.filter(x=>getQuestState(x.id)==='done').length;
  questSummary.textContent=lang==='de'
    ? `${activeN} aktiv · ${openN} offen · ${doneN} erledigt`
    : `${activeN} active · ${openN} open · ${doneN} done`;
};
