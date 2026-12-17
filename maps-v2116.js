// V13.0.8 – map presentation and full-screen map mode.
(()=>{
  const copy={
    de:{details:'DATEN & QUELLEN',gestureTitle:'KARTE BEDIENEN',hint:'In der Großansicht bis zu 3× zoomen. Die vergrößerte Karte ziehen oder mit den Pfeiltasten verschieben.',expand:'KARTE GROSS ÖFFNEN',expandedTitle:'KARTE // GROSSANSICHT',close:'SCHLIESSEN ×',map:'Taktische Karte',zoomIn:'Karte vergrößern',zoomOut:'Karte verkleinern',zoom:'Karten-Zoom',reset:'Ansicht zurücksetzen',resetShort:'Zurücksetzen'},
    en:{details:'DATA & SOURCES',gestureTitle:'MAP CONTROLS',hint:'Zoom up to 3× in the large view. Drag the zoomed map or move it with the arrow keys.',expand:'OPEN LARGE MAP',expandedTitle:'MAP // LARGE VIEW',close:'CLOSE ×',map:'Tactical map',zoomIn:'Zoom in',zoomOut:'Zoom out',zoom:'Map zoom',reset:'Reset view',resetShort:'Reset'},
    fr:{details:'DONNÉES & SOURCES',gestureTitle:'UTILISER LA CARTE',hint:'Zoomez jusqu’à 3× dans la vue agrandie. Faites glisser la carte ou utilisez les touches fléchées.',expand:'OUVRIR LA GRANDE CARTE',expandedTitle:'CARTE // GRANDE VUE',close:'FERMER ×',map:'Carte tactique',zoomIn:'Zoom avant',zoomOut:'Zoom arrière',zoom:'Zoom de la carte',reset:'Réinitialiser la vue',resetShort:'Réinitialiser'},
    es:{details:'DATOS Y FUENTES',gestureTitle:'USAR MAPA',hint:'Amplía hasta 3× en la vista grande. Arrastra el mapa ampliado o muévelo con las teclas de flecha.',expand:'ABRIR MAPA GRANDE',expandedTitle:'MAPA // VISTA GRANDE',close:'CERRAR ×',map:'Mapa táctico',zoomIn:'Acercar',zoomOut:'Alejar',zoom:'Zoom del mapa',reset:'Restablecer la vista',resetShort:'Restablecer'},
    it:{details:'DATI E FONTI',gestureTitle:'USA MAPPA',hint:'Ingrandisci fino a 3× nella vista grande. Trascina la mappa ingrandita o spostala con i tasti freccia.',expand:'APRI MAPPA GRANDE',expandedTitle:'MAPPA // VISTA GRANDE',close:'CHIUDI ×',map:'Mappa tattica',zoomIn:'Ingrandisci',zoomOut:'Riduci',zoom:'Zoom della mappa',reset:'Ripristina la vista',resetShort:'Ripristina'}
  };
  const stage=document.getElementById('spawnMapStage');
  const expand=document.getElementById('spawnExpand');
  const close=document.getElementById('spawnCloseExpanded');
  const viewport=document.getElementById('spawnViewport');
  const mapTitle=document.getElementById('spawnMapTitle');
  const layerControls=document.querySelector('.map-layer-controls');
  const layerHome=layerControls?.parentNode;
  const layerNext=layerControls?.nextSibling;
  let returnFocus=null;
  function language(){return window.RFTDataLabels?.language()||document.documentElement.lang||'en'}
  const setText=(node,value)=>{if(node&&node.textContent!==value)node.textContent=value};
  const setAttr=(node,name,value)=>{if(node&&node.getAttribute(name)!==value)node.setAttribute(name,value)};
  function applyMapUxCopy(){
    const c=copy[language()]||copy.en;
    setText(document.getElementById('spawnDataDetailsLabel'),c.details);
    setText(document.getElementById('spawnGestureTitle'),c.gestureTitle);
    setText(document.getElementById('spawnGestureHint'),c.hint);
    setText(expand?.querySelector('span'),c.expand);
    setText(document.getElementById('spawnExpandedTitle'),c.expandedTitle);
    setText(close,c.close);
    setAttr(viewport,'aria-label',mapTitle?.textContent?`${c.map}: ${mapTitle.textContent}`:c.map);
    setAttr(document.getElementById('spawnZoomIn'),'aria-label',c.zoomIn);
    setAttr(document.getElementById('spawnZoomOut'),'aria-label',c.zoomOut);
    setAttr(document.getElementById('spawnReset'),'aria-label',c.reset);
    const reset=document.getElementById('spawnReset');
    setText(reset,c.resetShort);
    setAttr(reset,'title',c.reset);
    setAttr(reset?.parentElement,'role','group');
    setAttr(reset?.parentElement,'aria-label',c.zoom);
  }
  function openLargeMap(){
    if(!stage)return;
    returnFocus=document.activeElement;
    stage.classList.add('is-expanded');
    const stageHead=stage.querySelector('.spawn-map-stage-head');
    if(layerControls&&stageHead)stageHead.after(layerControls);
    stage.setAttribute('role','dialog');
    stage.setAttribute('aria-modal','true');
    viewport?.setAttribute('tabindex','0');
    viewport?.setAttribute('role','region');
    const c=copy[language()]||copy.en;
    let instructions=document.getElementById('spawnDialogInstructions');
    if(!instructions){
      instructions=document.createElement('span');
      instructions.id='spawnDialogInstructions';
      instructions.hidden=true;
      stage.append(instructions);
    }
    instructions.textContent=c.hint;
    viewport?.setAttribute('aria-describedby',instructions.id);
    document.body.classList.add('map-expanded');
    close?.focus();
  }
  function closeLargeMap(){
    if(!stage)return;
    stage.classList.remove('is-expanded');
    stage.setAttribute('role','region');
    stage.removeAttribute('aria-modal');
    viewport?.removeAttribute('tabindex');
    viewport?.removeAttribute('role');
    viewport?.removeAttribute('aria-describedby');
    document.body.classList.remove('map-expanded');
    if(layerControls&&layerHome){if(layerNext&&layerNext.parentNode===layerHome)layerHome.insertBefore(layerControls,layerNext);else layerHome.appendChild(layerControls)}
    if(returnFocus&&typeof returnFocus.focus==='function')returnFocus.focus();
  }
  expand?.addEventListener('click',openLargeMap);
  close?.addEventListener('click',closeLargeMap);
  const expanded=()=>stage?.classList.contains('is-expanded');
  const focusable=()=>[...stage.querySelectorAll('button:not([disabled]), summary, a[href], [tabindex="0"]')]
    .filter(node=>node.tabIndex>=0&&node.getClientRects().length&&getComputedStyle(node).visibility!=='hidden');
  document.addEventListener('keydown',event=>{
    if(!expanded())return;
    if(event.key==='Escape'){
      event.preventDefault();
      event.stopImmediatePropagation();
      closeLargeMap();
    }else if(event.key==='Tab'){
      const nodes=focusable(), first=nodes[0], last=nodes.at(-1), current=document.activeElement;
      const outside=!stage.contains(current);
      if((event.shiftKey&&(outside||current===first))||(!event.shiftKey&&(outside||current===last))){
        event.preventDefault();
        (event.shiftKey?last:first)?.focus();
      }
    }
  },true);
  viewport?.addEventListener('keydown',event=>{
    if(!expanded()||event.target!==viewport||typeof spawnScale==='undefined'||spawnScale<=1.001)return;
    const movement={ArrowLeft:[48,0],ArrowRight:[-48,0],ArrowUp:[0,48],ArrowDown:[0,-48]}[event.key];
    if(!movement)return;
    event.preventDefault();
    spawnX+=movement[0];
    spawnY+=movement[1];
    clampSpawnPan();
    applySpawnTransform();
  });
  window.addEventListener('arc-language-change',applyMapUxCopy);
  document.getElementById('deBtn')?.addEventListener('click',()=>setTimeout(applyMapUxCopy,0));
  document.getElementById('enBtn')?.addEventListener('click',()=>setTimeout(applyMapUxCopy,0));
  document.getElementById('spawnMapSelect')?.addEventListener('change',()=>setTimeout(applyMapUxCopy,0));
  const observer=new MutationObserver(()=>applyMapUxCopy());
  const title=document.getElementById('spawnMapTitle');if(title)observer.observe(title,{childList:true,subtree:true});
  setTimeout(applyMapUxCopy,0);
})();

// Isolated Spaceport V2 pilot. Loaded only on the test branch that contains this file.
(()=>{
  if(document.querySelector('script[data-spaceport-v2-loader]'))return;
  if(!document.querySelector('link[data-spaceport-major-arcs-style]')){
    const style=document.createElement('link');
    style.rel='stylesheet';
    style.href='spaceport-major-arcs.css?v=major-arcs-review-3';
    style.dataset.spaceportMajorArcsStyle='true';
    document.head.appendChild(style);
  }
  const script=document.createElement('script');
  script.src='spaceport-v2.js?v=v16-map-layer-help-1';
  script.defer=true;
  script.dataset.spaceportV2Loader='true';
  script.addEventListener('load',()=>{
    if(!document.querySelector('script[data-spaceport-map-image-fix]')){
      const imageFix=document.createElement('script');
      imageFix.src='spaceport-map-image-fix.js?v=lazy-map-open-1';
      imageFix.defer=true;
      imageFix.dataset.spaceportMapImageFix='true';
      document.head.appendChild(imageFix);
    }
    if(document.querySelector('script[data-spaceport-major-arcs-loader]'))return;
    const arcScript=document.createElement('script');
    arcScript.src='spaceport-major-arcs.js?v=major-arcs-locales-1';
    arcScript.defer=true;
    arcScript.dataset.spaceportMajorArcsLoader='true';
    document.head.appendChild(arcScript);
  });
  document.head.appendChild(script);
})();

// Buried City V2 review. Own map base plus Spaceport-style layer picker.
(()=>{
  if(!document.querySelector('link[data-buried-city-v2-style]')){
    const style=document.createElement('link');style.rel='stylesheet';style.href='buried-city-v2.css?v=review-2';style.dataset.buriedCityV2Style='true';document.head.appendChild(style);
  }
  if(document.querySelector('script[data-buried-city-v2-loader]'))return;
  const script=document.createElement('script');script.src='buried-city-v2.js?v=overlay-locales-1';script.defer=true;script.dataset.buriedCityV2Loader='true';document.head.appendChild(script);
})();

// Dam Battlegrounds V2 review. Extraction layer on the verified RFT base map.
(()=>{
  if(!document.querySelector('link[data-dam-battlegrounds-v2-style]')){
    const style=document.createElement('link');style.rel='stylesheet';style.href='dam-battlegrounds-v2.css?v=review-1';style.dataset.damBattlegroundsV2Style='true';document.head.appendChild(style);
  }
  if(document.querySelector('script[data-dam-battlegrounds-v2-loader]'))return;
  const script=document.createElement('script');script.src='dam-battlegrounds-v2.js?v=overlay-locales-1';script.defer=true;script.dataset.damBattlegroundsV2Loader='true';document.head.appendChild(script);
})();
