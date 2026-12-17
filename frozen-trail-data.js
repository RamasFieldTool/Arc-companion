// Additive, partial release data. These are RFT internal IDs, not confirmed API IDs.
// Pin identities across upstream/fallback changes; never rewrite saved stock or goals.
(()=>{
  const languages=['de','en','fr','es','it'];
  // English names are fallbacks, not verified translations.
  const names=en=>({en});
  const editorialNames={
    planks:['Bretter','Planks','Planches','Tablones','Assi'],
    radial_press:['Radialpresse','Radial Press','Presse radiale','Prensa radial','Pressa radiale'],
    magnetic_accelerator:['Magnetbeschleuniger','Magnetic Accelerator','Accélérateur magnétique','Acelerador magnético','Acceleratore Magnetico'],
    emperor_modulator:['Emperor-Modulator','Emperor Modulator','Modulateur Emperor','Modulador Emperor','Modulatore Emperor']
  };
  const editorName=id=>Object.fromEntries(languages.map((locale,index)=>[locale,editorialNames[id][index]]));
  const outpostTasks={
    de:[['Blaues Tor / Verfallener Hof: Fotografiere das Farmhaus. Nimm eine Kamera mit.'],['Füge fliegenden ARC 800 Schaden zu','Füge einem Bully 300 Schaden zu']],
    en:[['Blue Gate / Ruined Homestead: Photograph the farmhouse. Bring a camera.'],['Deal 800 damage to flying ARC','Deal 300 damage to a Bully']],
    fr:[['Porte bleue / ferme en ruine : photographiez la ferme. Emportez un appareil photo.'],['Infligez 800 points de dégâts aux ARC volants','Infligez 300 points de dégâts à un Bully']],
    es:[['Puerta Azul / granja en ruinas: fotografía la granja. Lleva una cámara.'],['Inflige 800 puntos de daño a los ARC voladores','Inflige 300 puntos de daño a un Bully']],
    it:[['Cancello Blu / fattoria in rovina: fotografa la fattoria. Porta una fotocamera.'],['Infliggi 800 danni agli ARC volanti','Infliggi 300 danni a un Bully']]
  };
  const taskLocale=index=>Object.fromEntries(languages.map(locale=>[locale,outpostTasks[locale][index]]));
  const source='https://beebom.com/arc-raiders-outpost-guide/';
  const provenance={checkedAt:'2026-10-09',status:'published-game-screenshot',source};
  const pending={de:'Teilweise erfasst. Herstellungs-, Upgrade- und Recyclingmengen sind noch nicht verifiziert.',en:'Partial record. Crafting, upgrade and recycling quantities are not yet verified.',fr:'Fiche partielle. Quantités de fabrication, amélioration et recyclage non vérifiées.',es:'Ficha parcial. Cantidades de fabricación, mejora y reciclaje aún no verificadas.',it:'Scheda parziale. Quantità di creazione, potenziamento e riciclo non ancora verificate.'};
  const screenshot={de:'Beleg: veröffentlichter Spielscreen, geprüft am 09.10.2026.',en:'Evidence: published game screenshot, checked on 2026-10-09.',fr:'Preuve : capture du jeu publiée, vérifiée le 09/10/2026.',es:'Prueba: captura del juego publicada, revisada el 09/10/2026.',it:'Prova: schermata del gioco pubblicata, verificata il 09/10/2026.'};
  const material={de:'Community-Daten, Stand 09.10.2026. Verwendung: Aussenposten / Forschungsstation. Keine Spielübersetzung verifiziert.',en:'Community data as of 2026-10-09. Used for Outpost / Research Station. Other game translations not verified.',fr:'Données communautaires au 09/10/2026. Usage : avant-poste / station de recherche. Autres traductions du jeu non vérifiées.',es:'Datos comunitarios del 09/10/2026. Uso: puesto avanzado / estación de investigación. Otras traducciones del juego no verificadas.',it:'Dati della comunità al 09/10/2026. Uso: avamposto / stazione di ricerca. Altre traduzioni del gioco non verificate.'};
  const weaponDetails={
    'Heavy Ammo · Magazine: 8':['Schwere Munition · Magazin: 8','Munitions lourdes · chargeur : 8','Munición pesada · cargador: 8','Munizioni pesanti · caricatore: 8'],
    'Light Ammo · Magazine: 12':['Leichte Munition · Magazin: 12','Munitions légères · chargeur : 12','Munición ligera · cargador: 12','Munizioni leggere · caricatore: 12'],
    'Cassio: 8 Candleberries · 2 Cable Stripper · 2 Mini Pump (2026-10-09)':['Cassio: 8 Kerzenbeeren · 2 Abisolierzangen · 2 Minipumpen (09.10.2026)','Cassio : 8 baies de cire · 2 pinces à dénuder · 2 mini-pompes (09/10/2026)','Cassio: 8 bayas de cera · 2 pelacables · 2 minibombas (09/10/2026)','Cassio: 8 bacche di cera · 2 spelafili · 2 minipompe (09/10/2026)']
  };
  const weaponDescription=detail=>Object.fromEntries(languages.map(lang=>[lang,`${lang==='en'?detail:weaponDetails[detail][['de','fr','es','it'].indexOf(lang)]} ${screenshot[lang]} ${pending[lang]}`]));
  const grappleEvidence={checkedAt:'2026-10-10',status:'published-game-screenshot',source:'https://beebom.com/arc-raiders-grappling-hook-guide/'};
  const gunsmithEvidence={checkedAt:'2026-10-10',status:'published-game-screenshot',source:'https://gameshorizon.com/guides/how-to-unlock-upgrade-amplified-weapons-in-arc-raiders-frozen-trail/'};
  // Editorial display labels, not a claim about the exact in-game strings.
  const grappleTerms={
    de:['Kletterhaken','Gebrauchsgegenstand-Station','Seil','Abisolierzange','Mechanische Komponenten','Bauplan'],
    en:['Grappling Hook','Utility Station','Rope','Cable Stripper','Mechanical Components','blueprint'],
    fr:['Grappin','Atelier utilitaire','Corde','Pince à dénuder','Composants mécaniques','plan'],
    es:['Gancho de escalada','Estación de utilidades','Cuerda','Pelacables','Componentes mecánicos','plano'],
    it:['Rampino','Stazione utilitaria','Corda','Spelafili','Componenti meccanici','progetto']
  };
  const grappleText=index=>Object.fromEntries(languages.map(locale=>[locale,grappleTerms[locale][index]]));
  const grappleDescription=Object.fromEntries(languages.map(locale=>{
    const [,station,rope,stripper,components]=grappleTerms[locale];
    const recipe=`${station} I · 2 × ${rope} · 1 × ${stripper} · 1 × ${components}`;
    const provenance={
      de:`Bauplan erforderlich; bei Pass-Stufe 12 abgebildet. Veröffentlichte Spielscreens geprüft am 10.10.2026; nicht selbst im Spiel getestet. Unbekannte Werte bleiben offen.`,
      en:`Blueprint required; shown at pass level 12. Published game screenshots checked on 2026-10-10; not personally tested in-game. Unknown values remain open.`,
      fr:`Plan requis, visible au niveau 12 du pass. Captures publiées vérifiées le 10/10/2026 ; non testé personnellement en jeu. Valeurs inconnues non renseignées.`,
      es:`Plano necesario, visible en el nivel 12 del pase. Capturas publicadas revisadas el 10/10/2026; sin prueba personal en el juego. Valores desconocidos pendientes.`,
      it:`Progetto richiesto, visibile al livello 12 del pass. Schermate pubblicate verificate il 10/10/2026; nessuna prova personale nel gioco. Valori sconosciuti non compilati.`
    };
    return [locale,`${recipe}. ${provenance[locale]}`];
  }));
  const grappleGoal=Object.fromEntries(languages.map(locale=>{
    const [hook,station,,,,blueprint]=grappleTerms[locale], action={de:'1 herstellen',en:'craft 1',fr:'fabriquer 1',es:'fabricar 1',it:'crea 1'}[locale];
    return [locale,`${hook} – ${action} (${blueprint} + ${station} I)`];
  }));
  // Official 2.0 patch notes confirm these item names, but not their numeric
  // crafting/recycling/trader values. Do not fabricate fields or overwrite upstream.
  const officialEquipmentEvidence={checkedAt:'2026-10-10',status:'official-patch-notes',source:'https://arcraiders.com/news/frozen-trail-2-0-update'};
  const officialEquipmentDescription={
    de:'Neuer Gegenstand aus Frozen Trail 2.0. Herstellungs-, Upgrade- und Recyclingmengen sind hier noch nicht verifiziert.',
    en:'New item from Frozen Trail 2.0. Crafting, upgrade and recycling quantities are not yet verified here.',
    fr:'Nouvel objet de Frozen Trail 2.0. Quantités de fabrication, amélioration et recyclage non vérifiées ici.',
    es:'Nuevo objeto de Frozen Trail 2.0. Cantidades de fabricación, mejora y reciclaje aún no verificadas aquí.',
    it:'Nuovo oggetto di Frozen Trail 2.0. Quantità di creazione, potenziamento e riciclo non ancora verificate qui.'
  };
  const officialEquipment=['Basic Camera','Advanced Camera','Tether Launcher','Yank Grenade','Mountaineer’s Detector','Banjo','Harmonica'].map(en=>({
    id:en.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,'_'),
    name:names(en),description:officialEquipmentDescription,rftEvidence:officialEquipmentEvidence
  }));
  // Published guide recipes; retain upstream records when already present.
  const cameraRecipeEvidence={checkedAt:'2026-10-10',status:'published-guide',source:'https://beebom.com/arc-raiders-camera-guide/'};
  const cameraRecipes=[
    {id:'basic_camera',name:names('Basic Camera'),recipe:{plastic_parts:8,wire:1},description:({en:'Workbench: 8 Plastic Parts + 1 Wire. Published guide; not independently checked in-game.'}),rftEvidence:cameraRecipeEvidence},
    {id:'advanced_camera',name:names('Advanced Camera'),recipe:{camera_lens:1,calculator:1,electrical_components:1},description:({en:'Utility Station I, blueprint required: 1 Camera Lens + 1 Calculator + 1 Electrical Components. Published guide; not independently checked in-game.'}),rftEvidence:cameraRecipeEvidence}
  ];
  const amplifiedFamilies=["hairpin","kettle","rattler","burletta","il_toro","anvil","canto","osprey","rascal","renegade","bettina","hullcracker","aphelion","equalizer","jupiter"];
  const amplifiedCatalog=amplifiedFamilies.map(id=>{const title=id==='il_toro'?'Il Toro':id.charAt(0).toUpperCase()+id.slice(1);const en=title+' Amplified';return {id:id+'_amplified',name:names(en),type:'Weapon',description:({en:'Amplified weapon base configuration. Research, module, upgrade costs and availability must be checked in the weapon planner; not independently verified in-game.'}),rftEvidence:{checkedAt:'2026-10-25',status:'api-documented-not-game-confirmed',source:'https://arctracker.io/items/'+id+'_amplified'}}});
  const additions=[
    ...amplifiedCatalog,
    ...[{"id": "pressure_regulator", "name": {"de": "Pressure Regulator", "en": "Pressure Regulator", "fr": "Pressure Regulator", "es": "Pressure Regulator", "it": "Pressure Regulator"}, "type": "Material", "rarity": "Epic", "weightKg": 0.5, "stackSize": 3, "value": 5000, "description": {"de": "Community-Daten für Frozen Trail 2.0, geprüft am 13.10.2026; nicht im Spiel bestätigt. Recycling und Rezepte bleiben offen.", "en": "Community Frozen Trail 2.0 data checked on 2026-10-13; not verified in-game. Recycling and recipes remain unknown.", "fr": "Données communautaires Frozen Trail 2.0 consultées le 13/10/2026 ; non confirmées en jeu. Recyclage et recettes non renseignés.", "es": "Datos comunitarios Frozen Trail 2.0 revisados el 13/10/2026; sin confirmar en el juego. Reciclaje y recetas pendientes.", "it": "Dati della community Frozen Trail 2.0 consultati il 13/10/2026; non confermati nel gioco. Riciclo e ricette non compilati."}, "rftEvidence": {"checkedAt": "2026-10-13", "status": "community-generated-data-not-in-game-verified", "source": "https://github.com/baschny/arcraiders-raider-tools/tree/14501fbbccc12b93b019767706f6549ae729c59a/public/data/game"}}, {"id": "propellant_valve_assembly", "name": {"de": "Propellant Valve Assembly", "en": "Propellant Valve Assembly", "fr": "Propellant Valve Assembly", "es": "Propellant Valve Assembly", "it": "Propellant Valve Assembly"}, "type": "Material", "rarity": "Epic", "weightKg": 0.5, "stackSize": 3, "value": 5000, "description": {"de": "Community-Daten für Frozen Trail 2.0, geprüft am 13.10.2026; nicht im Spiel bestätigt. Recycling und Rezepte bleiben offen.", "en": "Community Frozen Trail 2.0 data checked on 2026-10-13; not verified in-game. Recycling and recipes remain unknown.", "fr": "Données communautaires Frozen Trail 2.0 consultées le 13/10/2026 ; non confirmées en jeu. Recyclage et recettes non renseignés.", "es": "Datos comunitarios Frozen Trail 2.0 revisados el 13/10/2026; sin confirmar en el juego. Reciclaje y recetas pendientes.", "it": "Dati della community Frozen Trail 2.0 consultati il 13/10/2026; non confermati nel gioco. Riciclo e ricette non compilati."}, "rftEvidence": {"checkedAt": "2026-10-13", "status": "community-generated-data-not-in-game-verified", "source": "https://github.com/baschny/arcraiders-raider-tools/tree/14501fbbccc12b93b019767706f6549ae729c59a/public/data/game"}}, {"id": "fluted_rotor_core", "name": {"de": "Fluted Rotor Core", "en": "Fluted Rotor Core", "fr": "Fluted Rotor Core", "es": "Fluted Rotor Core", "it": "Fluted Rotor Core"}, "type": "Material", "rarity": "Epic", "weightKg": 0.5, "stackSize": 3, "value": 5000, "description": {"de": "Community-Daten für Frozen Trail 2.0, geprüft am 13.10.2026; nicht im Spiel bestätigt. Recycling und Rezepte bleiben offen.", "en": "Community Frozen Trail 2.0 data checked on 2026-10-13; not verified in-game. Recycling and recipes remain unknown.", "fr": "Données communautaires Frozen Trail 2.0 consultées le 13/10/2026 ; non confirmées en jeu. Recyclage et recettes non renseignés.", "es": "Datos comunitarios Frozen Trail 2.0 revisados el 13/10/2026; sin confirmar en el juego. Reciclaje y recetas pendientes.", "it": "Dati della community Frozen Trail 2.0 consultati il 13/10/2026; non confermati nel gioco. Riciclo e ricette non compilati."}, "rftEvidence": {"checkedAt": "2026-10-13", "status": "community-generated-data-not-in-game-verified", "source": "https://github.com/baschny/arcraiders-raider-tools/tree/14501fbbccc12b93b019767706f6549ae729c59a/public/data/game"}}, {"id": "pneumatic_actuator", "name": {"de": "Pneumatic Actuator", "en": "Pneumatic Actuator", "fr": "Pneumatic Actuator", "es": "Pneumatic Actuator", "it": "Pneumatic Actuator"}, "type": "Material", "rarity": "Epic", "weightKg": 0.5, "stackSize": 3, "value": 5000, "description": {"de": "Community-Daten für Frozen Trail 2.0, geprüft am 13.10.2026; nicht im Spiel bestätigt. Recycling und Rezepte bleiben offen.", "en": "Community Frozen Trail 2.0 data checked on 2026-10-13; not verified in-game. Recycling and recipes remain unknown.", "fr": "Données communautaires Frozen Trail 2.0 consultées le 13/10/2026 ; non confirmées en jeu. Recyclage et recettes non renseignés.", "es": "Datos comunitarios Frozen Trail 2.0 revisados el 13/10/2026; sin confirmar en el juego. Reciclaje y recetas pendientes.", "it": "Dati della community Frozen Trail 2.0 consultati il 13/10/2026; non confermati nel gioco. Riciclo e ricette non compilati."}, "rftEvidence": {"checkedAt": "2026-10-13", "status": "community-generated-data-not-in-game-verified", "source": "https://github.com/baschny/arcraiders-raider-tools/tree/14501fbbccc12b93b019767706f6549ae729c59a/public/data/game"}}, {"id": "steel_cable", "name": {"de": "Steel Cable", "en": "Steel Cable", "fr": "Steel Cable", "es": "Steel Cable", "it": "Steel Cable"}, "type": "Material", "rarity": "Rare", "weightKg": 0.5, "stackSize": 5, "value": 270, "description": {"de": "Community-Daten für Frozen Trail 2.0, geprüft am 13.10.2026; nicht im Spiel bestätigt. Recycling und Rezepte bleiben offen.", "en": "Community Frozen Trail 2.0 data checked on 2026-10-13; not verified in-game. Recycling and recipes remain unknown.", "fr": "Données communautaires Frozen Trail 2.0 consultées le 13/10/2026 ; non confirmées en jeu. Recyclage et recettes non renseignés.", "es": "Datos comunitarios Frozen Trail 2.0 revisados el 13/10/2026; sin confirmar en el juego. Reciclaje y recetas pendientes.", "it": "Dati della community Frozen Trail 2.0 consultati il 13/10/2026; non confermati nel gioco. Riciclo e ricette non compilati."}, "rftEvidence": {"checkedAt": "2026-10-13", "status": "community-generated-data-not-in-game-verified", "source": "https://github.com/baschny/arcraiders-raider-tools/tree/14501fbbccc12b93b019767706f6549ae729c59a/public/data/game"}}, {"id": "epoxy_bucket", "name": {"de": "Epoxy Bucket", "en": "Epoxy Bucket", "fr": "Epoxy Bucket", "es": "Epoxy Bucket", "it": "Epoxy Bucket"}, "type": "Material", "rarity": "Rare", "weightKg": 0.5, "stackSize": 5, "value": 1000, "description": {"de": "Community-Daten für Frozen Trail 2.0, geprüft am 13.10.2026; nicht im Spiel bestätigt. Recycling und Rezepte bleiben offen.", "en": "Community Frozen Trail 2.0 data checked on 2026-10-13; not verified in-game. Recycling and recipes remain unknown.", "fr": "Données communautaires Frozen Trail 2.0 consultées le 13/10/2026 ; non confirmées en jeu. Recyclage et recettes non renseignés.", "es": "Datos comunitarios Frozen Trail 2.0 revisados el 13/10/2026; sin confirmar en el juego. Reciclaje y recetas pendientes.", "it": "Dati della community Frozen Trail 2.0 consultati il 13/10/2026; non confermati nel gioco. Riciclo e ricette non compilati."}, "rftEvidence": {"checkedAt": "2026-10-13", "status": "community-generated-data-not-in-game-verified", "source": "https://github.com/baschny/arcraiders-raider-tools/tree/14501fbbccc12b93b019767706f6549ae729c59a/public/data/game"}}, {"id": "hand_drill", "name": {"de": "Hand Drill", "en": "Hand Drill", "fr": "Hand Drill", "es": "Hand Drill", "it": "Hand Drill"}, "type": "Material", "rarity": "Rare", "weightKg": 0.5, "stackSize": 3, "value": 640, "description": {"de": "Community-Daten für Frozen Trail 2.0, geprüft am 13.10.2026; nicht im Spiel bestätigt. Recycling und Rezepte bleiben offen.", "en": "Community Frozen Trail 2.0 data checked on 2026-10-13; not verified in-game. Recycling and recipes remain unknown.", "fr": "Données communautaires Frozen Trail 2.0 consultées le 13/10/2026 ; non confirmées en jeu. Recyclage et recettes non renseignés.", "es": "Datos comunitarios Frozen Trail 2.0 revisados el 13/10/2026; sin confirmar en el juego. Reciclaje y recetas pendientes.", "it": "Dati della community Frozen Trail 2.0 consultati il 13/10/2026; non confermati nel gioco. Riciclo e ricette non compilati."}, "rftEvidence": {"checkedAt": "2026-10-13", "status": "community-generated-data-not-in-game-verified", "source": "https://github.com/baschny/arcraiders-raider-tools/tree/14501fbbccc12b93b019767706f6549ae729c59a/public/data/game"}}, {"id": "laser_level", "name": {"de": "Laser Level", "en": "Laser Level", "fr": "Laser Level", "es": "Laser Level", "it": "Laser Level"}, "type": "Material", "rarity": "Epic", "weightKg": 0.5, "stackSize": 3, "value": 2000, "description": {"de": "Community-Daten für Frozen Trail 2.0, geprüft am 13.10.2026; nicht im Spiel bestätigt. Recycling und Rezepte bleiben offen.", "en": "Community Frozen Trail 2.0 data checked on 2026-10-13; not verified in-game. Recycling and recipes remain unknown.", "fr": "Données communautaires Frozen Trail 2.0 consultées le 13/10/2026 ; non confirmées en jeu. Recyclage et recettes non renseignés.", "es": "Datos comunitarios Frozen Trail 2.0 revisados el 13/10/2026; sin confirmar en el juego. Reciclaje y recetas pendientes.", "it": "Dati della community Frozen Trail 2.0 consultati il 13/10/2026; non confermati nel gioco. Riciclo e ricette non compilati."}, "rftEvidence": {"checkedAt": "2026-10-13", "status": "community-generated-data-not-in-game-verified", "source": "https://github.com/baschny/arcraiders-raider-tools/tree/14501fbbccc12b93b019767706f6549ae729c59a/public/data/game"}}, {"id": "insulation_roll", "name": {"de": "Insulation Roll", "en": "Insulation Roll", "fr": "Insulation Roll", "es": "Insulation Roll", "it": "Insulation Roll"}, "type": "Material", "rarity": "Epic", "weightKg": 0.5, "stackSize": 3, "value": 3000, "description": {"de": "Community-Daten für Frozen Trail 2.0, geprüft am 13.10.2026; nicht im Spiel bestätigt. Recycling und Rezepte bleiben offen.", "en": "Community Frozen Trail 2.0 data checked on 2026-10-13; not verified in-game. Recycling and recipes remain unknown.", "fr": "Données communautaires Frozen Trail 2.0 consultées le 13/10/2026 ; non confirmées en jeu. Recyclage et recettes non renseignés.", "es": "Datos comunitarios Frozen Trail 2.0 revisados el 13/10/2026; sin confirmar en el juego. Reciclaje y recetas pendientes.", "it": "Dati della community Frozen Trail 2.0 consultati il 13/10/2026; non confermati nel gioco. Riciclo e ricette non compilati."}, "rftEvidence": {"checkedAt": "2026-10-13", "status": "community-generated-data-not-in-game-verified", "source": "https://github.com/baschny/arcraiders-raider-tools/tree/14501fbbccc12b93b019767706f6549ae729c59a/public/data/game"}}, {"id": "skulker_driver", "name": {"de": "Skulker Driver", "en": "Skulker Driver", "fr": "Skulker Driver", "es": "Skulker Driver", "it": "Skulker Driver"}, "type": "Material", "rarity": "Rare", "weightKg": 0.6, "stackSize": 3, "value": 1000, "description": {"de": "Community-Daten für Frozen Trail 2.0, geprüft am 13.10.2026; nicht im Spiel bestätigt. Recycling und Rezepte bleiben offen.", "en": "Community Frozen Trail 2.0 data checked on 2026-10-13; not verified in-game. Recycling and recipes remain unknown.", "fr": "Données communautaires Frozen Trail 2.0 consultées le 13/10/2026 ; non confirmées en jeu. Recyclage et recettes non renseignés.", "es": "Datos comunitarios Frozen Trail 2.0 revisados el 13/10/2026; sin confirmar en el juego. Reciclaje y recetas pendientes.", "it": "Dati della community Frozen Trail 2.0 consultati il 13/10/2026; non confermati nel gioco. Riciclo e ricette non compilati."}, "rftEvidence": {"checkedAt": "2026-10-13", "status": "community-generated-data-not-in-game-verified", "source": "https://github.com/baschny/arcraiders-raider-tools/tree/14501fbbccc12b93b019767706f6549ae729c59a/public/data/game"}}],
    ...officialEquipment.filter(item=>!['basic_camera','advanced_camera'].includes(item.id)),
    ...cameraRecipes,
    // Official 2.0 resources. Quantities, value, recycling and translations are unverified.
    ...[
      {id:'stencil_parts',en:'Stencil Parts',usage:'Used to apply weapon stencils'},
      {id:'amplified_fragments',en:'Amplified Fragments',usage:'Used to repair amplified weapons'}
    ].map(({id,en,usage})=>({id,name:names(en),description:({en:usage+'. Crafting and recycling amounts not yet verified.'}),rftEvidence:officialEquipmentEvidence})),
    {id:'grappling_hook',name:grappleText(0),type:'Quick Use',rarity:'Uncommon',recipe:{rope:2,cable_stripper:1,mechanical_components:1},description:grappleDescription,rftEvidence:grappleEvidence},
    ...['rope','cable_stripper','mechanical_components'].map((id,index)=>({id,name:grappleText(index+2),rftEvidence:grappleEvidence})),
    ...['radial_press','magnetic_accelerator','emperor_modulator'].map(id=>({id,name:editorName(id),rftEvidence:gunsmithEvidence})),
    {id:'planks',name:editorName('planks'),type:'Basic Material',rarity:'Common',weightKg:0.1,stackSize:50,value:100,description:material,rftEvidence:{checkedAt:'2026-10-09',status:'community-table',source:'https://arcraiders.wiki/wiki/Planks'}},
    {id:'sheet_metal',name:names('Sheet Metal'),type:'Basic Material',rarity:'Common',weightKg:0.1,stackSize:50,value:100,description:material,rftEvidence:{checkedAt:'2026-10-09',status:'community-table',source:'https://arcraiders.wiki/wiki/Sheet_Metal'}},
    // Item identities needed for Research Station II-IV goal references; no invented item properties.
    ...Object.entries({calculator:'Calculator',raider_logbook:'Raider Logbook',skulker_targeter:'Skulker Targeter',differential_microphone:'Differential Microphone',exodus_technical_handbook:'Exodus Technical Handbook',bully_fragmenter:'Bully Fragmenter',thermal_shaker:'Thermal Shaker',arc_data_module:'ARC Data Module',frigate_inductor:'Frigate Inductor'}).map(([id,en])=>({id,name:names(en),rftEvidence:{checkedAt:'2026-10-11',status:'community-data-not-in-game-verified',source:'https://thearcraiders.com/workshop/'}})),
    {id:'mini_pump',name:names('Mini Pump'),rftEvidence:provenance},
    {id:'battered_paperback',name:names('Battered Paperback'),rftEvidence:provenance},
    // User-provided in-game inspection and recycling confirmation, 2026-10-10.
    {id:'bantam_iii',name:names('Bantam III'),type:'Hand Cannon',rarity:'Uncommon',weightKg:3,value:4165,
      magazineSize:8,maxDurability:120,ammoType:'Heavy Ammo',fireMode:'Double-Action Trigger',arcArmorPenetration:'Strong',
      // Material name for Simple Gun Parts is confirmed, but its canonical catalog ID is not.
      // Keep both recycling amounts in descriptions until IDs are verified; do not invent references.
      description:{
        de:'Spielscreen bestätigt: Schwere Munition, Magazin 8, Double-Action-Abzug, starke ARC-Panzerungsdurchdringung. Stufe III: 29,4 % weniger Nachladezeit, 12,5 % erhöhte Streuungserholungszeit, 16,2 % weniger Streuung pro Schuss. Recycling: 3 Einfache Waffenteile + 3 Mechanische Komponenten. 63/120 war der Zustand der gezeigten Waffe, nicht der Maximalwert.',
        en:'In-game screenshot: Heavy Ammo, magazine 8, double-action trigger, strong ARC armor penetration. Level III: 29.4% reduced reload time, 12.5% increased spread recovery time, 16.2% reduced spread per shot. Recycles to 3 Simple Gun Parts + 3 Mechanical Components. 63/120 was the pictured weapon condition, not its maximum.',
        fr:'Capture du jeu : munitions lourdes, chargeur 8, double action, forte pénétration ARC. Niveau III : rechargement -29,4 %, récupération de dispersion +12,5 %, dispersion par tir -16,2 %. Recyclage : 3 pièces d’armes simples et 3 composants mécaniques.',
        es:'Captura del juego: munición pesada, cargador 8, doble acción, penetración ARC fuerte. Nivel III: recarga -29,4 %, recuperación de dispersión +12,5 %, dispersión por disparo -16,2 %. Reciclaje: 3 piezas de arma simples y 3 componentes mecánicos.',
        it:'Schermata di gioco: munizioni pesanti, caricatore 8, doppia azione, penetrazione ARC elevata. Livello III: ricarica -29,4%, recupero dispersione +12,5%, dispersione per colpo -16,2%. Riciclo: 3 parti arma semplici e 3 componenti meccanici.'
      },rftEvidence:{checkedAt:'2026-10-10',status:'user-in-game-screenshot-and-confirmation',source:'user-provided-game-screenshots'}},
    // Verified tier existence, but numeric stats and recipes are deliberately omitted.
    // These additive placeholders are not claims that current upstream catalog lacks the items.
    ...[
      {id:'bantam_ii',en:'Bantam II',type:'Hand Cannon'},
      {id:'bantam_iv',en:'Bantam IV',type:'Hand Cannon'},
      {id:'stiletto_i',en:'Stiletto I',type:'Battle Rifle'},
      {id:'stiletto_iii',en:'Stiletto III',type:'Battle Rifle'}
    ].map(({id,en,type})=>({
      id,name:names(en),type,
      description:Object.fromEntries(languages.map(lang=>[lang,'Frozen Trail 2.0 weapon tier. Crafting, upgrades, recycling and numeric weapon stats have not been verified.'])),
      rftEvidence:{checkedAt:'2026-10-13',status:'tier-existence-confirmed-values-unverified',source:'https://arcraiders.wiki/wiki/Category:Pages_using_Template:Weapon_upgrades'}
    })),
    {id:'bantam_i',name:names('Bantam I'),type:'Hand Cannon',rarity:'Uncommon',weightKg:3,value:3800,description:weaponDescription('Heavy Ammo · Magazine: 8'),rftEvidence:{...provenance,source:'https://beebom.com/how-to-get-bantam-in-arc-raiders/'}},
    {id:'stiletto_ii',name:names('Stiletto II'),type:'Battle Rifle',rarity:'Uncommon',weightKg:7,description:weaponDescription('Light Ammo · Magazine: 12'),rftEvidence:{...provenance,source:'https://beebom.com/how-to-get-stiletto-in-arc-raiders/'}},
    {id:'stiletto_iv',name:names('Stiletto IV'),type:'Battle Rifle',rarity:'Uncommon',description:weaponDescription('Cassio: 8 Candleberries · 2 Cable Stripper · 2 Mini Pump (2026-10-09)'),rftEvidence:{...provenance,source:'https://beebom.com/how-to-get-stiletto-in-arc-raiders/'}}
  ];
  const goalDefinitions=[
    {id:'rft_outpost_materials',de:'Aussenposten errichten – Materialphase',en:'Build Outpost – materials phase',fr:'Construire l’avant-poste – matériaux',es:'Construir el puesto avanzado – materiales',it:'Costruire l’avamposto – materiali',type:'hideout',rftEvidence:{checkedAt:'2026-10-09',status:'corroborated-community',source:'https://arcraiders.wiki/wiki/Outpost'},levels:[{level:1,other:outpostTasks.en[0],otherByLocale:taskLocale(0),requirements:[{itemId:'planks',quantity:3},{itemId:'sheet_metal',quantity:5},{itemId:'arc_alloy',quantity:10},{itemId:'advanced_electrical_components',quantity:3}]},{level:2,other:outpostTasks.en[1],otherByLocale:taskLocale(1),requirements:[]}]},
    {id:'rft_research_station',de:'Forschungsstation – Stufen I–IV',en:'Research Station – levels I–IV',fr:'Station de recherche – niveaux I–IV',es:'Estación de investigación – niveles I–IV',it:'Stazione di ricerca – livelli I–IV',type:'hideout',rftEvidence:{checkedAt:'2026-10-11',status:'community-data-not-in-game-verified',source:'https://thearcraiders.com/workshop/'},levels:[{level:1,requirements:[{itemId:'planks',quantity:35},{itemId:'battered_paperback',quantity:5},{itemId:'mini_pump',quantity:3}]},{level:2,requirements:[{itemId:'calculator',quantity:3},{itemId:'raider_logbook',quantity:3},{itemId:'skulker_targeter',quantity:5}]},{level:3,requirements:[{itemId:'differential_microphone',quantity:3},{itemId:'exodus_technical_handbook',quantity:3},{itemId:'bully_fragmenter',quantity:6}]},{level:4,requirements:[{itemId:'thermal_shaker',quantity:3},{itemId:'arc_data_module',quantity:3},{itemId:'frigate_inductor',quantity:1}]}]},
    {id:'rft_grappling_hook_craft',...grappleGoal,type:'hideout',rftEvidence:grappleEvidence,levels:[{level:1,requirements:[{itemId:'rope',quantity:2},{itemId:'cable_stripper',quantity:1},{itemId:'mechanical_components',quantity:1}]}]}
  ];
  const IDENTITY_KEY='arcFrozenTrailIdentities';
  const safeId=id=>typeof id==='string'&&/^[a-z0-9_-]{1,180}$/i.test(id)&&!['__proto__','constructor','prototype'].includes(id);
  const read=key=>{try{return JSON.parse(window.localStorage?.getItem(key)||'{}')}catch{return {}}};
  let aliases=new Map();
  const resolve=id=>aliases.get(id)||id;
  function references(records){
    const maps=new Set(['recipe','recyclesInto','salvagesInto','repairCost','upgradeCost','cost']);
    function visit(value,field){
      if(Array.isArray(value))return value.map(entry=>visit(entry));
      if(!value||typeof value!=='object')return value;
      const result={};
      for(const [key,valueEntry] of Object.entries(value)){
        const nextKey=maps.has(field)?resolve(key):key;
        const nextValue=['itemId','upgradesTo'].includes(key)&&typeof valueEntry==='string'?resolve(valueEntry):visit(valueEntry,key);
        if(Object.hasOwn(result,nextKey)){
          if(typeof result[nextKey]!=='number'||typeof nextValue!=='number')throw new Error('Conflicting item references');
          result[nextKey]+=nextValue;
        }else result[nextKey]=nextValue;
      }
      return result;
    }
    return records.map(record=>visit(record));
  }
  const weaponRecipeReferences={"bantam_i":{"name":"Bantam I","recipe":{"mechanical_components":4,"simple_gun_parts":4},"craftBench":"weapon_bench","blueprintLocked":true,"materialNames":{"mechanical_components":{"de":"Mechanische Komponenten","en":"Mechanical Components","fr":"Composants mécaniques","es":"Componentes mecánicos","it":"Componenti meccanici"},"simple_gun_parts":{"de":"Einfache Waffenteile","en":"Simple Gun Parts","fr":"Pièces de pistolet simples","es":"Piezas de arma básica","it":"Parti di pistole semplici"}},"evidence":{"source":"https://arctracker.io/items/bantam_i","apiSource":"https://arctracker.io/api/items","apiVersion":"1791948888742","status":"api-documented-not-game-confirmed"}},"stiletto_i":{"name":"Stiletto I","recipe":{"mechanical_components":4,"simple_gun_parts":4},"craftBench":"weapon_bench","blueprintLocked":true,"materialNames":{"mechanical_components":{"de":"Mechanische Komponenten","en":"Mechanical Components","fr":"Composants mécaniques","es":"Componentes mecánicos","it":"Componenti meccanici"},"simple_gun_parts":{"de":"Einfache Waffenteile","en":"Simple Gun Parts","fr":"Pièces de pistolet simples","es":"Piezas de arma básica","it":"Parti di pistole semplici"}},"evidence":{"source":"https://arctracker.io/items/stiletto_i","apiSource":"https://arctracker.io/api/items","apiVersion":"1791948888742","status":"api-documented-not-game-confirmed"}},"anvil_i":{"name":"Anvil I","recipe":{"advanced_mechanical_components":2,"hand_drill":3,"heavy_gun_parts":3},"craftBench":"weapon_bench","blueprintLocked":true,"materialNames":{"advanced_mechanical_components":{"de":"Fortschrittliche mechanische Komponenten","en":"Advanced Mechanical Components","fr":"Composants mécaniques avancés","es":"Componentes mecánicos avanzados","it":"Componenti meccanici avanzati"},"hand_drill":{"de":"Handbohrmaschine","en":"Hand Drill","fr":"Perceuse à main","es":"Taladro de mano","it":"Trapano manuale"},"heavy_gun_parts":{"de":"Teile für Waffe mit schwerer Munition","en":"Heavy Gun Parts","fr":"Pièces d'arme lourdes","es":"Piezas de arma pesada","it":"Parti di armi pesanti"}},"evidence":{"source":"https://arctracker.io/items/anvil_i","apiSource":"https://arctracker.io/api/items","apiVersion":"1791948888742","status":"api-documented-not-game-confirmed"}}};
  function extend(catalog,goals){
    const saved=read(IDENTITY_KEY),pins={},next=[],newAliases=new Map();
    const owned=read('arcOwned'),personal=read('arcPlanningPersonal'),raid=read('arcNextRaid');
    const referenced=id=>[owned,personal,raid].some(record=>record&&Object.hasOwn(record,id));
    const remaining=new Set(catalog);
    for(const addition of additions){
      const matches=catalog.filter(item=>item.id===addition.id||String(item.name?.en||item.en||item.name||'').toLowerCase()===addition.name.en.toLowerCase());
      const existing=matches.find(item=>item.id!==addition.id)||matches[0];
      const available=id=>safeId(id)&&!Object.values(pins).includes(id)&&!catalog.some(item=>item.id===id&&!matches.includes(item));
      const pinned=[saved?.[addition.id],referenced(addition.id)?addition.id:null,existing?.id,addition.id].find(available);
      if(!pinned)continue; // Never displace a different item or its existing saved identity.
      pins[addition.id]=pinned;newAliases.set(addition.id,pinned);
      for(const match of matches){newAliases.set(match.id,pinned);remaining.delete(match);}
      const item=structuredClone(existing||addition);
      // Fill missing camera recipes only; never replace a recipe from upstream.
      if(existing&&['basic_camera','advanced_camera'].includes(addition.id)&&item.recipe===undefined){item.recipe=structuredClone(addition.recipe);item.rftEvidence=addition.rftEvidence;}
      next.push({...item,id:pinned});
    }
    // Regular item recipes: fill missing data without replacing upstream records or IDs.
    const regularItems=[...remaining].map(item=>structuredClone(item));
    for(const item of next.concat(regularItems)){
      const ref=weaponRecipeReferences[item.id]||Object.values(weaponRecipeReferences).find(r=>r.name===String(item.name?.en||item.en||''));
      if(!ref)continue;
      if(item.recipe===undefined){item.recipe=structuredClone(ref.recipe);item.rftRecipeEvidence=ref.evidence;}
      else if(item.recipe&&typeof item.recipe==='object'&&!Array.isArray(item.recipe)&&JSON.stringify(Object.entries(item.recipe).sort())!==JSON.stringify(Object.entries(ref.recipe).sort())){
        // Preserve upstream values until the conflicting reference is verified.
        item.rftRecipeConflict={reference:structuredClone(ref.recipe),evidence:structuredClone(ref.evidence)};
      }
      item.rftRecipeMaterialNames=ref.materialNames;
      if(item.craftBench===undefined)item.craftBench=ref.craftBench;
      if(item.blueprintLocked===undefined)item.blueprintLocked=ref.blueprintLocked;
    }
    next.unshift(...regularItems);
    try{if(JSON.stringify(saved)!==JSON.stringify(pins))window.localStorage?.setItem(IDENTITY_KEY,JSON.stringify(pins))}catch{/* Keep catalog usable without storage. */}
    aliases=newAliases;
    const nextGoals=structuredClone(goals);
    const gunsmith=nextGoals.find(goal=>goal.id==='weapon_bench');
    if(gunsmith&&!gunsmith.levels.some(level=>level.level===4))gunsmith.levels.push({level:4,requirements:[{itemId:'radial_press',quantity:3},{itemId:'magnetic_accelerator',quantity:3},{itemId:'emperor_modulator',quantity:1}],rftEvidence:gunsmithEvidence});
    for(const definition of goalDefinitions)if(!nextGoals.some(goal=>goal.id===definition.id))nextGoals.push(structuredClone(definition));
    return {items:references(next),goals:references(nextGoals)};
  }
  window.RFTFrozenTrailData={extend,references,resolve};
})();
