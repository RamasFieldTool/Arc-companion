// Bootstrap My Planning while preserving legacy DOM relationships required by existing modules.
(()=>{
  if(document.getElementById('planningSection'))return;
  const launcher=document.querySelector('#appLauncher .app-grid'),main=document.querySelector('main');
  const goalsSection=document.getElementById('goalsSection'),questDrawer=document.getElementById('questDrawer');
  if(!launcher||!main||!goalsSection||!questDrawer)return;
  const style=document.createElement('link');style.rel='stylesheet';style.href='planning.css?v=v15-bulk-raid-1';document.head.append(style);
  const section=document.createElement('section');section.id='planningSection';section.className='panel launcher-section planning-panel';
  section.innerHTML=`<div class="drawer-body"><div class="planning-tabs" role="tablist"><button id="planningTabMissing" type="button" disabled role="tab" aria-selected="true">Was fehlt mir?</button><button id="planningTabGoals" type="button" disabled role="tab" aria-selected="false">Meine Ziele</button></div><div id="planningStatus" role="status" aria-live="polite"></div><div id="planningMissing" class="planning-list"></div><div id="planningGoals" hidden><div class="planning-categories" role="group" aria-label="Zielbereich"><button type="button" data-goal-category="personal" aria-pressed="true">Sammelziele</button><button type="button" data-goal-category="workshop" aria-pressed="false">Werkstatt</button><button type="button" data-goal-category="quests" aria-pressed="false">Quests</button></div><section id="planningPersonalGroup" class="planning-goal-group"><h3>Persönliche Sammelziele</h3><div class="planning-personal-add"><label class="planning-picker-search"><span data-picker-label>Item suchen</span><input id="planningPersonalSearch" type="search" autocomplete="off"></label><label>Item<select id="planningPersonalItem"></select></label><label>Zielmenge<input id="planningPersonalAmount" type="number" min="1" inputmode="numeric" value="1"></label><button id="planningPersonalAdd" type="button">Hinzufügen</button></div><div id="planningPersonalList" class="planning-personal-list"></div></section></div></div>`;
  main.insertBefore(section,goalsSection);goalsSection.classList.add('planning-integrated-source');questDrawer.classList.add('planning-integrated-source');
  // Keep all legacy launcher buttons in the DOM because older modules cache/query those targets.
  // Only the first planning-related tile is presented to the user; the others become compatibility anchors.
  const oldTargets=['nextRaidDrawer','goalsSection','supplySection','questDrawer'];const oldTiles=oldTargets.map(id=>launcher.querySelector(`[data-app-target="${id}"]`)).filter(Boolean),first=oldTiles[0];
  if(first){const planningTile=first.cloneNode(true);planningTile.dataset.appTarget='planningSection';planningTile.style.setProperty('--tile-color','#ff986a');const b=planningTile.querySelector('b'),s=planningTile.querySelector('small');if(b)b.textContent='Meine Planung';if(s)s.textContent='Ziele · Fehlendes · Funde';first.before(planningTile);oldTiles.forEach(tile=>tile.classList.add('planning-compat-tile'))}
  document.querySelectorAll('.quick-nav a[href="#goalsSection"],.quick-nav a[href="#supplySection"],.quick-nav a[href="#questDrawer"],.quick-nav a[href="#nextRaidDrawer"]').forEach(link=>link.href='#planningSection');
  document.getElementById('nextRaidDrawer')?.classList.add('planning-legacy-hidden');document.getElementById('supplySection')?.classList.add('planning-legacy-hidden');
  // A deep link to the same planning quest view, not a separate tracker.
  const questShortcut=document.createElement('a');
  questShortcut.id='launcherQuestShortcut';
  questShortcut.className='launcher-quest-shortcut';
  questShortcut.href='#planningQuests';
  questShortcut.textContent='Quests';
  questShortcut.setAttribute('aria-controls','questDrawer');
  const utilities=document.querySelector('#appLauncher .launcher-utilities');
  utilities?.prepend(questShortcut);

  let category='personal',questOpened=false,pendingWorkshopGoal=null;
  const isQuestShortcut=()=>location.hash==='#planningQuests';
  function showQuestShortcut(){
    if(!isQuestShortcut()||!window.RFTPlanningUI)return;
    document.getElementById('planningTabGoals')?.click();
    const button=section.querySelector('[data-goal-category="quests"]');
    button?.click();
    questDrawer.querySelector('[data-filter="all"]')?.click();
    button?.focus({preventScroll:true});
  }
  function applyWorkshopTarget(){
    if(!pendingWorkshopGoal||!window.RFTPlanningUI||location.hash!=='#planningSection')return;
    const station=[...goalsSection.querySelectorAll('.goal-station')].find(node=>node.dataset.goalId===pendingWorkshopGoal);
    if(!station)return;
    document.getElementById('planningTabGoals').click();
    section.querySelector('[data-goal-category=workshop]').click();
    station.open=true;const summary=station.querySelector('summary');summary?.focus({preventScroll:true});summary?.scrollIntoView({block:'start'});pendingWorkshopGoal=null;
  }
  new MutationObserver(()=>{if(pendingWorkshopGoal)requestAnimationFrame(applyWorkshopTarget)}).observe(goalsSection,{childList:true,subtree:true});
  const setIntegratedVisible=visible=>{goalsSection.classList.toggle('planning-integrated-visible',visible&&category==='workshop');questDrawer.classList.toggle('planning-integrated-visible',visible&&category==='quests');document.getElementById('planningPersonalGroup').hidden=category!=='personal';if(visible){goalsSection.open=true;questDrawer.open=true;if(category==='quests'&&!questOpened){questDrawer.querySelector('[data-filter="active"]')?.click();questOpened=true}}};
  section.querySelectorAll('[data-goal-category]').forEach(button=>button.addEventListener('click',()=>{category=button.dataset.goalCategory;section.querySelectorAll('[data-goal-category]').forEach(other=>other.setAttribute('aria-pressed',String(other===button)));setIntegratedVisible(true)}));
  const openPlanning=()=>{document.body.classList.add('planning-open');document.querySelectorAll('main>.launcher-section').forEach(el=>el.classList.toggle('launcher-active',el===section));section.classList.add('launcher-active');document.body.classList.add('view-open');window.scrollTo(0,0);const title=document.getElementById('detailTitle'),detail=document.getElementById('detailStatus');if(title)title.textContent='Meine Planung';if(detail)detail.textContent='Ziele · Fehlendes · Funde';if(isQuestShortcut())showQuestShortcut();else document.getElementById('planningTabMissing')?.click();window.RFTPlanningUI?.syncLabels();if(pendingWorkshopGoal)requestAnimationFrame(applyWorkshopTarget)};
  launcher.addEventListener('click',event=>{const tile=event.target.closest('[data-app-target="planningSection"]');if(!tile)return;event.stopImmediatePropagation();if(location.hash!=='#planningSection')location.hash='planningSection';openPlanning()},true);
  document.querySelector('.quick-nav')?.addEventListener('click',event=>{const link=event.target.closest('a[href="#planningSection"]');if(!link)return;event.preventDefault();location.hash='planningSection';openPlanning()});
  document.getElementById('appBack')?.addEventListener('click',()=>{section.classList.remove('launcher-active');document.body.classList.remove('planning-open');setIntegratedVisible(false);if(isQuestShortcut())window.addEventListener('hashchange',()=>questShortcut.focus({preventScroll:true}),{once:true})},true);
  window.addEventListener('hashchange',()=>{if(location.hash==='#planningSection'||isQuestShortcut())openPlanning();else{section.classList.remove('launcher-active');document.body.classList.remove('planning-open');setIntegratedVisible(false)}});
  window.RFTPlanningIntegratedSources={setVisible:setIntegratedVisible,openWorkshopGoal(id){pendingWorkshopGoal=id;if(location.hash==='#planningSection')openPlanning();else location.hash='planningSection'}};window.dispatchEvent(new Event('rft-planning-navigation-ready'));
  const core=document.createElement('script');core.src='planning-core.js?v=v16-muse-followup-1';core.onload=()=>{const ui=document.createElement('script');ui.src='planning-ui.js?v=quests-shortcut-1';ui.onload=()=>{for(const id of ['planningTabMissing','planningTabGoals'])document.getElementById(id).disabled=false;const raid=document.createElement('script');raid.src='planning-raid.js?v=raid-find-empty-state-1';document.body.append(raid);showQuestShortcut();if(pendingWorkshopGoal)requestAnimationFrame(applyWorkshopTarget)};document.body.append(ui)};document.body.append(core);
  if(location.hash==='#planningSection'||isQuestShortcut())openPlanning();
})();
