// Presentation-only labels. These are tool translations, not claimed in-game names.
(()=>{
  'use strict';
  const locales=['de','en','fr','es','it'];
  const terms={
    'Gunsmith':['Waffenschmied','Gunsmith','Armurier','Armero','Armaiolo'],
    'Straight Bolt':['Gerader Verschluss','Straight Bolt','Culasse droite','Cerrojo recto','Otturatore diritto'],
    'Incendiary Grenade':['Brandgranate','Incendiary Grenade','Grenade incendiaire','Granada incendiaria','Granata incendiaria'],
    'Amplified':['Verstärkt','Amplified','Amplifié','Amplificada','Potenziata'],
    'Pressure Regulator':['Druckregler','Pressure Regulator','Régulateur de pression','Regulador de presión','Regolatore di pressione'],
    'Propellant Valve Assembly':['Treibstoffventil-Baugruppe','Propellant Valve Assembly','Ensemble de vannes de propergol','Conjunto de válvulas de propelente','Gruppo valvola del propellente'],
    'Fluted Rotor Core':['Genuteter Rotorkern','Fluted Rotor Core','Noyau de rotor cannelé','Núcleo de rotor estriado','Nucleo del rotore scanalato'],
    'Pneumatic Actuator':['Pneumatischer Aktuator','Pneumatic Actuator','Actionneur pneumatique','Actuador neumático','Attuatore pneumatico'],
    'Incendiary Rounds':['Brandmunition','Incendiary Rounds','Munitions incendiaires','Munición incendiaria','Munizioni incendiarie'],
    'Tracker Rounds':['Ortungsmunition','Tracker Rounds','Munitions de pistage','Munición de rastreo','Munizioni traccianti'],
    'Semi-Auto':['Halbautomatik','Semi-Auto','Tir semi-automatique','Disparo semiautomático','Tiro semiautomatico'],
    'Sprint Shooting':['Schießen beim Sprinten','Sprint Shooting','Tir en sprint','Disparo al esprintar','Tiro in corsa'],
    'X Rounds':['X-Munition','X Rounds','Munitions X','Munición X','Munizioni X'],
    'Full-Auto':['Vollautomatik','Full-Auto','Tir automatique','Disparo automático','Tiro automatico'],
    'Anti-Shield':['Schildbrechend','Anti-Shield','Anti-bouclier','Antiescudos','Contro gli scudi'],
    'Drum Mag':['Trommelmagazin','Drum Mag','Chargeur tambour','Cargador de tambor','Caricatore a tamburo'],
    'More Reload':['Verbessertes Nachladen','More Reload','Rechargement amélioré','Recarga mejorada','Ricarica migliorata'],
    'Burst-Fire':['Feuerstoß','Burst-Fire','Tir en rafale','Tiro en ráfaga','Tiro a raffica'],
    'Increased Burst':['Längerer Feuerstoß','Increased Burst','Rafale prolongée','Ráfaga prolongada','Raffica prolungata'],
    'Slug Rounds':['Flintenlaufgeschosse','Slug Rounds','Balles de fusil à pompe','Balas para escopeta','Palle per fucile a pompa'],
    'Anvil Splitter':['Anvil-Spalter','Anvil Splitter','Diviseur Anvil','Divisor Anvil','Divisore Anvil'],
    'Carbine Conversion':['Karabiner-Umbau','Carbine Conversion','Conversion en carabine','Conversión a carabina','Conversione in carabina'],
    'Anti Weak Point':['Gegen Schwachstellen','Anti Weak Point','Contre les points faibles','Contra puntos débiles','Contro i punti deboli'],
    'High Velocity':['Hohe Geschossgeschwindigkeit','High Velocity','Haute vitesse','Alta velocidad','Alta velocità'],
    'Scoped':['Mit Zielfernrohr','Scoped','Avec lunette','Con mira telescópica','Con ottica'],
    'Bigger Mag':['Größeres Magazin','Bigger Mag','Chargeur agrandi','Cargador ampliado','Caricatore ampliato'],
    'Mag Reload':['Magazinwechsel','Mag Reload','Changement de chargeur','Cambio de cargador','Cambio caricatore'],
    'Charged Burst':['Aufgeladener Feuerstoß','Charged Burst','Rafale chargée','Ráfaga cargada','Raffica caricata'],
    'Ramping Damage':['Ansteigender Schaden','Ramping Damage','Dégâts croissants','Daño creciente','Danno crescente'],
    'Ergonomic Bolt':['Ergonomischer Verschluss','Ergonomic Bolt','Culasse ergonomique','Cerrojo ergonómico','Otturatore ergonomico'],
    'Beam Resonance Tech':['Strahlresonanztechnik','Beam Resonance Tech','Technologie de résonance du faisceau','Tecnología de resonancia del haz','Tecnologia di risonanza del fascio'],
    'Burst Assembly Recovery':['Bergung der Feuerstoß-Baugruppe','Burst Assembly Recovery','Récupération du mécanisme de rafale','Recuperación del mecanismo de ráfaga','Recupero del meccanismo di raffica'],
    'Embedded Blast Engineering':['Technik integrierter Sprengladungen','Embedded Blast Engineering','Ingénierie des charges intégrées','Ingeniería de cargas integradas','Ingegneria delle cariche integrate'],
    'Extended Burst Cycles':['Verlängerte Feuerstoßzyklen','Extended Burst Cycles','Cycles de rafale prolongés','Ciclos de ráfaga prolongados','Cicli di raffica prolungati'],
    'High-Voltage Exposure':['Hochspannungsexposition','High-Voltage Exposure','Exposition à haute tension','Exposición a alta tensión','Esposizione ad alta tensione'],
    'Magazine Geometry 101':['Grundlagen der Magazingeometrie','Magazine Geometry 101','Bases de la géométrie des chargeurs','Fundamentos de la geometría de cargadores','Basi della geometria dei caricatori'],
    'Mobile-Fire Grip Fittings':['Griffmontage für Schüsse in Bewegung','Mobile-Fire Grip Fittings','Montage de poignées pour le tir en mouvement','Montaje de empuñaduras para disparar en movimiento','Montaggio delle impugnature per il tiro in movimento'],
    'Shield Stress Testing':['Schildbelastungstests','Shield Stress Testing','Essais de résistance des boucliers','Pruebas de resistencia de escudos','Prove di resistenza degli scudi'],
    'Solid-Core Casting Tech':['Gusstechnik für Vollkerne','Solid-Core Casting Tech','Technique de moulage à noyau plein','Técnica de fundición de núcleo macizo','Tecnica di fusione a nucleo pieno'],
    'Targeted Component Trial':['Gezielte Bauteilprüfung','Targeted Component Trial','Essai ciblé de composants','Prueba dirigida de componentes','Prova mirata dei componenti'],
    'Thermite-Tipped Rounds':['Munition mit Thermitspitze','Thermite-Tipped Rounds','Munitions à pointe de thermite','Munición con punta de termita','Munizioni con punta di termite'],
    'Top Mounted Optics Retrofittings':['Nachrüstung oben montierter Optik','Top Mounted Optics Retrofittings','Adaptation des optiques montées sur le dessus','Adaptación de ópticas de montaje superior','Adattamento delle ottiche con montaggio superiore'],
    'Trigger Reset Systems':['Abzugsrückstellsysteme','Trigger Reset Systems','Systèmes de réarmement de la détente','Sistemas de rearme del gatillo','Sistemi di ripristino del grilletto'],
    'Action Economy':['Effizienter Bewegungsablauf','Action Economy','Économie des mouvements','Economía de movimientos','Economia dei movimenti'],
    'Compact Combustion Charges':['Kompakte Verbrennungsladungen','Compact Combustion Charges','Charges de combustion compactes','Cargas de combustión compactas','Cariche di combustione compatte']
  };
  const tasks={
    action_economy:['Verursache in einem Einsatz 1.000 Schaden mit einer Hairpin','Deal 1,000 damage with a Hairpin in one raid','Infligez 1 000 points de dégâts avec un Hairpin en un seul raid','Inflige 1000 puntos de daño con una Hairpin en una sola incursión','Infliggi 1.000 danni con una Hairpin in una sola incursione'],
    compact_combustion_charges:['Verursache 3.000 Schaden mit Brandgranaten; Ausrüstungsvorgabe nicht vollständig geklärt','Deal 3,000 damage with Blaze Grenades; loadout requirement not fully resolved','Infligez 3 000 points de dégâts avec des grenades incendiaires ; condition d’équipement non entièrement vérifiée','Inflige 3000 puntos de daño con granadas incendiarias; requisito de equipo sin confirmar por completo','Infliggi 3.000 danni con granate incendiarie; requisito di equipaggiamento non del tutto chiarito']
  };
  const task=(record,locale)=>(Object.hasOwn(tasks,record.id)?tasks[record.id][locales.indexOf(locale)]:null)||record.tasks?.[locale]||record.tasks?.en||'';
  const byId={
    pressure_regulator:'Pressure Regulator',
    propellant_valve_assembly:'Propellant Valve Assembly',
    fluted_rotor_core:'Fluted Rotor Core',
    pneumatic_actuator:'Pneumatic Actuator'
  };
  const local=(label,locale)=>Object.hasOwn(terms,label)?terms[label][locales.indexOf(locale)]||terms[label][1]:null;
  const label=(value,locale)=>local(value==='Anti Shield'?'Anti-Shield':value,locale)||value;
  const item=(id,locale)=>Object.hasOwn(byId,id)?local(byId[id],locale):null;
  window.RFTWeaponCopy={label,item,task};
})();
