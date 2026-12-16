// V15.00.00 – persistent catalog-source and cache-age status.
const APP_VERSION='16.00.00';
const STATUS_COPY={
  de:{
    loading:'DATEN // LADEN…',live:'DATEN // LIVE',cached:'DATEN // MAHCKS-CACHE',snapshot:'DATEN // SNAPSHOT',github:'DATEN // GITHUB',fallback:'DATEN // BASISDATEN',partial:'DATEN // TEILWEISE',error:'DATEN // FEHLER',
    loadingTitle:'Aktuelle Daten werden geladen',liveTitle:'Mahcks-Katalog erfolgreich geprüft',cachedTitle:'Gespeicherter Mahcks-Katalog; zuletzt geprüft am',fallbackTitle:'Lokaler Basisdatensatz aktiv',
    partialTitle:'Daten nur teilweise verfügbar',errorTitle:'Daten konnten nicht geladen werden',
    fallbackBody:'Der vollständige Live-Katalog ist gerade nicht erreichbar. Suche und Ziele funktionieren mit dem lokalen Basisdatensatz weiter. Dieser kann weniger vollständig oder aktuell sein.',
    snapshotTitle:'Ramas-Katalog-Snapshot aktiv',snapshotBody:'Der geprüfte Ramas-Katalog-Snapshot ist aktiv. Er stammt aus der RaidTheory-Datenquelle und ist kein bestätigter Mahcks-Live-Abruf.',
    githubTitle:'RaidTheory-GitHub-Katalog aktiv',githubBody:'Der Katalog wurde direkt aus dem öffentlichen RaidTheory-GitHub-Katalog geladen. Das ist kein bestätigter Mahcks-Live-Abruf.',
    partialBody:'Katalog oder Questdaten sind nur teilweise verfügbar. Fehlende Daten können fehlen oder aus einem lokalen Snapshot stammen, der nicht im Spiel bestätigt ist.'
  },
  en:{
    loading:'DATA // LOADING…',live:'DATA // LIVE',cached:'DATA // MAHCKS CACHE',snapshot:'DATA // SNAPSHOT',github:'DATA // GITHUB',fallback:'DATA // BASE DATA',partial:'DATA // PARTIAL',error:'DATA // ERROR',
    loadingTitle:'Current data is loading',liveTitle:'Mahcks catalog checked successfully',cachedTitle:'Cached Mahcks catalog; last checked',fallbackTitle:'Local base dataset active',
    partialTitle:'Data is only partially available',errorTitle:'Data could not be loaded',
    fallbackBody:'The full live catalog is currently unavailable. Search and goals continue with the local base dataset, which may be less complete or current.',
    snapshotTitle:'Ramas catalog snapshot active',snapshotBody:'The validated Ramas catalog snapshot is active. It comes from the RaidTheory data source and is not a confirmed Mahcks live response.',
    githubTitle:'RaidTheory GitHub catalog active',githubBody:'The catalog was loaded directly from the public RaidTheory GitHub catalog. This is not a confirmed Mahcks live response.',
    partialBody:'The catalog or quest data is only partially available. Missing data may be unavailable or may come from a local snapshot that is not confirmed in-game.'
  },
  fr:{
    loading:'DONNÉES // CHARGEMENT…',live:'DONNÉES // À JOUR',cached:'DONNÉES // CACHE MAHCKS',snapshot:'DONNÉES // SNAPSHOT',github:'DONNÉES // GITHUB',fallback:'DONNÉES // BASE LOCALE',partial:'DONNÉES // PARTIELLES',error:'DONNÉES // ERREUR',
    loadingTitle:'Chargement des données actuelles',liveTitle:'Catalogue Mahcks vérifié',cachedTitle:'Catalogue Mahcks en cache ; dernière vérification le',fallbackTitle:'Données locales de base actives',
    partialTitle:'Données disponibles partiellement',errorTitle:'Impossible de charger les données',
    fallbackBody:'Le catalogue complet en direct est indisponible. La recherche et les objectifs continuent avec les données locales de base, qui peuvent être moins complètes ou moins récentes.',
    snapshotTitle:'Snapshot du catalogue Ramas actif',snapshotBody:'Le snapshot validé du catalogue Ramas est actif. Il provient de RaidTheory et ne constitue pas une réponse Mahcks en direct confirmée.',
    githubTitle:'Catalogue GitHub RaidTheory actif',githubBody:'Le catalogue a été chargé depuis le dépôt public GitHub de RaidTheory. Il ne s’agit pas d’une réponse Mahcks en direct confirmée.',
    partialBody:'Le catalogue ou les quêtes ne sont disponibles que partiellement. Les données manquantes peuvent provenir d’un snapshot local non confirmé en jeu.'
  },
  es:{
    loading:'DATOS // CARGANDO…',live:'DATOS // ACTUALIZADOS',cached:'DATOS // CACHÉ MAHCKS',snapshot:'DATOS // SNAPSHOT',github:'DATOS // GITHUB',fallback:'DATOS // BASE LOCAL',partial:'DATOS // PARCIALES',error:'DATOS // ERROR',
    loadingTitle:'Cargando datos actuales',liveTitle:'Catálogo Mahcks comprobado',cachedTitle:'Catálogo Mahcks en caché; última comprobación',fallbackTitle:'Datos locales básicos activos',
    partialTitle:'Los datos solo están disponibles parcialmente',errorTitle:'No se pudieron cargar los datos',
    fallbackBody:'El catálogo completo no está disponible. La búsqueda y los objetivos continúan con los datos locales básicos, que pueden ser menos completos o actuales.',
    snapshotTitle:'Snapshot del catálogo Ramas activo',snapshotBody:'Está activo el snapshot validado del catálogo Ramas. Procede de RaidTheory y no es una respuesta Mahcks en directo confirmada.',
    githubTitle:'Catálogo GitHub de RaidTheory activo',githubBody:'El catálogo se cargó directamente desde el GitHub público de RaidTheory. No es una respuesta Mahcks en directo confirmada.',
    partialBody:'El catálogo o las misiones solo están disponibles parcialmente. Los datos que faltan pueden proceder de un snapshot local no confirmado en el juego.'
  },
  it:{
    loading:'DATI // CARICAMENTO…',live:'DATI // AGGIORNATI',cached:'DATI // CACHE MAHCKS',snapshot:'DATI // SNAPSHOT',github:'DATI // GITHUB',fallback:'DATI // DATI DI BASE',partial:'DATI // PARZIALI',error:'DATI // ERRORE',
    loadingTitle:'Caricamento dati aggiornati',liveTitle:'Catalogo Mahcks verificato',cachedTitle:'Catalogo Mahcks in cache; ultimo controllo il',fallbackTitle:'Dati locali di base attivi',
    partialTitle:'Dati disponibili solo in parte',errorTitle:'Impossibile caricare i dati',
    fallbackBody:'Il catalogo completo non è disponibile. Ricerca e obiettivi continuano con i dati locali di base, che potrebbero essere meno completi o aggiornati.',
    snapshotTitle:'Snapshot del catalogo Ramas attivo',snapshotBody:'È attivo lo snapshot convalidato del catalogo Ramas. Proviene da RaidTheory e non è una risposta Mahcks live confermata.',
    githubTitle:'Catalogo GitHub RaidTheory attivo',githubBody:'Il catalogo è stato caricato direttamente dal GitHub pubblico di RaidTheory. Non è una risposta Mahcks live confermata.',
    partialBody:'Il catalogo o i dati delle missioni sono disponibili solo in parte. I dati mancanti potrebbero non essere disponibili oppure potrebbero provenire da uno snapshot locale non confermato nel gioco.'
  }
};
function statusLanguage(){
  try{
    const ui=localStorage.getItem('arcUiLanguage');
    if(Object.prototype.hasOwnProperty.call(STATUS_COPY,ui))return ui;
  }catch{}
  return lang==='en'?'en':'de';
}
function statusCopy(){return STATUS_COPY[statusLanguage()]||STATUS_COPY.en}

const HOME_LABEL_COPY={de:'Zur Startseite',en:'Home',fr:'Accueil',es:'Inicio'};
function updateHomeLogoAccessibility(){
  const logo=document.querySelector('.official-app-logo');
  if(!logo)return;
  const label=HOME_LABEL_COPY[statusLanguage()]||HOME_LABEL_COPY.en;
  logo.setAttribute('aria-label',label);
  logo.setAttribute('title',label);
}
function goHomeFromLogo(){
  const expanded=document.getElementById('spawnMapStage');
  if(expanded?.classList.contains('is-expanded'))document.getElementById('spawnCloseExpanded')?.click();
  document.querySelectorAll('main details[open], .nav-more[open]').forEach(details=>{details.open=false});
  const back=document.getElementById('appBack');
  if(back)back.click();
  else{
    location.hash='home';
    document.body.classList.remove('view-open');
    document.querySelectorAll('.launcher-section.launcher-active').forEach(section=>section.classList.remove('launcher-active'));
  }
  window.scrollTo(0,0);
}
function installLogoHomeButton(){
  const logo=document.querySelector('.official-app-logo');
  if(!logo||logo.dataset.homeButton==='true')return;
  logo.dataset.homeButton='true';
  logo.setAttribute('role','button');
  logo.setAttribute('tabindex','0');
  updateHomeLogoAccessibility();
  logo.addEventListener('click',goHomeFromLogo);
  logo.addEventListener('keydown',event=>{
    if(event.key!=='Enter'&&event.key!==' ')return;
    event.preventDefault();
    goHomeFromLogo();
  });
  if(!document.getElementById('logo-home-v13019-style')){
    const style=document.createElement('style');
    style.id='logo-home-v13019-style';
    style.textContent=`
      .official-app-logo[data-home-button="true"]{cursor:pointer;touch-action:manipulation;border-radius:16px}
      .official-app-logo[data-home-button="true"]:focus-visible{outline:3px solid var(--orange,#ff814f)!important;outline-offset:4px}
      body.palette-enabled.view-open .masthead{display:flex!important;padding:0 0 10px!important;min-height:52px!important}
      body.palette-enabled.view-open .masthead .brand-title,body.palette-enabled.view-open .masthead .headtools{display:none!important}
      body.palette-enabled.view-open .masthead-brand{display:flex!important;gap:0!important}
      body.palette-enabled.view-open .official-app-logo{width:48px!important;height:48px!important;max-width:48px!important;margin:0!important}
      body.map-expanded .masthead{position:fixed!important;top:max(8px,env(safe-area-inset-top));left:max(8px,env(safe-area-inset-left));z-index:10001!important;width:48px!important;height:48px!important;padding:0!important;margin:0!important;display:block!important}
      body.map-expanded .masthead-brand{display:block!important;width:48px!important;height:48px!important}
      body.map-expanded .masthead .brand-title,body.map-expanded .masthead .headtools{display:none!important}
      body.map-expanded .official-app-logo{width:48px!important;height:48px!important;max-width:48px!important;background:var(--ui-panel,#090909);box-shadow:0 2px 12px #0008!important}
      body.map-expanded .spawn-map-stage-head{padding-left:64px!important}
    `;
    document.head.appendChild(style);
  }
}
installLogoHomeButton();

function currentDataState(){
  const catalogReady=Array.isArray(items)&&items.length>0;
  const catalogStatus=document.getElementById('status');
  const catalogFailed=!catalogReady&&catalogStatus?.classList.contains('load-error');
  if(catalogFailed)return 'error';
  if(!catalogReady)return 'loading';

  const questsReady=Array.isArray(quests)&&quests.length>0;
  const questsSettled=questsReady||questLoadError===true;
  if(!questsSettled)return 'loading';
  if(usingFallback||window.__arcCatalogMeta?.source==='local-fallback')return 'fallback';
  if(questLoadState==='snapshot'||questLoadState==='partial')return 'partial';
  if(window.__arcCatalogMeta?.partial===true)return 'partial';
  if(window.__arcCatalogMeta?.source==='snapshot')return 'snapshot';
  if(window.__arcCatalogMeta?.source==='github')return 'github';
  if(questLoadError)return 'partial';
  if(window.__arcCatalogMeta?.source==='mahcks'&&window.__arcCatalogMeta?.cached===true)return 'cached';
  return window.__arcCatalogMeta?.source==='mahcks'?'live':'partial';
}
function ensurePersistentDataStatus(){
  let dock=document.getElementById('dataStatusDock');
  if(dock)return dock;
  const main=document.querySelector('main');
  if(!main)return null;
  dock=document.createElement('div');
  dock.id='dataStatusDock';
  dock.className='data-status-dock';
  dock.setAttribute('role','status');
  dock.setAttribute('aria-live','polite');
  dock.innerHTML=`<span id="dataStatusPersistent" class="data-status loading">DATA // LOADING…</span><span class="version" data-app-version>V${APP_VERSION}</span>`;
  const header=document.querySelector('.masthead');
  if(header?.parentNode===main)header.insertAdjacentElement('afterend',dock);
  else main.prepend(dock);
  return dock;
}
function updateStatusElement(el,state,c){
  if(!el)return;
  const labels={loading:c.loading,live:c.live,cached:c.cached,snapshot:c.snapshot,github:c.github,fallback:c.fallback,partial:c.partial,error:c.error};
  const checkedAt=window.__arcCatalogMeta?.checkedAt;
  const checkedDate=checkedAt&&Number.isFinite(Date.parse(checkedAt))?new Date(checkedAt).toLocaleDateString():'';
  const titles={loading:c.loadingTitle,live:c.liveTitle,cached:checkedDate?`${c.cachedTitle} ${checkedDate}`:c.cachedTitle,snapshot:c.snapshotTitle,github:c.githubTitle,fallback:c.fallbackTitle,partial:c.partialTitle,error:c.errorTitle};
  if(el.textContent!==labels[state])el.textContent=labels[state];
  if(el.dataset.state!==state)el.dataset.state=state;
  el.classList.toggle('fallback',state==='fallback');
  el.classList.toggle('cached',state==='cached');
  el.classList.toggle('snapshot',state==='snapshot');
  el.classList.toggle('github',state==='github');
  el.classList.toggle('loading',state==='loading');
  el.classList.toggle('partial',state==='partial');
  el.classList.toggle('error',state==='error');
  if(el.title!==titles[state])el.title=titles[state];
}
const CATALOG_SEARCH_COPY={
  de:['Quelle','Datenstand','Geprüft','Erneut laden','Wird geprüft …','Keine Treffer können an den Basisdaten liegen.','Katalogquelle wird geladen …','Stand unbekannt','Katalog nicht verfügbar','Prüfung fehlgeschlagen. Die bisherigen Daten bleiben verfügbar.'],
  en:['Source','Data date','Checked','Retry catalog','Checking …','Base data can be missing items.','Loading catalog source …','Date unknown','Catalog unavailable','Check failed. The previous data remains available.'],
  fr:['Source','Date des données','Vérifié','Recharger le catalogue','Vérification …','Des objets peuvent manquer dans les données de base.','Chargement de la source …','Date inconnue','Catalogue indisponible','Échec de la vérification. Les données précédentes restent disponibles.'],
  es:['Fuente','Fecha de los datos','Comprobado','Recargar catálogo','Comprobando …','Es posible que falten objetos en los datos básicos.','Cargando la fuente …','Fecha desconocida','Catálogo no disponible','La comprobación falló. Los datos anteriores siguen disponibles.'],
  it:['Fonte','Data dei dati','Verificato','Ricarica catalogo','Verifica …','Alcuni oggetti possono mancare dai dati di base.','Caricamento della fonte …','Data sconosciuta','Catalogo non disponibile','Verifica non riuscita. I dati precedenti restano disponibili.']
};
function renderSearchCatalogStatus(c){
  let panel=document.getElementById('searchCatalogStatus');
  if(!panel){
    const notice=document.getElementById('fallbackNotice');
    if(!notice)return;
    panel=document.createElement('div');
    panel.id='searchCatalogStatus';
    panel.style.cssText='display:flex;flex-wrap:wrap;align-items:center;gap:.35rem .6rem;margin:.55rem 0';
    panel.innerHTML='<small role="status" aria-live="polite"></small><button type="button" id="retrySearchCatalog" hidden></button>';
    notice.insertAdjacentElement('afterend',panel);
    panel.querySelector('button').addEventListener('click',()=>void window.RFTCatalogRefresh?.());
  }
  const locale=statusLanguage();
  const [sourceLabel,dataDateLabel,checkedLabel,retry,busy,baseHint,loading,unknownDate,unavailable,failedCheck]=CATALOG_SEARCH_COPY[locale]||CATALOG_SEARCH_COPY.en;
  const meta=window.__arcCatalogMeta||{};
  const format=value=>Number.isFinite(Date.parse(value))?new Date(value).toLocaleDateString(locale,{timeZone:'UTC'}):'';
  const sourceNames={mahcks:'Mahcks',snapshot:c.snapshotTitle,github:c.githubTitle,'github-partial':'RaidTheory GitHub','local-fallback':c.fallbackTitle};
  const dataDate=format(meta.generatedAt),checked=format(meta.checkedAt);
  const isBase=meta.source==='local-fallback'||meta.partial===true;
  const stale=Number.isFinite(Date.parse(meta.generatedAt))&&Date.now()-Date.parse(meta.generatedAt)>7*86400000;
  const staleHint=({de:'Datenstand älter als 7 Tage',en:'Data older than 7 days',fr:'Données de plus de 7 jours',es:'Datos de hace más de 7 días',it:'Dati di oltre 7 giorni'})[locale];
  const rebuilding=Boolean(window.RFTCatalogUpdating);
  const failed=!sourceNames[meta.source]&&!window.RFTCatalogBooting;
  const sourceLine=sourceNames[meta.source]?`${sourceLabel}: ${sourceNames[meta.source]} · ${dataDate?`${dataDateLabel}: ${dataDate}`:unknownDate}${checked?` · ${checkedLabel}: ${checked}`:''}${isBase?` · ${baseHint}`:''}`:failed?unavailable:loading;
  const line=panel.querySelector('small');
  const detail=window.RFTCatalogRefreshFailed&&sourceNames[meta.source]?`${sourceLine} · ${failedCheck}`:sourceLine;
  const displayed=stale&&staleHint?`${detail} · ${staleHint}`:detail;
  if(line.textContent!==displayed)line.textContent=displayed;
  const button=panel.querySelector('button');
  if(button.textContent!==(rebuilding?busy:retry))button.textContent=rebuilding?busy:retry;
  button.disabled=rebuilding||Boolean(window.RFTCatalogBooting);
  button.hidden=!(meta.source&&meta.source!=='loading'&&meta.source!=='mahcks')&&!failed&&!rebuilding;
}
function renderDataStatus(){
  const dock=ensurePersistentDataStatus();
  const headerStatus=document.getElementById('dataStatus');
  const persistentStatus=dock?.querySelector('#dataStatusPersistent');
  const notice=document.getElementById('fallbackNotice');
  const c=statusCopy();
  const state=currentDataState();

  updateStatusElement(headerStatus,state,c);
  updateStatusElement(persistentStatus,state,c);
  updateHomeLogoAccessibility();
  renderSearchCatalogStatus(c);

  if(notice){
    notice.hidden=!['fallback','snapshot','github','partial'].includes(state);
    const nextHtml=state==='fallback'?`<b>${c.fallbackTitle}</b><span>${c.fallbackBody}</span>`:state==='snapshot'?`<b>${c.snapshotTitle}</b><span>${c.snapshotBody}</span>`:state==='github'?`<b>${c.githubTitle}</b><span>${c.githubBody}</span>`:state==='partial'?`<b>${c.partialTitle}</b><span>${c.partialBody}</span>`:'';
    if(nextHtml&&notice.innerHTML!==nextHtml)notice.innerHTML=nextHtml;
  }
  document.querySelectorAll('[data-app-version]').forEach(node=>{const next=`V${APP_VERSION}`;if(node.textContent!==next)node.textContent=next});
  return state;
}

const baseApplyLanguageV2117=applyLanguage;
applyLanguage=function(){
  baseApplyLanguageV2117();
  renderDataStatus();
};

let dataStatusPollCount=0;
const dataStatusPoll=setInterval(()=>{
  dataStatusPollCount++;
  const state=renderDataStatus();
  if(state!=='loading'||dataStatusPollCount>=160)clearInterval(dataStatusPoll);
},250);
renderDataStatus();

// FR/ES uses an overlay that re-applies translated launcher labels whenever dynamic
// content changes. Native textContent/innerHTML setters rebuild child nodes even when
// the requested value is already identical, which in turn re-triggers the overlay's
// MutationObserver. On phones this presents as constant launcher tile flicker.
// Make only the known overlay-owned writes idempotent; all other DOM writes keep native
// browser behaviour.
(function installIdempotentI18nDomWrites(){
  if(window.__arcI18nIdempotentDomWrites)return;
  const textDescriptor=Object.getOwnPropertyDescriptor(Node.prototype,'textContent');
  const htmlDescriptor=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');
  if(!textDescriptor?.get||!textDescriptor?.set||!htmlDescriptor?.get||!htmlDescriptor?.set)return;
  window.__arcI18nIdempotentDomWrites=true;

  const nativeTextGet=textDescriptor.get;
  const nativeTextSet=textDescriptor.set;
  const nativeHtmlGet=htmlDescriptor.get;
  const nativeHtmlSet=htmlDescriptor.set;

  Object.defineProperty(Node.prototype,'textContent',{
    configurable:textDescriptor.configurable,
    enumerable:textDescriptor.enumerable,
    get:nativeTextGet,
    set(value){
      if(this?.nodeType===Node.ELEMENT_NODE){
        const element=this;
        const inLauncher=typeof element.closest==='function'&&Boolean(element.closest('#appLauncher'));
        const inTranslatedSelect=element.tagName==='OPTION'&&(element.parentElement?.id==='liveEventsRegion'||element.parentElement?.id==='liveEventsLead');
        if((inLauncher||inTranslatedSelect)&&nativeTextGet.call(element)===String(value))return;
      }
      return nativeTextSet.call(this,value);
    }
  });

  Object.defineProperty(Element.prototype,'innerHTML',{
    configurable:htmlDescriptor.configurable,
    enumerable:htmlDescriptor.enumerable,
    get:nativeHtmlGet,
    set(value){
      if(this?.id==='arcLanguageButton'&&nativeHtmlGet.call(this)===String(value))return;
      return nativeHtmlSet.call(this,value);
    }
  });
})();

// The launcher shipped before FR/ES and has its own MutationObserver. Whenever one of
// the tile summary/status nodes changes, that legacy observer rewrites every launcher
// tile from the DE/EN engine. In FR/ES the i18n layer then rewrites those labels again.
// Keep the bridge installed until DOMContentLoaded so the parser-end inline launcher
// observer is definitely constructed through this wrapper. Restore the native observer
// before the later FR/ES overlay installs its own body observer.
(function installLegacyLauncherObserverBridge(){
  const NativeMutationObserver=window.MutationObserver;
  if(!NativeMutationObserver||window.__arcLegacyLauncherObserverBridge)return;
  window.__arcLegacyLauncherObserverBridge=true;
  const launcherStatusIds=new Set(['nextRaidSummary','liveEventsSummary','goalSummary','supplyDrawerSummary','itemsDrawerSummary','questSummary','blueprintSummary']);

  class ArcMutationObserverBridge{
    constructor(callback){
      this._launcherTargets=new Set();
      this._native=new NativeMutationObserver(records=>{
        let ui='';
        try{ui=localStorage.getItem('arcUiLanguage')||''}catch{}
        if(this._launcherTargets.size>=3&&(ui==='fr'||ui==='es'||ui==='it')){
          window.dispatchEvent(new Event('arc-launcher-status-dirty'));
          return;
        }
        callback(records,this);
      });
    }
    observe(target,options){
      if(target?.id&&launcherStatusIds.has(target.id))this._launcherTargets.add(target.id);
      return this._native.observe(target,options);
    }
    disconnect(){return this._native.disconnect()}
    takeRecords(){return this._native.takeRecords()}
  }

  window.MutationObserver=ArcMutationObserverBridge;
  const restoreNative=()=>{
    if(window.MutationObserver===ArcMutationObserverBridge)window.MutationObserver=NativeMutationObserver;
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',restoreNative,{once:true});
  else setTimeout(restoreNative,0);
})();

function loadI18nV13017(){
  if(document.querySelector('script[data-arc-i18n-v13017]'))return;
  const script=document.createElement('script');
  script.src='i18n-v13017.js?v=audit-language-20261205-1';
  script.dataset.arcI18nV13017='';
  script.async=false;
  document.body.append(script);
}
if(document.readyState==='complete')setTimeout(loadI18nV13017,0);
else window.addEventListener('load',loadI18nV13017,{once:true});
