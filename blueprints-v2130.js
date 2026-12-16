(()=>{
  const KEY='arc_blueprints_learned_v1';
  let data=[],filter='all';
  const learned=new Set();
  try{
    const raw=localStorage.getItem(KEY);
    const saved=JSON.parse(raw||'[]');
    if(!Array.isArray(saved)||saved.some(id=>typeof id!=='string'))throw new Error('Invalid blueprint progress');
    saved.forEach(id=>learned.add(id));
  }catch(error){
    try{const raw=localStorage.getItem(KEY);if(raw!==null&&localStorage.getItem(KEY+'.recovery')===null)localStorage.setItem(KEY+'.recovery',raw)}catch{}
    console.warn('Unable to read blueprint progress',error);
  }
  const $=id=>document.getElementById(id);
  const lang=()=>localStorage.getItem('arcUiLanguage')||localStorage.getItem('arcLang')||'en';

  // Only fields independently corroborated outside the community spawn table
  // are allowed to show the stronger CONFIRMED badge.
  const MAJOR_POOL=new Set(['bobcat','dolabra','equalizer','jupiter','tempest','vulcano']);
  const MAJOR_CONDITION={de:'Jede grosse Kartenbedingung',en:'Any major map condition',fr:'Toute condition majeure',es:'Cualquier condición principal del mapa',it:'Qualsiasi condizione principale della mappa'};
  const CONFIRMED_FIELDS={
    'burletta':new Set(['quest','scavengable']),
    'hullcracker':new Set(['quest']),
    'lure-grenade':new Set(['quest']),
    'trigger-nade':new Set(['quest','scavengable']),
    'vita-spray':new Set(['quest'])
  };

  const T={
    de:{title:'BAUPLÄNE',all:'ALLE',learned:'GELERNT',missing:'FEHLT',plan:'Bauplan',learnedWord:'gelernt',missingWord:'fehlen',shown:'angezeigt',saved:'Fortschritt wird auf diesem Gerät gespeichert',none:'Keine Treffer.',load:'Bauplan-Daten konnten nicht geladen werden.',show:'ANZEIGEN',hide:'SCHLIESSEN',intro:'Markiere die Baupläne, die du bereits gelernt hast. So siehst du sofort, welche dir noch fehlen.',searchPlaceholder:'Bauplan suchen …',beta:'COMMUNITY BETA // Datenbestand wird vor Veröffentlichung weiter abgeglichen.',info:'INFO / FUNDORT',map:'Karte',condition:'Bedingung',container:'Container',quest:'Quest',trials:'Trials',scavengable:'Plünderbar',unknown:'Nicht bestätigt',yes:'Ja',no:'Nein',community:'COMMUNITY-DATEN',confirmed:'BESTÄTIGT',trialRandom:'Trial-Belohnungen können zufällig sein; dieser Blueprint ist dadurch nicht garantiert.',lootWarning:'Fundortangaben aus Community-Quellen sind keine garantierten Spawnpunkte.',sourceNote:'BESTÄTIGT wird nur für unabhängig belegte Einzelangaben verwendet; alle übrigen nichtleeren Angaben bleiben Community-Daten.',reset:'RESET',resetConfirm:'Wirklich alle als gelernt markierten Baupläne wieder auf ungelernt setzen? Andere App-Daten werden nicht verändert.'},
    en:{title:'BLUEPRINTS',all:'ALL',learned:'LEARNED',missing:'MISSING',plan:'Blueprint',learnedWord:'learned',missingWord:'missing',shown:'shown',saved:'Progress is saved on this device',none:'No results.',load:'Blueprint data could not be loaded.',show:'SHOW',hide:'CLOSE',intro:'Mark the blueprints you have already learned so you can immediately see which ones are still missing.',searchPlaceholder:'Search blueprints …',beta:'COMMUNITY BETA // Dataset is still being cross-checked before release.',info:'INFO / LOCATION',map:'Map',condition:'Condition',container:'Container',quest:'Quest',trials:'Trials',scavengable:'Scavengable',unknown:'Not confirmed',yes:'Yes',no:'No',community:'COMMUNITY DATA',confirmed:'CONFIRMED',trialRandom:'Trial rewards can be random; this blueprint is not guaranteed.',lootWarning:'Location data from community sources is not a guaranteed spawn.',sourceNote:'CONFIRMED is reserved for independently corroborated individual fields; all other non-empty values remain community data.',reset:'RESET',resetConfirm:'Reset all blueprints marked as learned back to unlearned? No other app data will be changed.'}
  };

  T.fr={"title": "PLANS", "all": "TOUS", "learned": "APPRIS", "missing": "MANQUANTS", "plan": "Plan", "learnedWord": "appris", "missingWord": "manquants", "shown": "affichés", "saved": "Progression enregistrée sur cet appareil", "none": "Aucun résultat.", "load": "Impossible de charger les plans.", "show": "AFFICHER", "hide": "FERMER", "intro": "Marquez les plans déjà appris pour voir ceux qui manquent.", "searchPlaceholder": "Rechercher un plan …", "beta": "BÊTA COMMUNAUTAIRE // Données encore en cours de vérification.", "info": "INFO / LIEU", "map": "Carte", "condition": "Condition", "container": "Conteneur", "quest": "Quête", "trials": "Épreuves", "scavengable": "Récupérable", "unknown": "Non confirmé", "yes": "Oui", "no": "Non", "community": "DONNÉES COMMUNAUTAIRES", "confirmed": "CONFIRMÉ", "trialRandom": "Les récompenses des épreuves peuvent être aléatoires ; ce plan n’est pas garanti.", "lootWarning": "Les lieux communautaires ne garantissent pas un butin.", "sourceNote": "CONFIRMÉ désigne uniquement les champs corroborés indépendamment ; les autres restent des données communautaires.", "reset": "RÉINITIALISER", "resetConfirm": "Réinitialiser tous les plans appris ? Les autres données restent inchangées."};
  T.es={"title": "PLANOS", "all": "TODOS", "learned": "APRENDIDOS", "missing": "FALTAN", "plan": "Plano", "learnedWord": "aprendidos", "missingWord": "faltan", "shown": "mostrados", "saved": "Progreso guardado en este dispositivo", "none": "Sin resultados.", "load": "No se pudieron cargar los planos.", "show": "MOSTRAR", "hide": "CERRAR", "intro": "Marca los planos ya aprendidos para ver cuáles faltan.", "searchPlaceholder": "Buscar plano …", "beta": "BETA COMUNITARIA // Datos aún en proceso de comprobación.", "info": "INFO / UBICACIÓN", "map": "Mapa", "condition": "Condición", "container": "Contenedor", "quest": "Misión", "trials": "Pruebas", "scavengable": "Saqueable", "unknown": "Sin confirmar", "yes": "Sí", "no": "No", "community": "DATOS COMUNITARIOS", "confirmed": "CONFIRMADO", "trialRandom": "Las recompensas de las pruebas pueden ser aleatorias; este plano no está garantizado.", "lootWarning": "Las ubicaciones comunitarias no garantizan botín.", "sourceNote": "CONFIRMADO se reserva para campos corroborados de forma independiente; los demás siguen siendo datos comunitarios.", "reset": "RESTABLECER", "resetConfirm": "¿Restablecer todos los planos aprendidos? Los demás datos no cambiarán."};
  T.it={"title": "PROGETTI", "all": "TUTTI", "learned": "APPRESI", "missing": "MANCANTI", "plan": "Progetto", "learnedWord": "appresi", "missingWord": "mancanti", "shown": "mostrati", "saved": "Progressi salvati su questo dispositivo", "none": "Nessun risultato.", "load": "Impossibile caricare i progetti.", "show": "MOSTRA", "hide": "CHIUDI", "intro": "Segna i progetti già appresi per vedere quelli mancanti.", "searchPlaceholder": "Cerca progetto …", "beta": "BETA COMMUNITY // Dati ancora in fase di verifica.", "info": "INFO / LUOGO", "map": "Mappa", "condition": "Condizione", "container": "Contenitore", "quest": "Missione", "trials": "Prove", "scavengable": "Saccheggiabile", "unknown": "Non confermato", "yes": "Sì", "no": "No", "community": "DATI COMMUNITY", "confirmed": "CONFERMATO", "trialRandom": "Le ricompense delle prove possono essere casuali; questo progetto non è garantito.", "lootWarning": "I luoghi indicati dalla community non garantiscono ritrovamenti.", "sourceNote": "CONFERMATO indica solo i campi corroborati indipendentemente; gli altri restano dati della community.", "reset": "REIMPOSTA", "resetConfirm": "Reimpostare tutti i progetti appresi? Gli altri dati non cambiano."};

  const tr=k=>(T[lang()]||T.en)[k];
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function save(){localStorage.setItem(KEY,JSON.stringify([...learned]));}
  function catalogId(x){return x.id==='aphelion-rifle'?'aphelion_blueprint':x.id.replaceAll('-','_')+'_blueprint';}
  function primary(x){const source=typeof itemById==='function'?itemById(catalogId(x)):null;return x['name_'+lang()]||source?.name?.[lang()]||x.name_en||x.name_de||x.name||x.id;}
  function secondary(x){return tr('plan');}
  function value(z,k){if(k==='condition'&&z==='Any major map condition')return MAJOR_CONDITION[lang()]||MAJOR_CONDITION.en;if(z===true)return tr('yes');if(z===false)return tr('no');return z===null||z===undefined?tr('unknown'):(window.RFTDataLabels?.value(z,k)||z);}

  function ensureReset(){
    const drawer=$('blueprintDrawer');
    if(!drawer)return;
    let b=$('blueprintReset');
    if(!b){
      const host=drawer.querySelector('.blueprint-toolbar');
      if(!host)return;
      b=document.createElement('button');
      b.id='blueprintReset';b.type='button';b.className='blueprint-reset';b.title=tr('resetConfirm');
      b.style.cssText='width:auto;min-width:0;flex:0 0 auto;padding:5px 9px;font-size:11px;line-height:1.1;border-radius:7px;margin-left:auto;';
      host.appendChild(b);
      b.onclick=()=>{if(!learned.size||!window.confirm(tr('resetConfirm')))return;learned.clear();save();render();};
    }
    b.textContent='↺ '+tr('reset');b.disabled=learned.size===0;b.title=tr('resetConfirm');
  }

  function syncStatic(){
    const drawer=$('blueprintDrawer');
    if(!drawer)return;
    const title=drawer.querySelector('summary b');
    const toggle=drawer.querySelector('summary strong');
    const intro=drawer.querySelector('.drawer-body > .section-help');
    const note=drawer.querySelector('.blueprint-note');
    const input=$('blueprintQ');
    if(title)title.textContent=tr('title');
    if(toggle)toggle.textContent=drawer.open?tr('hide'):tr('show');
    if(intro)intro.textContent=tr('intro');
    if(note)note.textContent=tr('beta');
    if(input)input.placeholder=tr('searchPlaceholder');
    ensureReset();
  }

  function status(x,k){
    const a=x.acquisition||{};
    if(a[k]===null||a[k]===undefined)return 'unknown';
    if(MAJOR_POOL.has(x.id)&&((k==='condition'&&a[k]==='Any major map condition')||(k==='scavengable'&&a[k]===true&&a.condition==='Any major map condition')))return 'confirmed';
    if(CONFIRMED_FIELDS[x.id]?.has(k))return 'confirmed';
    return 'community';
  }

  function field(x,k){
    const a=x.acquisition||{};
    const s=status(x,k);
    const labels={de:'Erwerb / Quelle',en:'Acquisition / source',fr:'Obtention / source',es:'Obtención / fuente',it:'Ottenimento / fonte'};const label=k==='source'?(labels[lang()]||labels.en):tr(k);return `<div><b>${label}</b><span>${esc(value(a[k],k))}</span><em class="bp-evidence bp-${s}">${s==='confirmed'?tr('confirmed'):s==='community'?tr('community'):tr('unknown')}</em></div>`;
  }

  function info(x){
    const a=x.acquisition||{};
    return `<details class="blueprint-info" data-id="${esc(x.id)}"><summary>${tr('info')}</summary><div class="blueprint-info-grid">${field(x,'map')}${field(x,'condition')}${field(x,'container')}${field(x,'scavengable')}${field(x,'quest')}${field(x,'trials')}${a.source?field(x,'source'):''}</div>${a.trials===true||typeof a.trials==='string'?`<p class="blueprint-caution">${tr('trialRandom')}</p>`:''}<p class="blueprint-caution">${tr('lootWarning')} ${tr('sourceNote')}</p></details>`;
  }

  function render(){
    syncStatic();
    const q=($('blueprintQ')?.value||'').trim().toLowerCase();
    const rows=data.filter(x=>{
      const a=x.acquisition||{};
      const hay=[primary(x),x.name_de,x.name_en,x.name,x.station,x.type,a.map,a.condition,a.container,a.quest,a.trials,a.source].filter(Boolean).join(' ').toLowerCase();
      return(!q||hay.includes(q))&&(filter==='all'||(filter==='learned')===learned.has(x.id));
    });

    $('blueprintList').innerHTML=rows.map(x=>`<div class="blueprint-entry ${learned.has(x.id)?'is-learned':''}"><button class="blueprint-row ${learned.has(x.id)?'is-learned':''}" data-id="${esc(x.id)}" type="button"><span class="blueprint-check">${learned.has(x.id)?'✓':'○'}</span><span><b>${window.RFTItemImages.label(catalogId(x),primary(x))}</b><small>${esc(secondary(x))}</small></span></button>${info(x)}</div>`).join('')||`<p class="muted">${tr('none')}</p>`;

    const validIds=new Set(data.map(x=>x.id));
    const n=[...learned].filter(id=>validIds.has(id)).length;
    $('blueprintSummary').textContent=`${n} / ${data.length} ${tr('learnedWord')} · ${Math.max(0,data.length-n)} ${tr('missingWord')}`;
    $('blueprintStatus').textContent=`${rows.length} ${tr('shown')} · ${tr('saved')}`;
    document.querySelectorAll('.blueprint-filter').forEach(b=>{b.textContent=tr(b.dataset.filter);b.classList.toggle('active',b.dataset.filter===filter)});
    ensureReset();
    document.querySelectorAll('.blueprint-row').forEach(b=>b.onclick=()=>{learned.has(b.dataset.id)?learned.delete(b.dataset.id):learned.add(b.dataset.id);save();render();});
  }

  async function init(){
    syncStatic();
    const drawer=$('blueprintDrawer');
    drawer?.addEventListener('toggle',()=>{if(drawer.open&&data.length)render();else syncStatic()});
    try{
      const [bp,acq]=await Promise.all([
        fetch('blueprints.json?v=blueprint-five-locales-1').then(r=>{if(!r.ok)throw Error(r.status);return r.json()}),
        fetch('blueprint-acquisition-v2130.json?v=blueprint-acquisition-2.3.0-20261205-1').then(r=>r.ok?r.json():({}))
      ]);
      data=bp.map(x=>({...x,acquisition:acq[x.id]||null}));
      $('blueprintQ').oninput=render;
      document.querySelectorAll('.blueprint-filter').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;render();});
      window.addEventListener('arc-language-change',render);
      $('deBtn')?.addEventListener('click',()=>setTimeout(render,0));
      $('enBtn')?.addEventListener('click',()=>setTimeout(render,0));
      render();
    }catch(e){
      $('blueprintStatus').textContent=tr('load');
    }
  }

  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
