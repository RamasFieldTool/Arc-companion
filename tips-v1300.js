// V13.0.0 — bilingual tips & tricks with one open category at a time.
(()=>{
  const COPY={
    de:{
      kicker:'FIELD NOTES // 17',title:'TIPPS & TRICKS',subtitle:'Wissen für bessere Runs',
      intro:'Wähle eine Kategorie. Es bleibt immer nur eine Kategorie gleichzeitig geöffnet.',close:'TIPPS SCHLIESSEN',count:'TIPPS',
      categories:[
        {title:'START & BEWEGUNG',items:[
          ['GRATIS-LOADOUT ZUM LERNEN','Nutze ein Gratis-Loadout, um neue Karten, Wege und Extraktionspunkte ohne Verlust eigener Ausrüstung kennenzulernen. Beachte: Du startest mit einfacher, zufälliger Ausrüstung und ohne Safe Pocket. Für seltene Quest- oder Upgrade-Items ist ein eigenes Loadout sicherer.'],
          ['WAFFE WEGSTECKEN, SCHNELLER LAUFEN','Stecke deine Waffe weg, wenn du längere Strecken zurücklegst oder aus einer gefährlichen Zone flüchtest. Dadurch bewegst du dich deutlich schneller. Ziehe sie rechtzeitig wieder, bevor du Gebäude, Engstellen oder hörbare Gegner erreichst.'],
          ['AUSDAUER NICHT KOMPLETT VERBRAUCHEN','Sprinte nicht dauerhaft über die Karte. Halte immer etwas Ausdauer als Reserve, damit du bei einem ARC-Angriff, Beschuss oder einem Hinterhalt sofort ausweichen und Deckung erreichen kannst. Nutze sichere Abschnitte, um gehend deine Ausdauer wieder aufzuladen.']
        ]},
        {title:'LOOT & FORTSCHRITT',items:[
          ['WICHTIGE ITEMS SOFORT SICHERN','Lege seltene Questgegenstände, Baupläne und dringend benötigte Werkbank-Materialien sofort ins Safe Pocket – sofern dein Augment sie zulässt. Warte nicht bis zur Extraktion: Bei einer Niederlage bleiben gesicherte Gegenstände erhalten. Die Bedarfsanzeige der App hilft dir zu erkennen, welche Materialien gerade Priorität haben.'],
          ['BEHALTEN, ZERLEGEN ODER VERKAUFEN?','Prüfe deine Beute zuerst in der App. Behalte die dort angezeigte Gesamtmenge – auch wenn du den Gegenstand erst in einem späteren Upgrade, einer Quest oder einem Projekt brauchst. Zerlege nur echten Überschuss, wenn du die daraus entstehenden Bauteile benötigst. Anderen Überschuss kannst du verkaufen.'],
          ['SUCHE NACH GEBIETSART','Suche benötigte Materialien nicht zufällig auf der ganzen Karte. Orientiere dich an den Gebietskategorien: Medizin für Antiseptikum und Reagenzien, Mechanik oder Industrie für verrostete Teile und Natur für Pflanzen. Die Kategorie erhöht nur die Fundchance – durchsuche dort gezielt passende Behälter.'],
          ['GEMISCHTE SAMEN AUFHEBEN','Verkaufe Gemischte Samen nicht vorschnell. Celeste akzeptiert sie als eigene Währung für Materialien. Fehlen dir nur wenige Teile für eine Herstellung oder ein Upgrade, kann der Tausch einen zusätzlichen Raid ersparen. Prüfe deshalb zuerst Celestes Angebot und verkaufe nur Samen, die du wirklich entbehren kannst.'],
          ['ERST AUFWERTEN, DANN REPARIEREN','Willst du eine beschädigte Waffe ohnehin aufwerten, führe zuerst das Upgrade durch. Eine Waffenaufwertung stellt zusätzlich 25 Prozent Haltbarkeit wieder her. Repariere erst danach den verbleibenden Schaden – so verschwendest du keine Reparaturmaterialien.'],
          ['GRATIS-AUGMENT EINTAUSCHEN','Extrahierst du erfolgreich mit einem Gratis-Loadout, behältst du dessen Gratis-Augment. Verkaufe es nicht: In Lances Klinik kannst du es ohne zusätzliche Kosten gegen ein deutlich besseres grünes Mk.-1-Augment eintauschen.']
        ]},
        {title:'ÜBERLEBEN & EXTRAKTION',items:[
          ['ERST HÖREN, DANN WEITERGEHEN','Halte vor Gebäuden, Engstellen und Extraktionspunkten kurz an und höre genau hin. ARC-Maschinen verändern ihre Geräusche, wenn sie suchen oder kämpfen. Schüsse, Schritte und aktive ARCs können dir verraten, was hinter der nächsten Ecke passiert, bevor du dich zeigst.'],
          ['NICHT JEDEN ARC BEKÄMPFEN','Frage dich vor jedem Angriff, ob sich der Kampf wirklich lohnt. Große ARCs kosten Munition, Heilung und Zeit – und der Lärm kann andere Raider anlocken. Wenn kein Questziel oder wertvoller Loot davon abhängt, ist Umgehen oft die bessere Entscheidung.'],
          ['EXTRAKTION FRÜH PLANEN','Entscheide schon während deiner Loot-Route, welchen Ausgang du benutzen willst. Prüfe den Weg und plane genügend Zeit für Umwege oder Kämpfe ein. Mit vollem Inventar und fast abgelaufenem Timer erst nach einer Extraktion zu suchen, macht dich unnötig verwundbar.'],
          ['VERSORGUNG KOMMT NICHT HEIMLICH','Gehen dir unterwegs Munition oder Heilmittel aus, suche nach einer Versorgungsstation und fordere einen Vorratsabwurf an. Aktiviere sie aber erst, wenn du Deckung und die Umgebung geprüft hast: Der Abwurf ist auch für andere Raider sichtbar und kann von ihnen geplündert werden.'],
          ['RAIDER-LUKE ALS NOTAUSGANG','Prüfe vor dem Start, ob bei der gewählten Kartenbedingung Raider-Luken verfügbar sind. Nur dann lohnt sich ein Lukenschlüssel im Safe Pocket. Nutze die Luke als Ausweichroute, wenn reguläre Extraktionen umkämpft sind oder die Zeit knapp wird. Im Team genügt ein Schlüssel für alle – bleibt zusammen, damit niemand zurückbleibt.']
        ]},
        {title:'RAIDER & ZUSAMMENARBEIT',items:[
          ['NICHT SOFORT SCHIESSEN','Beobachte unbekannte Raider kurz, bevor du den Kampf eröffnest. Nur von dir begonnene PvP-Kämpfe beeinflussen deine Spielstilwertung; reine Selbstverteidigung nicht. Wer seltener Kämpfe beginnt, kann häufiger mit ähnlich friedlichen Spielern zusammengebracht werden – eine friedliche Lobby ist aber nie garantiert.'],
          ['ERST REDEN, DANN VERTRAUEN','Nutze den Nähe-Sprachchat, um unbekannte Raider anzusprechen, bevor ihr euch zu nahe kommt. Ein kurzer freundlicher Zuruf kann Missverständnisse verhindern und spontane Zusammenarbeit ermöglichen. Bleib trotzdem in Deckungsnähe und rechne jederzeit damit, dass die andere Seite ihre Meinung ändert.'],
          ['EIN DEFIBRILLATOR KANN DEN RAID RETTEN','Nimm nach Möglichkeit einen Defibrillator mit. Damit kannst du Teammitglieder nahezu sofort wieder auf die Beine bringen – und auch niedergeschlagene Raider außerhalb deines Teams wiederbeleben, mit denen du zusammenarbeitest. Sichere vorher kurz die Umgebung, denn der Defibrillator wird bei der Benutzung verbraucht.']
        ]}
      ]
    },
    en:{
      kicker:'FIELD NOTES // 17',title:'TIPS & TRICKS',subtitle:'Knowledge for better runs',
      intro:'Choose a category. Only one category stays open at a time.',close:'CLOSE TIPS',count:'TIPS',
      categories:[
        {title:'START & MOVEMENT',items:[
          ['USE FREE LOADOUTS TO LEARN','Use a Free Loadout to learn new maps, routes and extraction points without risking your own gear. Keep in mind that you start with simple random equipment and no Safe Pocket. Your own loadout is safer when carrying rare quest or upgrade items.'],
          ['HOLSTER YOUR WEAPON TO RUN FASTER','Holster your weapon when crossing long distances or escaping a dangerous area. You will move noticeably faster. Draw it again before entering buildings, choke points or areas where you can hear enemies.'],
          ['KEEP SOME STAMINA IN RESERVE','Do not sprint across the entire map. Keep some stamina in reserve so you can dodge and reach cover immediately during an ARC attack, incoming fire or an ambush. Walk through safe sections to recover it.']
        ]},
        {title:'LOOT & PROGRESSION',items:[
          ['SECURE IMPORTANT ITEMS IMMEDIATELY','Put rare quest items, blueprints and urgently needed workshop materials in your Safe Pocket immediately, if your Augment allows it. Do not wait until extraction: secured items survive a defeat. The app’s needs display helps you identify which materials currently matter most.'],
          ['KEEP, RECYCLE OR SELL?','Check your loot in the app first. Keep the total amount shown there, even if the item is needed only for a later upgrade, quest or project. Recycle only true surplus when you need the resulting components. Other surplus can be sold.'],
          ['SEARCH BY AREA TYPE','Do not search randomly across the whole map. Use area categories: Medical for Antiseptic and reagents, Mechanical or Industrial for rusty parts, and Nature for plants. A category only improves the odds, so search suitable containers there.'],
          ['KEEP ASSORTED SEEDS','Do not sell Assorted Seeds too quickly. Celeste accepts them as a separate currency for materials. If you are only a few parts short for crafting or an upgrade, a trade can save an extra raid. Check Celeste’s offer first and sell only seeds you can spare.'],
          ['UPGRADE BEFORE REPAIRING','If you plan to upgrade a damaged weapon anyway, upgrade it first. A weapon upgrade also restores 25 percent durability. Repair the remaining damage afterward so you do not waste repair materials.'],
          ['TRADE IN A FREE AUGMENT','After successfully extracting with a Free Loadout, you keep its Free Augment. Do not sell it: Lance’s Clinic lets you exchange it at no extra cost for a much better green Mk. 1 Augment.']
        ]},
        {title:'SURVIVAL & EXTRACTION',items:[
          ['LISTEN BEFORE MOVING ON','Pause before buildings, choke points and extraction points and listen carefully. ARC machines change their sounds when searching or fighting. Gunfire, footsteps and active ARCs can reveal what is around the next corner before you expose yourself.'],
          ['DO NOT FIGHT EVERY ARC','Ask whether a fight is truly worth it before attacking. Large ARCs consume ammunition, healing and time, and the noise can attract other Raiders. If no quest objective or valuable loot depends on it, going around is often the better choice.'],
          ['PLAN EXTRACTION EARLY','Choose your intended exit while planning your loot route. Check the way there and allow enough time for detours or fights. Starting to search for extraction with a full inventory and an expiring timer leaves you needlessly vulnerable.'],
          ['SUPPLY DROPS ARE NOT QUIET','If you run low on ammunition or healing, find a Supply Station and request a Supply Drop. Activate it only after checking cover and the surrounding area: other Raiders can see the drop and loot it.'],
          ['RAIDER HATCH AS AN EMERGENCY EXIT','Before deploying, check whether Raider Hatches are available under the selected map condition. Only then is a Hatch Key worth carrying in your Safe Pocket. Use the hatch when regular extractions are contested or time is short. One key is enough for the whole team, so stay together.']
        ]},
        {title:'RAIDERS & COOPERATION',items:[
          ['DO NOT SHOOT IMMEDIATELY','Observe unknown Raiders briefly before starting a fight. Only PvP fights you initiate affect your playstyle rating; pure self-defense does not. Starting fewer fights can match you with similarly peaceful players more often, but a peaceful lobby is never guaranteed.'],
          ['TALK FIRST, TRUST LATER','Use proximity voice chat to address unknown Raiders before getting too close. A quick friendly callout can prevent misunderstandings and enable spontaneous cooperation. Stay near cover and be ready for the other side to change its mind.'],
          ['A DEFIBRILLATOR CAN SAVE THE RAID','Carry a Defibrillator when possible. It can bring teammates back to their feet almost instantly and also revive downed Raiders outside your team when you are working together. Secure the area first because the Defibrillator is consumed when used.']
        ]}
      ]
    }
  };

  const UPDATE_INFO={"de": {"title": "FROZEN TRAIL – NEUE INFOS", "source": "Quelle öffnen", "items": [["STILETTO – COMMUNITY-STAND", "Wiki-Prüfstand: 09.10.2026. Genannt werden 7 kg und Magazingrößen 10/12/14/16. Die Seite wurde am 08.10. bearbeitet und ist noch unvollständig. Diese Zahlen wurden nicht im Spiel bestätigt; sie werden nicht für Planung oder Rezepte verwendet.", "https://arcraiders.wiki/wiki/Stiletto"], ["BANTAM – VORLÄUFIGE ANGABEN", "Wiki-Prüfstand: 09.10.2026. Genannt werden 3 kg und 8 Schuss. Der gelesene Seitenstand stammt vom 07.10., vor dem Update. Keine bestätigten aktuellen Spielwerte; noch keine geprüften Rezepte oder Materialkosten.", "https://arcraiders.wiki/wiki/Bantam"], ["OUTPOST – FREISCHALTUNG", "Community-Quellen, geprüft am 09.10.2026: Sheltered Retreat wird ab Spielerlevel 18 verfügbar. Für den Outpost müssen alle drei Projektphasen abgeschlossen werden. Im Tool ist bisher nur die Materialphase als Ziel erfasst; sie bildet nicht die vollständige Freischaltung ab. Nicht selbst im Spiel geprüft.", "https://arcraiders.wiki/wiki/Outpost"]]}, "en": {"title": "FROZEN TRAIL – NEW INFORMATION", "source": "Open source", "items": [["STILETTO – COMMUNITY DATA", "Wiki checked on 9 October 2026: lists 7 kg and magazine sizes 10/12/14/16. The page was edited on 8 October and remains incomplete. These numbers have not been verified in-game and are not used for planning or recipes.", "https://arcraiders.wiki/wiki/Stiletto"], ["BANTAM – PRELIMINARY DATA", "Wiki checked on 9 October 2026: lists 3 kg and 8 rounds. The retrieved page dates from 7 October, before the update. These are not confirmed current game values; recipes and material costs remain unverified.", "https://arcraiders.wiki/wiki/Bantam"], ["OUTPOST – UNLOCKING", "Community sources checked on 9 October 2026: Sheltered Retreat becomes available at player level 18. Unlocking the Outpost requires all three project stages. The tool currently tracks only the material phase as a goal; this does not cover the complete unlock process. Not personally verified in-game.", "https://arcraiders.wiki/wiki/Outpost"]]}, "fr": {"title": "FROZEN TRAIL – NOUVELLES INFORMATIONS", "source": "Consulter la source", "items": [["STILETTO – DONNÉES COMMUNAUTAIRES", "Wiki consulté le 9 octobre 2026 : 7 kg et chargeurs de 10/12/14/16 coups. Page modifiée le 8 octobre, encore incomplète. Chiffres non vérifiés en jeu, non utilisés pour la planification ou les recettes.", "https://arcraiders.wiki/wiki/Stiletto"], ["BANTAM – DONNÉES PROVISOIRES", "Wiki consulté le 9 octobre 2026 : 3 kg et 8 coups. Version lue du 7 octobre, avant la mise à jour. Valeurs actuelles non confirmées ; recettes et coûts en matériaux encore à vérifier.", "https://arcraiders.wiki/wiki/Bantam"], ["OUTPOST – DÉBLOCAGE", "Sources communautaires consultées le 9 octobre 2026 : Sheltered Retreat devient disponible au niveau de joueur 18. Débloquer l’Outpost nécessite les trois étapes du projet. L’outil suit uniquement la phase de matériaux comme objectif ; elle ne couvre pas tout le déblocage. Non vérifié personnellement en jeu.", "https://arcraiders.wiki/wiki/Outpost"]]}, "es": {"title": "FROZEN TRAIL – NUEVA INFORMACIÓN", "source": "Abrir fuente", "items": [["STILETTO – DATOS DE LA COMUNIDAD", "Wiki consultada el 9 de octubre de 2026: 7 kg y cargadores de 10/12/14/16 disparos. Página editada el 8 de octubre, aún incompleta. Cifras sin verificar en el juego; no se usan para planificación ni recetas.", "https://arcraiders.wiki/wiki/Stiletto"], ["BANTAM – DATOS PROVISIONALES", "Wiki consultada el 9 de octubre de 2026: 3 kg y 8 disparos. La versión leída es del 7 de octubre, anterior a la actualización. Valores actuales sin confirmar; recetas y costes de materiales aún sin verificar.", "https://arcraiders.wiki/wiki/Bantam"], ["OUTPOST – DESBLOQUEO", "Fuentes comunitarias consultadas el 9 de octubre de 2026: Sheltered Retreat está disponible a partir del nivel de jugador 18. Desbloquear el Outpost requiere las tres fases del proyecto. La herramienta solo incluye la fase de materiales como objetivo; no cubre todo el desbloqueo. No verificado personalmente en el juego.", "https://arcraiders.wiki/wiki/Outpost"]]}, "it": {"title": "FROZEN TRAIL – NUOVE INFORMAZIONI", "source": "Apri la fonte", "items": [["STILETTO – DATI DELLA COMMUNITY", "Wiki consultata il 9 ottobre 2026: 7 kg e caricatori da 10/12/14/16 colpi. Pagina modificata l’8 ottobre, ancora incompleta. Valori non verificati nel gioco, non usati per pianificazione o ricette.", "https://arcraiders.wiki/wiki/Stiletto"], ["BANTAM – DATI PROVVISORI", "Wiki consultata il 9 ottobre 2026: 3 kg e 8 colpi. Versione letta del 7 ottobre, precedente all’aggiornamento. Valori attuali non confermati; ricette e costi dei materiali ancora da verificare.", "https://arcraiders.wiki/wiki/Bantam"], ["OUTPOST – SBLOCCO", "Fonti della community consultate il 9 ottobre 2026: Sheltered Retreat è disponibile dal livello giocatore 18. Sbloccare l’Outpost richiede tutte e tre le fasi del progetto. Lo strumento include solo la fase dei materiali come obiettivo; non copre l’intero sblocco. Non verificato personalmente nel gioco.", "https://arcraiders.wiki/wiki/Outpost"]]}};

  const FLICKERING_FLAMES={
  "de": {
    "title": "FLICKERING FLAMES · TEIL 2",
    "items": [
      [
        "Freischaltung",
        "Schliesse Teil 1 ab. Danach kannst du Aufgaben für die Vertreter der Contradas erledigen.",
        "https://arcraiders.com/news/live-update-2-9-0"
      ],
      [
        "Geschenke (Stufe 4)",
        "Materialien laut Community-Quellen (Wiki und ARC Tracker): 2× Bloated Tuna Can, 2× Bully Fragmenter, 2× Insulation Roll, 15× Candleberries.",
        "https://arcraiders.wiki/wiki/Flickering_Flames_2026"
      ],
      [
        "Essen (Stufe 5)",
        "Materialien laut Community-Quellen (Wiki und ARC Tracker): 2× Expired Pasta, 2× Vaporizer Regulator, 2× Fancy Plate, 15× Candleberries.",
        "https://arctracker.io/projects"
      ],
      [
        "Aufgaben (Stufen 6–8)",
        "Laut Community-Quellen: Schneebälle auf 10 andere Raider oder ARC werfen. Für Murteta: Der Queen auf Pendola Pass 1’500 Schaden zufügen. Für Vaulto: Zweimal mit Raidern ausserhalb deines eigenen Trupps sicher zurückkehren. Belohnungsmengen sind hier nicht erfasst.",
        "https://arcraidershub.com/blog/flickering-flames-2026"
      ]
    ]
  },
  "en": {
    "title": "FLICKERING FLAMES · PART 2",
    "items": [
      [
        "Unlock",
        "Complete Part 1 to unlock favors for the Contrada representatives.",
        "https://arcraiders.com/news/live-update-2-9-0"
      ],
      [
        "Presents (stage 4)",
        "Materials according to community sources (Wiki and ARC Tracker): 2× Bloated Tuna Can, 2× Bully Fragmenter, 2× Insulation Roll, 15× Candleberries.",
        "https://arcraiders.wiki/wiki/Flickering_Flames_2026"
      ],
      [
        "Food (stage 5)",
        "Materials according to community sources (Wiki and ARC Tracker): 2× Expired Pasta, 2× Vaporizer Regulator, 2× Fancy Plate, 15× Candleberries.",
        "https://arctracker.io/projects"
      ],
      [
        "Objectives (stages 6–8)",
        "Community sources: throw snowballs at 10 other Raiders or ARC. For Murteta: deal 1,500 damage to the Queen on Pendola Pass. For Vaulto: return safely twice with Raiders outside your own squad. Reward quantities are not listed here.",
        "https://arcraidershub.com/blog/flickering-flames-2026"
      ]
    ]
  }
};

  const drawer=document.getElementById('tipsDrawer');
  const categories=document.getElementById('tipsCategories');
  const closeButton=document.getElementById('tipsClose');
  if(!drawer||!categories||!closeButton)return;

  const currentLanguage=()=>typeof lang!=='undefined'&&lang==='en'?'en':'de';
  const escapeHtml=value=>String(value).replace(/[&<>"']/g,char=>({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[char]);

  function render(){
    const copy=COPY[currentLanguage()];
    document.getElementById('tipsKicker').textContent=copy.kicker;
    document.getElementById('tipsTitle').textContent=copy.title;
    document.getElementById('tipsSubtitle').textContent=copy.subtitle;
    document.getElementById('tipsIntro').textContent=copy.intro;
    closeButton.textContent=copy.close;
    const update=UPDATE_INFO[window.RFTDataLabels?.language()||currentLanguage()]||UPDATE_INFO.en;
    const project=FLICKERING_FLAMES[window.RFTDataLabels?.language()||currentLanguage()]||FLICKERING_FLAMES.en;
    const listed=[...copy.categories,project,update];
    categories.innerHTML=listed.map((category,categoryIndex)=>`
      <details class="tips-category">
        <summary>
          <span class="tips-category-name">${escapeHtml(category.title)}<small>${category.items.length} ${copy.count}</small></span>
          <span class="tips-category-chevron" aria-hidden="true">⌄</span>
        </summary>
        <ol class="tips-list">
          ${category.items.map((item,itemIndex)=>`
            <li class="tip-item">
              <span class="tip-number">${String(listed.slice(0,categoryIndex).reduce((total,entry)=>total+entry.items.length,0)+itemIndex+1).padStart(2,'0')} //</span>
              <div class="tip-copy"><h4>${escapeHtml(item[0])}</h4><p>${escapeHtml(item[1])}</p>${item[2]?`<a href="${escapeHtml(item[2])}" target="_blank" rel="noopener noreferrer">${escapeHtml(update.source)}</a>`:""}</div>
            </li>`).join('')}
        </ol>
      </details>`).join('');

    categories.querySelectorAll('.tips-category').forEach(category=>{
      category.addEventListener('toggle',()=>{
        if(!category.open)return;
        categories.querySelectorAll('.tips-category[open]').forEach(other=>{
          if(other!==category)other.open=false;
        });
      });
    });
  }

  function collapseCategories(){
    categories.querySelectorAll('.tips-category[open]').forEach(category=>category.open=false);
  }

  drawer.addEventListener('toggle',()=>{if(!drawer.open)collapseCategories()});
  closeButton.addEventListener('click',()=>{
    drawer.open=false;
    drawer.scrollIntoView({behavior:'smooth',block:'start'});
    drawer.querySelector(':scope > summary')?.focus({preventScroll:true});
  });
  document.getElementById('deBtn')?.addEventListener('click',()=>setTimeout(render,0));
  document.getElementById('enBtn')?.addEventListener('click',()=>setTimeout(render,0));
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  render();
})();
