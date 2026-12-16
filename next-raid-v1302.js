// V13.0.18 test — next-raid checklist + personal progress + post-raid findings workflow.
(()=>{
  const drawer=document.getElementById('nextRaidDrawer');
  const list=document.getElementById('nextRaidList');
  const summary=document.getElementById('nextRaidSummary');
  const action=document.getElementById('nextRaidAction');
  const actions=document.getElementById('nextRaidActions');
  const closeButton=document.getElementById('nextRaidClose');
  const removeDoneButton=document.getElementById('nextRaidRemoveDone');
  const clearButton=document.getElementById('nextRaidClear');
  if(!drawer||!list||!summary||!action||!actions||!closeButton||!removeDoneButton||!clearButton)return;

  if(!document.querySelector('link[data-next-raid-post-style]')){
    const stylesheet=document.createElement('link');
    stylesheet.rel='stylesheet';
    stylesheet.href='next-raid-post-v1308.css?v=1318';
    stylesheet.dataset.nextRaidPostStyle='';
    document.head.append(stylesheet);
  }

  const shareButton=document.createElement('button');
  shareButton.id='nextRaidShare';shareButton.type='button';shareButton.className='next-raid-share';shareButton.hidden=true;
  const shareStatus=document.createElement('p');
  shareStatus.id='nextRaidShareStatus';shareStatus.className='next-raid-share-status';shareStatus.setAttribute('role','status');shareStatus.setAttribute('aria-live','polite');
  const shareFallback=document.createElement('label');
  shareFallback.className='next-raid-share-fallback';shareFallback.hidden=true;
  const shareFallbackLabel=document.createElement('span');
  const shareFallbackText=document.createElement('textarea');shareFallbackText.readOnly=true;shareFallbackText.rows=5;
  shareFallback.append(shareFallbackLabel,shareFallbackText);
  document.getElementById('nextRaidIntro').after(shareButton,shareStatus,shareFallback);

  const STORAGE_KEY='arcNextRaid';
  const MAX_COUNT=999999;
  const COPY={
    de:{
      kicker:'RUN PLAN // PERSÖNLICH',title:'MEIN NÄCHSTER RAID',emptySummary:'Noch keine Items gemerkt',
      intro:'Suche Items und füge sie zum nächsten Raid hinzu. Deine hinzugefügten Items stehen unten unter „Deine Raid-Ziele“.',
      listTitle:'Deine Raid-Ziele',checkLabel:'Als gesammelt markieren',uncheckLabel:'Als offen markieren',addedNotice:'Hinzugefügt – du findest das Item unten unter „Deine Raid-Ziele“.',
      open:'ÖFFNEN',close:'SCHLIESSEN',items:'Items',done:'erledigt',openState:'OFFEN',doneState:'ERLEDIGT',
      own:'EIGENE LISTE',workshop:'WERKBANK',quest:'QUEST',both:'QUEST + WERKBANK',
      quantity:'MENGE',add:'Zum nächsten Raid hinzufügen',saved:'✓ In deinen Raid-Zielen',empty:'Noch ist nichts auf deiner Raid-Liste.',
      remove:'Item entfernen',removeDone:'ERLEDIGTE ENTFERNEN',clear:'LISTE LEEREN',closeList:'RAID-LISTE SCHLIESSEN',
      clearConfirm:'Die komplette Raid-Liste wirklich leeren?',
      raidFinished:'RAID BEENDET',postTitle:'FUNDE EINTRAGEN',
      needed:'fehlen',owned:'vorhanden',found:'GEFUNDEN',minus:'Menge verringern',plus:'Menge erhöhen',
      applyFinds:'FUNDE ÜBERNEHMEN',nothingFound:'NICHTS RELEVANTES GEFUNDEN',cancelFinds:'ABBRECHEN',
      noNeeds:'Für deine aktiven Ziele fehlt aktuell kein Item.',noAmounts:'Noch keine Fundmenge eingetragen.',
      appliedOne:'1 Fund übernommen.',appliedMany:'Funde übernommen.',nothingSaved:'Keine Funde eingetragen. Deine Bedarfe bleiben unverändert.',
      storageError:'Speichern auf diesem Gerät ist fehlgeschlagen.',raidStorageError:'Funde wurden gespeichert, aber die Raid-Liste konnte nicht aktualisiert werden.',surplus:'Überschuss wird als vorhandener Bestand behalten.'
    },
    en:{
      kicker:'RUN PLAN // PERSONAL',title:'MY NEXT RAID',emptySummary:'No saved items yet',
      intro:'Search for items and add them to your next raid. Added items appear below under “Your raid goals”.',
      listTitle:'Your raid goals',checkLabel:'Mark as collected',uncheckLabel:'Mark as outstanding',addedNotice:'Added – find the item below under “Your raid goals”.',
      open:'OPEN',close:'CLOSE',items:'items',done:'done',openState:'OPEN',doneState:'DONE',
      own:'PERSONAL LIST',workshop:'WORKSHOP',quest:'QUEST',both:'QUEST + WORKSHOP',
      quantity:'AMOUNT',add:'Add to next raid',saved:'✓ In your raid goals',empty:'Your raid checklist is still empty.',
      remove:'Remove item',removeDone:'REMOVE COMPLETED',clear:'CLEAR LIST',closeList:'CLOSE RAID LIST',
      clearConfirm:'Clear the entire raid checklist?',
      raidFinished:'RAID FINISHED',postTitle:'LOG FINDINGS',
      needed:'missing',owned:'owned',found:'FOUND',minus:'Decrease amount',plus:'Increase amount',
      applyFinds:'APPLY FINDINGS',nothingFound:'NO RELEVANT FINDS',cancelFinds:'CANCEL',
      noNeeds:'No items are currently missing for your active goals.',noAmounts:'No found amount entered yet.',
      appliedOne:'1 finding applied.',appliedMany:'findings applied.',nothingSaved:'No findings entered. Your requirements stay unchanged.',
      storageError:'Saving on this device failed.',raidStorageError:'Findings were saved, but the raid checklist could not be updated.',surplus:'Any surplus is kept as owned stock.'
    }
  };
  const SHARE_COPY={
    de:{button:'Raid-Liste kopieren',heading:'Meine nächste Raid-Liste',done:'ERLEDIGT',open:'OFFEN',success:'Raid-Liste kopiert. Du kannst sie jetzt in deinen Chat einfügen.',fallback:'Kopieren ist hier nicht verfügbar. Markiere und kopiere den Text unten.',label:'Text zum manuellen Kopieren'},
    en:{button:'Copy raid list',heading:'My next raid checklist',done:'DONE',open:'OPEN',success:'Raid list copied. You can paste it into your chat.',fallback:'Clipboard access is unavailable. Select and copy the text below.',label:'Text to copy manually'},
    fr:{button:'Copier la liste de raid',heading:'Ma prochaine liste de raid',done:'TERMINÉ',open:'À FAIRE',success:'Liste copiée. Vous pouvez la coller dans votre discussion.',fallback:'Le presse-papiers est indisponible. Sélectionnez et copiez le texte ci-dessous.',label:'Texte à copier manuellement'},
    es:{button:'Copiar lista de incursión',heading:'Mi próxima lista de incursión',done:'HECHO',open:'PENDIENTE',success:'Lista copiada. Ya puedes pegarla en tu chat.',fallback:'No se puede usar el portapapeles. Selecciona y copia el texto de abajo.',label:'Texto para copiar manualmente'},
    it:{button:'Copia la lista del raid',heading:'La mia prossima lista raid',done:'FATTO',open:'DA FARE',success:'Lista copiata. Ora puoi incollarla nella chat.',fallback:'Gli appunti non sono disponibili. Seleziona e copia il testo qui sotto.',label:'Testo da copiare manualmente'}
  };

  const language=()=>typeof lang!=='undefined'&&lang==='en'?'en':'de';
  const copy=()=>COPY[language()];
  const shareCopy=()=>SHARE_COPY[document.documentElement.lang]||SHARE_COPY[language()];
  const escapeHtml=value=>String(value).replace(/[&<>"']/g,char=>({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[char]);
  const toCount=(value,fallback=0)=>{
    const number=Number(value);
    if(!Number.isFinite(number))return fallback;
    return Math.min(MAX_COUNT,Math.max(0,Math.floor(number)));
  };
  const hasOwn=(object,key)=>Object.prototype.hasOwnProperty.call(object,key);
  const itemFor=id=>typeof itemById==='function'?itemById(id):null;
  const displayName=id=>{
    const item=itemFor(id);
    return item&&typeof itemName==='function'?itemName(item):String(id).replaceAll('_',' ');
  };
  const currentOwned=id=>{
    if(typeof owned!=='undefined'&&owned&&typeof owned==='object')return toCount(owned[id],0);
    try{
      const stored=JSON.parse(localStorage.getItem('arcOwned')||'{}');
      return stored&&typeof stored==='object'?toCount(stored[id],0):0;
    }catch{return 0}
  };
  const currentRequirements=()=>typeof requirementMap==='function'?requirementMap():{};

  let raid=Object.create(null);
  try{
    const stored=JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}');
    if(stored&&typeof stored==='object'&&!Array.isArray(stored)){
      Object.entries(stored).forEach(([id,entry])=>{
        if(!id||!entry||typeof entry!=='object')return;
        const personal=entry.personal===true;
        const target=personal?Math.max(1,toCount(entry.target,1)):(entry.done===true?toCount(entry.target,0):Math.max(1,toCount(entry.target,1)));
        if(personal){
          const found=Math.min(target,toCount(entry.found,0));
          raid[id]={target,done:entry.done===true||found>=target,personal:true,found};
        }else{
          raid[id]={target,done:entry.done===true};
        }
      });
    }
  }catch{raid=Object.create(null)}

  const entries=()=>Object.entries(raid).filter(([,entry])=>entry&&typeof entry==='object');

  function sourceLabel(id,entry){
    const c=copy();
    if(entry?.personal===true)return c.own;
    const reasons=currentRequirements()?.[id]?.reasons||[];
    if(!reasons.length)return c.own;
    const questPrefix=typeof tr==='function'?`${tr('questReason')} –`:'';
    const hasQuest=!!questPrefix&&reasons.some(reason=>String(reason).startsWith(questPrefix));
    const hasWorkshop=reasons.some(reason=>!questPrefix||!String(reason).startsWith(questPrefix));
    if(hasQuest&&hasWorkshop)return c.both;
    return hasQuest?c.quest:c.workshop;
  }

  function save(){
    try{
      localStorage.setItem(STORAGE_KEY,JSON.stringify(raid));
      return true;
    }catch{
      setPostStatus(copy().storageError,'error');
      return false;
    }
  }

  function updateHeader(){
    const c=copy();
    const all=entries();
    const completed=all.filter(([,entry])=>!!entry.done).length;
    document.getElementById('nextRaidKicker').textContent=c.kicker;
    document.getElementById('nextRaidTitle').textContent=c.title;
    document.getElementById('nextRaidIntro').textContent=c.intro;
    listHeading.textContent=c.listTitle;
    listHelp.textContent=c.checkLabel;
    if(addStatus.dataset.added==='true')addStatus.textContent=c.addedNotice;
    summary.textContent=all.length?`${all.length} ${c.items} · ${completed} ${c.done}`:c.emptySummary;
    action.textContent=drawer.open?c.close:c.open;
  }

  function personalProgress(entry){
    if(entry?.personal!==true)return null;
    const target=Math.max(1,toCount(entry.target,1));
    const found=Math.min(target,toCount(entry.found,0));
    return {target,found,remaining:Math.max(0,target-found)};
  }

  function render(){
    const c=copy();
    const shareLabels=shareCopy();
    const all=entries().sort(([idA,a],[idB,b])=>{
      if(!!a.done!==!!b.done)return a.done?1:-1;
      return displayName(idA).localeCompare(displayName(idB),language()==='de'?'de':'en');
    });
    updateHeader();
    shareButton.textContent=shareLabels.button;shareButton.hidden=!all.length;
    shareStatus.textContent='';shareFallback.hidden=true;
    removeDoneButton.textContent=c.removeDone;
    clearButton.textContent=c.clear;
    closeButton.textContent=c.closeList;
    actions.hidden=!all.length;
    removeDoneButton.disabled=!all.some(([,entry])=>entry.done);
    if(postRaidButton)postRaidButton.hidden=!(all.length||postRaidRows().length);

    if(!all.length){
      list.innerHTML=`<div class="next-raid-empty">${escapeHtml(c.empty)}</div>`;
      if(!postRaidRows().length)closePostRaid();
      refreshAddButtons();
      return;
    }

    list.innerHTML=all.map(([id,entry])=>{
      const safeId=escapeHtml(id);
      const personal=personalProgress(entry);
      const target=personal?personal.target:(entry.done?toCount(entry.target,0):Math.max(1,toCount(entry.target,1)));
      const name=displayName(id);
      const progress=personal?`<small class="next-raid-progress"><span>${personal.found} / ${personal.target}</span> <span>${escapeHtml(c.found)}</span> · <span>${personal.remaining}</span> <span>${escapeHtml(c.openState)}</span></small>`:'';
      return `<article class="next-raid-item${entry.done?' is-done':''}" data-raid-id="${safeId}">
        <label class="next-raid-check">
          <input type="checkbox" data-raid-action="done" data-id="${safeId}" ${entry.done?'checked':''} aria-label="${escapeHtml(entry.done?c.uncheckLabel:c.checkLabel)}: ${escapeHtml(name)}">
          <span aria-hidden="true">✓</span>
        </label>
        <div class="next-raid-item-copy"><strong>${window.RFTItemImages.label(id,name)}</strong><small>${escapeHtml(sourceLabel(id,entry))} · ${entry.done?c.doneState:c.openState}</small>${progress}<small class="next-raid-check-caption">${escapeHtml(entry.done?c.uncheckLabel:c.checkLabel)}</small></div>
        <label class="next-raid-target"><span>${escapeHtml(c.quantity)}</span><input type="number" min="${personal?'1':entry.done?'0':'1'}" max="${MAX_COUNT}" step="1" inputmode="numeric" value="${target}" data-raid-action="target" data-id="${safeId}" aria-label="${escapeHtml(c.quantity)}: ${escapeHtml(name)}"></label>
        <button class="next-raid-remove" type="button" data-raid-action="remove" data-id="${safeId}" aria-label="${escapeHtml(c.remove)}: ${escapeHtml(name)}">×</button>
      </article>`;
    }).join('');
    refreshAddButtons();
  }

  function shareText(){
    const labels=shareCopy();
    const all=entries().sort(([idA,a],[idB,b])=>{
      if(!!a.done!==!!b.done)return a.done?1:-1;
      return displayName(idA).localeCompare(displayName(idB),document.documentElement.lang||'en');
    });
    return [labels.heading,...all.map(([id,entry])=>{
      const personal=personalProgress(entry);
      const quantity=personal?personal.target:(entry.done?toCount(entry.target,0):Math.max(1,toCount(entry.target,1)));
      return `${entry.done?'✓':'•'} ${displayName(id)} × ${quantity} (${entry.done?labels.done:labels.open})`;
    })].join('\n');
  }

  shareButton.addEventListener('click',async()=>{
    const text=shareText();
    try{
      if(!navigator.clipboard?.writeText)throw new Error('clipboard unavailable');
      await navigator.clipboard.writeText(text);
      shareFallback.hidden=true;shareStatus.textContent=shareCopy().success;
    }catch{
      shareFallbackLabel.textContent=shareCopy().label;shareFallbackText.value=text;shareFallback.hidden=false;
      shareStatus.textContent=shareCopy().fallback;shareFallbackText.focus();shareFallbackText.select();
    }
  });

  function addItem(id,quantity,personal=false){
    if(!id)return;
    if(!hasOwn(raid,id)){
      const target=Math.max(1,toCount(quantity,1));
      raid[id]=personal?{target,done:false,personal:true,found:0}:{target,done:false};
    }
    const saved=save();render();
    addStatus.dataset.added=String(saved);
    addStatus.textContent=saved?copy().addedNotice:copy().storageError;
  }

  function addMissingItems(rows){
    if(!Array.isArray(rows))return {saved:false,added:0,alreadySaved:0};
    const previous=Object.fromEntries(entries().map(([id,entry])=>[id,{...entry}]));
    let added=0,alreadySaved=0;
    rows.forEach(row=>{
      const id=String(row?.itemId||'');
      const quantity=toCount(row?.missing,0);
      if(!id||!quantity)return;
      if(hasOwn(raid,id)){alreadySaved++;return}
      raid[id]={target:Math.max(1,quantity),done:false};added++;
    });
    if(!added)return {saved:true,added,alreadySaved};
    if(!save()){
      raid=Object.assign(Object.create(null),previous);
      render();
      return {saved:false,added:0,alreadySaved};
    }
    render();
    drawer.open=true;
    return {saved:true,added,alreadySaved};
  }

  window.RFTNextRaidGoals={addMissingItems};

  function refreshAddButtons(){
    const c=copy();
    document.querySelectorAll('[data-next-raid-add]').forEach(button=>{
      const planningSearch=button.closest('#out')&&window.RFTPlanningUI;
      const saved=!planningSearch&&hasOwn(raid,button.dataset.itemId);
      const label=planningSearch?window.RFTPlanningUI.goalLabel(button.dataset.itemId):(saved?c.saved:c.add);
      if(button.textContent!==label)button.textContent=label;
      if(button.disabled!==saved)button.disabled=saved;
      button.classList.toggle('is-saved',saved);
    });
  }

  function decorate(){
    document.querySelectorAll('#summary [data-item-id]').forEach(row=>{
      if(row.querySelector('[data-next-raid-add]'))return;
      const missing=toCount(row.dataset.missing,0);
      if(!missing)return;
      const button=document.createElement('button');
      button.type='button';button.className='next-raid-add';button.dataset.nextRaidAdd='';
      button.dataset.itemId=row.dataset.itemId;button.dataset.quantity=String(missing);
      row.querySelector('.summary-main')?.append(button);
    });
    document.querySelectorAll('#out .card[data-item-id]').forEach(card=>{
      if(card.querySelector('[data-next-raid-add]'))return;
      const button=document.createElement('button');
      button.type='button';button.className='next-raid-add';button.dataset.nextRaidAdd='';
      button.dataset.itemId=card.dataset.itemId;button.dataset.quantity='1';button.dataset.raidPersonal='true';
      card.append(button);
    });
    refreshAddButtons();
  }

  const addStatus=document.createElement('p');
  addStatus.id='nextRaidAddStatus';
  addStatus.className='section-help next-raid-add-status';
  addStatus.setAttribute('role','status');
  addStatus.setAttribute('aria-live','polite');
  document.getElementById('nextRaidIntro').after(addStatus);
  const listHeading=document.createElement('h3');
  listHeading.id='nextRaidListTitle';
  listHeading.className='next-raid-list-title';
  const listHelp=document.createElement('p');
  listHelp.className='section-help';
  list.before(listHeading,listHelp);
  list.setAttribute('aria-labelledby',listHeading.id);

  const postRaidButton=document.createElement('button');
  postRaidButton.id='nextRaidFinished';
  postRaidButton.className='next-raid-finished';
  postRaidButton.type='button';

  const postRaidPanel=document.createElement('section');
  postRaidPanel.id='nextRaidPostPanel';
  postRaidPanel.className='next-raid-post';
  postRaidPanel.hidden=true;
  postRaidPanel.innerHTML=`
    <div class="next-raid-post-head"><div><strong id="nextRaidPostTitle"></strong><p id="nextRaidPostIntro"></p></div><button id="nextRaidPostCancelTop" type="button" aria-label="Close">×</button></div>
    <div id="nextRaidPostList" class="next-raid-post-list"></div>
    <div id="nextRaidPostStatus" class="next-raid-post-status" role="status" aria-live="polite"></div>
    <div class="next-raid-post-actions"><button id="nextRaidApplyFinds" type="button"></button><button id="nextRaidNothingFound" type="button"></button><button id="nextRaidPostCancel" type="button"></button></div>`;

  actions.parentNode.insertBefore(postRaidButton,actions);
  actions.parentNode.insertBefore(postRaidPanel,actions);
  const postRaidList=postRaidPanel.querySelector('#nextRaidPostList');
  const postRaidStatus=postRaidPanel.querySelector('#nextRaidPostStatus');
  const applyFindsButton=postRaidPanel.querySelector('#nextRaidApplyFinds');
  const nothingFoundButton=postRaidPanel.querySelector('#nextRaidNothingFound');
  const cancelPostButton=postRaidPanel.querySelector('#nextRaidPostCancel');
  const cancelPostTopButton=postRaidPanel.querySelector('#nextRaidPostCancelTop');

  function setPostStatus(message,type=''){
    if(!postRaidStatus)return;
    postRaidStatus.textContent=message||'';
    postRaidStatus.dataset.type=type;
  }

  function missingRequirementRows(){
    const req=currentRequirements();
    return Object.entries(req).map(([id,info])=>{
      const total=toCount(info?.total,0);
      const have=currentOwned(id);
      return {id,total,have,missing:Math.max(0,total-have),reasons:Array.isArray(info?.reasons)?info.reasons:[]};
    }).filter(row=>row.missing>0);
  }

  function postRaidRows(){
    const rows=new Map();
    missingRequirementRows().forEach(row=>rows.set(row.id,{...row,personal:false,personalTarget:0,personalFound:0,personalMissing:0}));
    entries().forEach(([id,entry])=>{
      const progress=personalProgress(entry);
      if(!progress||entry.done||progress.remaining<=0)return;
      const row=rows.get(id)||{id,total:0,have:currentOwned(id),missing:0,reasons:[]};
      row.personal=true;
      row.personalTarget=progress.target;
      row.personalFound=progress.found;
      row.personalMissing=progress.remaining;
      rows.set(id,row);
    });
    return [...rows.values()].sort((a,b)=>displayName(a.id).localeCompare(displayName(b.id),language()==='de'?'de':'en'));
  }

  function capturePendingFinds(){
    const pending=Object.create(null);
    postRaidList.querySelectorAll('[data-found-input]').forEach(input=>{pending[input.dataset.id]=toCount(input.value,0)});
    return pending;
  }

  function postRowMeta(row,c){
    const parts=[];
    if(row.personal){
      parts.push(`<span>${escapeHtml(c.own)}</span> · <span>${row.personalFound} / ${row.personalTarget}</span> <span>${escapeHtml(c.found)}</span> · <span>${row.personalMissing}</span> <span>${escapeHtml(c.openState)}</span>`);
    }
    if(row.missing>0){
      parts.push(`<span>${escapeHtml(c.needed)}</span> <span>${row.missing}</span> · <span>${escapeHtml(c.owned)}</span> <span>${row.have}</span>`);
    }
    return parts.join(' · ');
  }

  function renderPostRaid(resetAmounts=false){
    const c=copy();
    const pending=resetAmounts?Object.create(null):capturePendingFinds();
    postRaidButton.textContent=c.raidFinished;
    postRaidPanel.querySelector('#nextRaidPostTitle').textContent=c.postTitle;
    postRaidPanel.querySelector('#nextRaidPostIntro').innerHTML=`<span>${escapeHtml(c.own)}</span> · <span>${escapeHtml(c.workshop)}</span> · <span>${escapeHtml(c.quest)}</span>`;
    applyFindsButton.textContent=c.applyFinds;
    nothingFoundButton.textContent=c.nothingFound;
    cancelPostButton.textContent=c.cancelFinds;
    cancelPostTopButton.setAttribute('aria-label',c.cancelFinds);

    const rows=postRaidRows();
    if(!rows.length){
      postRaidList.innerHTML=`<div class="next-raid-post-empty">${escapeHtml(c.noNeeds)}</div>`;
      applyFindsButton.disabled=true;
      nothingFoundButton.disabled=true;
      return;
    }
    applyFindsButton.disabled=false;
    nothingFoundButton.disabled=false;
    postRaidList.innerHTML=rows.map(row=>{
      const id=escapeHtml(row.id);
      const name=escapeHtml(displayName(row.id));
      return `<article class="next-raid-found-row" data-found-id="${id}">
        <div class="next-raid-found-copy"><strong>${window.RFTItemImages.label(row.id,displayName(row.id))}</strong><small>${postRowMeta(row,c)}</small></div>
        <div class="next-raid-found-control" role="group" aria-label="${escapeHtml(c.found)}: ${name}">
          <button type="button" data-found-step="-1" data-id="${id}" aria-label="${escapeHtml(c.minus)}: ${name}">−</button>
          <label><span>${escapeHtml(c.found)}</span><input type="number" min="0" max="${MAX_COUNT}" step="1" inputmode="numeric" value="${hasOwn(pending,row.id)?pending[row.id]:0}" data-found-input data-id="${id}" aria-label="${escapeHtml(c.found)}: ${name}"></label>
          <button type="button" data-found-step="1" data-id="${id}" aria-label="${escapeHtml(c.plus)}: ${name}">+</button>
        </div>
      </article>`;
    }).join('');
  }

  function openPostRaid(){
    renderPostRaid();
    setPostStatus('');
    postRaidPanel.hidden=false;
    postRaidButton.setAttribute('aria-expanded','true');
    postRaidPanel.querySelector('input[data-found-input]')?.focus({preventScroll:true});
    postRaidPanel.scrollIntoView({behavior:'smooth',block:'nearest'});
  }

  function closePostRaid(){
    if(!postRaidPanel||postRaidPanel.hidden)return;
    postRaidPanel.hidden=true;
    postRaidButton?.setAttribute('aria-expanded','false');
    setPostStatus('');
  }

  function syncRaidAfterFindings(updates){
    const req=currentRequirements();
    updates.forEach(({id,count})=>{
      if(!hasOwn(raid,id))return;
      const entry=raid[id];
      if(entry.personal===true){
        const target=Math.max(1,toCount(entry.target,1));
        entry.found=Math.min(target,toCount(toCount(entry.found,0)+count,0));
        if(entry.found>=target)entry.done=true;
        return;
      }
      if(!req[id])return;
      const remaining=Math.max(0,toCount(req[id].total,0)-currentOwned(id));
      if(remaining===0){entry.target=0;entry.done=true;return}
      if(entry.done)return;
      const before=Math.max(1,toCount(entry.target,1));
      const after=Math.max(0,before-toCount(count,0));
      entry.target=Math.min(after,remaining);
      entry.done=entry.target===0;
    });
  }

  function applyFindings(){
    const c=copy();
    const inputs=[...postRaidList.querySelectorAll('[data-found-input]')];
    const beforeRows=new Map(postRaidRows().map(row=>[row.id,row]));
    const updates=inputs.map(input=>({id:input.dataset.id,count:toCount(input.value,0)})).filter(update=>update.count>0);
    if(!updates.length){setPostStatus(c.noAmounts,'warn');return}
    const hasSurplus=updates.some(({id,count})=>{
      const row=beforeRows.get(id);
      return count>Math.max(row?.missing||0,row?.personalMissing||0);
    });

    try{
      assertProgressWritable('arcOwned');
      if(typeof owned!=='undefined'&&owned&&typeof owned==='object'){
        const next=Object.assign(Object.create(null),owned);
        updates.forEach(({id,count})=>{next[id]=toCount(currentOwned(id)+count,0)});
        localStorage.setItem('arcOwned',JSON.stringify(next));
        updates.forEach(({id})=>{owned[id]=next[id]});
        if(typeof drawSummary==='function')drawSummary();
        if(typeof drawItems==='function')drawItems();
      }else if(typeof saveOwned==='function'){
        updates.forEach(({id,count})=>saveOwned(id,currentOwned(id)+count));
      }else{
        const stored=JSON.parse(localStorage.getItem('arcOwned')||'{}');
        const next=stored&&typeof stored==='object'&&!Array.isArray(stored)?stored:{};
        updates.forEach(({id,count})=>{next[id]=toCount(toCount(next[id],0)+count,0)});
        localStorage.setItem('arcOwned',JSON.stringify(next));
      }
    }catch{
      setPostStatus(c.storageError,'error');
      return;
    }

    const previousRaid=Object.fromEntries(entries().map(([id,entry])=>[id,{...entry}]));
    syncRaidAfterFindings(updates);
    const raidSaved=save();
    if(!raidSaved){
      raid=Object.assign(Object.create(null),previousRaid);
      render();
      renderPostRaid(true);
      setPostStatus(c.raidStorageError,'error');
      return;
    }
    render();
    renderPostRaid(true);
    const message=updates.length===1?c.appliedOne:`${updates.length} ${c.appliedMany}`;
    setPostStatus(`${message}${hasSurplus?` ${c.surplus}`:''}`,'success');
  }

  function changeFound(id,delta){
    const input=[...postRaidList.querySelectorAll('[data-found-input]')].find(el=>el.dataset.id===id);
    if(!input)return;
    input.value=String(toCount(toCount(input.value,0)+delta,0));
  }

  document.addEventListener('click',event=>{
    const addButton=event.target.closest('[data-next-raid-add]');
    if(addButton&&addButton.closest('#out')){window.RFTPlanningUI?.openItemGoal(addButton.dataset.itemId,addButton);return}
    if(addButton){addItem(addButton.dataset.itemId,addButton.dataset.quantity,addButton.dataset.raidPersonal==='true');return}
    const control=event.target.closest('[data-raid-action]');
    if(!control||!hasOwn(raid,control.dataset.id))return;
    if(control.dataset.raidAction==='remove'){
      delete raid[control.dataset.id];save();render();
    }
  });
  list.addEventListener('change',event=>{
    const control=event.target.closest('[data-raid-action]');
    if(!control||!hasOwn(raid,control.dataset.id))return;
    const entry=raid[control.dataset.id];
    if(control.dataset.raidAction==='done'){
      entry.done=control.checked;
      if(!control.checked&&entry.personal!==true)entry.target=Math.max(1,toCount(entry.target,1));
    }
    if(control.dataset.raidAction==='target'){
      if(entry.personal===true){
        const target=Math.max(1,toCount(control.value,1));
        entry.target=target;
        entry.found=Math.min(target,toCount(entry.found,0));
        entry.done=entry.found>=target;
        control.value=String(target);
      }else{
        const target=Math.max(control.closest('.next-raid-item')?.classList.contains('is-done')?0:1,toCount(control.value,1));
        entry.target=target;control.value=String(target);
      }
    }
    save();render();
  });
  removeDoneButton.addEventListener('click',()=>{
    entries().forEach(([id,entry])=>{if(entry.done)delete raid[id]});
    save();render();
  });
  clearButton.addEventListener('click',()=>{
    if(!entries().length||!window.confirm(copy().clearConfirm))return;
    raid=Object.create(null);save();render();
  });
  closeButton.addEventListener('click',()=>{
    closePostRaid();
    drawer.open=false;
    drawer.scrollIntoView({behavior:'smooth',block:'start'});
    drawer.querySelector(':scope > summary')?.focus({preventScroll:true});
  });
  postRaidButton.addEventListener('click',()=>postRaidPanel.hidden?openPostRaid():closePostRaid());
  postRaidList.addEventListener('click',event=>{
    const step=event.target.closest('[data-found-step]');
    if(!step)return;
    changeFound(step.dataset.id,Number(step.dataset.foundStep)||0);
  });
  postRaidList.addEventListener('change',event=>{
    const input=event.target.closest('[data-found-input]');
    if(!input)return;
    input.value=String(toCount(input.value,0));
  });
  applyFindsButton.addEventListener('click',applyFindings);
  nothingFoundButton.addEventListener('click',()=>{
    setPostStatus(copy().nothingSaved,'success');
    postRaidList.querySelectorAll('[data-found-input]').forEach(input=>{input.value='0'});
    setTimeout(closePostRaid,250);
  });
  cancelPostButton.addEventListener('click',closePostRaid);
  cancelPostTopButton.addEventListener('click',closePostRaid);

  drawer.addEventListener('toggle',()=>{
    updateHeader();
    if(!drawer.open)closePostRaid();
  });
  document.getElementById('deBtn')?.addEventListener('click',()=>setTimeout(()=>{render();decorate();renderPostRaid()},0));
  document.getElementById('enBtn')?.addEventListener('click',()=>setTimeout(()=>{render();decorate();renderPostRaid()},0));
  window.addEventListener('arc-language-change',()=>{render();renderPostRaid()});

  const observer=new MutationObserver(()=>{decorate();render();if(!postRaidPanel.hidden)renderPostRaid()});
  const summaryRoot=document.getElementById('summary');
  const searchRoot=document.getElementById('out');
  if(summaryRoot)observer.observe(summaryRoot,{childList:true,subtree:true});
  if(searchRoot)observer.observe(searchRoot,{childList:true,subtree:true});

  window.addEventListener('raid-goals-completed',()=>{
    try{raid=Object.assign(Object.create(null),JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}'))}catch{return}
    render();decorate();if(!postRaidPanel.hidden)renderPostRaid();
  });

  postRaidButton.setAttribute('aria-controls',postRaidPanel.id);
  postRaidButton.setAttribute('aria-expanded','false');
  render();decorate();renderPostRaid();
})();
