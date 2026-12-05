// Frozen Trail community reference, checked 2026-12-05. No fetch or player-state writes.
// ARC Tracker factual fields: https://arctracker.io/api/quests (version 1796141304936).
// Quest names cross-checked with https://arcraiders.wiki/wiki/Quests and Embark 2.0/2.3.0.
// Omit disputed giver for Boarding the Frigate. Objective summaries are additive notes, not game text.
(()=>{
  const supplemental = [
  {
    "id": "a_path_not_yours",
    "trader": "Ermal",
    "requiredItemIds": [
      {
        "itemId": "broken_compass",
        "quantity": 1,
        "questItem": true
      }
    ],
    "grantedItemIds": [
      {
        "itemId": "zipline",
        "quantity": 2
      }
    ],
    "rewardItemIds": [
      {
        "itemId": "tellurion",
        "quantity": 1
      },
      {
        "itemId": "magnet",
        "quantity": 2
      },
      {
        "itemId": "battery",
        "quantity": 2
      },
      {
        "itemId": "power_cable",
        "quantity": 2
      }
    ],
    "xp": 2500,
    "map": [
      "the_blue_gate"
    ],
    "name": {
      "de": "Dieser Weg ist nicht deiner",
      "en": "A Path Not Yours",
      "fr": "Un chemin qui n'est pas le vôtre",
      "es": "Un camino ajeno",
      "it": "Un percorso che non è tuo"
    },
    "objectives": [],
    "rftSupplement": true
  },
  {
    "id": "bait_fetch_blast",
    "trader": "Apollo",
    "requiredItemIds": [
      {
        "itemId": "bully_fragmenter",
        "quantity": 1
      }
    ],
    "grantedItemIds": [
      {
        "itemId": "showstopper",
        "quantity": 3
      },
      {
        "itemId": "barricade_kit",
        "quantity": 2
      },
      {
        "itemId": "medium_shield",
        "quantity": 1
      },
      {
        "itemId": "looting_mk3_survivor",
        "quantity": 1
      }
    ],
    "rewardItemIds": [
      {
        "itemId": "bully_fragmenter",
        "quantity": 1
      },
      {
        "itemId": "wolfpack",
        "quantity": 1
      }
    ],
    "xp": 10000,
    "map": [
      "pendola_pass"
    ],
    "name": {
      "de": "Ködern, Ranholen, Sprengen",
      "en": "Bait, Fetch, Blast",
      "fr": "Appâter, ramasser, détruire",
      "es": "Atraer, recoger, detonar",
      "it": "Esca, recupera, spara"
    },
    "objectives": [],
    "rftSupplement": true
  },
  {
    "id": "belly_of_the_beast",
    "trader": "Shani",
    "requiredItemIds": [
      {
        "itemId": "emperor_gateway_conduit",
        "quantity": 1
      },
      {
        "itemId": "emperor_modulator",
        "quantity": 1
      }
    ],
    "grantedItemIds": [
      {
        "itemId": "grappling_hook",
        "quantity": 1
      }
    ],
    "rewardItemIds": [
      {
        "itemId": "snap_hook",
        "quantity": 1
      },
      {
        "itemId": "pendola_pass_observatory_key",
        "quantity": 1
      },
      {
        "itemId": "shield_recharger",
        "quantity": 3
      },
      {
        "itemId": "sterilized_bandage",
        "quantity": 3
      }
    ],
    "xp": 10000,
    "map": [
      "pendola_pass"
    ],
    "name": {
      "de": "Im Bauch der Bestie",
      "en": "Belly of the Beast",
      "fr": "Au cœur de la bête",
      "es": "En la boca del lobo",
      "it": "Ventre della bestia"
    },
    "objectives": [],
    "rftSupplement": true
  },
  {
    "id": "boarding_the_frigate",
    "grantedItemIds": [
      {
        "itemId": "seeker_grenade",
        "quantity": 1
      },
      {
        "itemId": "grappling_hook",
        "quantity": 1
      },
      {
        "itemId": "barricade_kit",
        "quantity": 1
      },
      {
        "itemId": "lure_grenade",
        "quantity": 2
      }
    ],
    "rewardItemIds": [
      {
        "itemId": "snap_hook",
        "quantity": 1
      },
      {
        "itemId": "wolfpack",
        "quantity": 1
      },
      {
        "itemId": "rascal_i",
        "quantity": 1
      },
      {
        "itemId": "launcher_ammo",
        "quantity": 3
      }
    ],
    "xp": 10000,
    "name": {
      "de": "Die Fregatte entern",
      "en": "Boarding the Frigate",
      "fr": "Abordage de la Frégate",
      "es": "Abordar la fragata",
      "it": "Abbordaggio della Fregata"
    },
    "objectives": [],
    "rftSupplement": true
  },
  {
    "id": "celestes_childhood_drawings",
    "trader": "Lance",
    "rewardItemIds": [
      {
        "itemId": "sterilized_bandage",
        "quantity": 3
      }
    ],
    "xp": 5000,
    "map": [
      "riven_tide"
    ],
    "name": {
      "de": "Celestes Kinderzeichnungen",
      "en": "Celeste’s Childhood Drawings",
      "fr": "Les dessins d'enfance de Celeste",
      "es": "Dibujos infantiles de Celeste",
      "it": "Disegni d'infanzia di Celeste"
    },
    "objectives": [],
    "rftSupplement": true
  },
  {
    "id": "celestes_teenage_rebellion",
    "trader": "Celeste",
    "rewardItemIds": [
      {
        "itemId": "heavy_shield",
        "quantity": 1
      },
      {
        "itemId": "looting_mk2",
        "quantity": 1
      }
    ],
    "xp": 5000,
    "map": [
      "riven_tide"
    ],
    "name": {
      "de": "Celestes Teenagerrebellion",
      "en": "Celeste's Teenage Rebellion",
      "fr": "La crise d'ado de Celeste",
      "es": "Adolescencia rebelde de Celeste",
      "it": "Ribellione adolescenziale di Celeste"
    },
    "objectives": [],
    "rftSupplement": true
  },
  {
    "id": "clean_hands",
    "trader": "Ermal",
    "requiredItemIds": [
      {
        "itemId": "equatorial_sundial",
        "quantity": 1
      }
    ],
    "rewardItemIds": [
      {
        "itemId": "sextant",
        "quantity": 1
      },
      {
        "itemId": "shield_recharger",
        "quantity": 1
      },
      {
        "itemId": "battered_paperback",
        "quantity": 1
      }
    ],
    "xp": 5000,
    "map": [
      "pendola_pass"
    ],
    "name": {
      "de": "Saubere Hände",
      "en": "Clean Hands",
      "fr": "Mains propres",
      "es": "Manos limpias",
      "it": "Mani pulite"
    },
    "objectives": [
      {
        "en": "Locate the Nomad Camp below the Railyard.",
        "de": "Finde das Nomadenlager unter dem Rangierbahnhof."
      },
      {
        "en": "Recover the Equatorial Sundial in the camp.",
        "de": "Berge die Äquatorial-Sonnenuhr im Lager."
      },
      {
        "en": "Take the sundial to the top of the church in Old Town.",
        "de": "Bring die Sonnenuhr hoch zur Kirche in der Altstadt."
      },
      {
        "en": "Hand the sundial over to the Nomadic Envoy.",
        "de": "Übergib die Sonnenuhr dem nomadischen Gesandten."
      }
    ],
    "rftSupplement": true
  },
  {
    "id": "disrupting_the_frigate",
    "trader": "Celeste",
    "grantedItemIds": [
      {
        "itemId": "powered_descender",
        "quantity": 1
      },
      {
        "itemId": "vita_spray",
        "quantity": 1
      }
    ],
    "rewardItemIds": [
      {
        "itemId": "hullcracker_i",
        "quantity": 1
      }
    ],
    "xp": 10000,
    "name": {
      "de": "Die Fregatte außer Gefecht setzen",
      "en": "Disrupting the Frigate",
      "fr": "Perturber la Frégate",
      "es": "Desestabilizar la fragata",
      "it": "Sabotare la fregata"
    },
    "objectives": [],
    "rftSupplement": true
  },
  {
    "id": "divided",
    "trader": "Ermal",
    "rewardItemIds": [
      {
        "itemId": "durable_cloth",
        "quantity": 2
      },
      {
        "itemId": "magnet",
        "quantity": 2
      },
      {
        "itemId": "music_box",
        "quantity": 1
      },
      {
        "itemId": "rusted_gear",
        "quantity": 1
      }
    ],
    "xp": 2500,
    "map": [
      "pendola_pass"
    ],
    "name": {
      "de": "Geteilter Meinung",
      "en": "Divided",
      "fr": "Division",
      "es": "Divididos",
      "it": "Divisi"
    },
    "objectives": [],
    "rftSupplement": true
  },
  {
    "id": "empathetic_prototypes",
    "trader": "Lance",
    "requiredItemIds": [
      {
        "itemId": "project_pathos_empathy_core",
        "quantity": 1,
        "questItem": true
      }
    ],
    "grantedItemIds": [
      {
        "itemId": "grappling_hook",
        "quantity": 1
      }
    ],
    "rewardItemIds": [
      {
        "itemId": "canto_i",
        "quantity": 1
      },
      {
        "itemId": "vita_shot",
        "quantity": 2
      }
    ],
    "xp": 5000,
    "map": [
      "the_spaceport"
    ],
    "name": {
      "de": "Empathische Prototypen",
      "en": "Empathetic Prototypes",
      "fr": "Prototypes empathiques",
      "es": "Prototipos empáticos",
      "it": "Prototipi empatici"
    },
    "objectives": [],
    "rftSupplement": true
  },
  {
    "id": "exploring_pendola_pass",
    "trader": "Celeste",
    "grantedItemIds": [
      {
        "itemId": "zipline",
        "quantity": 3
      }
    ],
    "rewardItemIds": [
      {
        "itemId": "breathtaking_snow_globe",
        "quantity": 1
      },
      {
        "itemId": "medium_shield",
        "quantity": 1
      },
      {
        "itemId": "osprey_i",
        "quantity": 1
      }
    ],
    "xp": 5000,
    "map": [
      "pendola_pass"
    ],
    "name": {
      "de": "Den Pendola-Pass erkunden",
      "en": "Exploring Pendola Pass",
      "fr": "Exploration du Col de Pendola",
      "es": "Explorar el Paso Pendola",
      "it": "Esplorazione del Passo di Pendola"
    },
    "objectives": [],
    "rftSupplement": true
  },
  {
    "id": "home_to_roost",
    "trader": "Shani",
    "rewardItemIds": [
      {
        "itemId": "surge_shield_recharger",
        "quantity": 1
      },
      {
        "itemId": "sterilized_bandage",
        "quantity": 2
      },
      {
        "itemId": "antiseptic",
        "quantity": 2
      }
    ],
    "xp": 5000,
    "map": [
      "the_blue_gate"
    ],
    "name": {
      "de": "Aufgeschlagenes Quartier",
      "en": "Home to Roost",
      "fr": "Retour au bercail",
      "es": "De vuelta al nido",
      "it": "Ritorno al nido"
    },
    "objectives": [],
    "rftSupplement": true
  },
  {
    "id": "nothing_gained",
    "trader": "Apollo",
    "requiredItemIds": [
      {
        "itemId": "queen_reactor",
        "quantity": 1
      },
      {
        "itemId": "matriarch_reactor",
        "quantity": 1
      }
    ],
    "grantedItemIds": [
      {
        "itemId": "deadline",
        "quantity": 2
      }
    ],
    "rewardItemIds": [
      {
        "itemId": "queen_reactor",
        "quantity": 1
      },
      {
        "itemId": "matriarch_reactor",
        "quantity": 1
      },
      {
        "itemId": "bettina_iii",
        "quantity": 1
      }
    ],
    "xp": 10000,
    "name": {
      "de": "Nichts gewonnen",
      "en": "Nothing Gained",
      "fr": "Qui ne tente rien",
      "es": "No hay recompensa",
      "it": "Nulla di guadagnato"
    },
    "objectives": [],
    "rftSupplement": true
  },
  {
    "id": "nothing_ventured",
    "trader": "Apollo",
    "requiredItemIds": [
      {
        "itemId": "comet_igniter",
        "quantity": 3
      },
      {
        "itemId": "rocketeer_driver",
        "quantity": 3
      },
      {
        "itemId": "arc_circuitry",
        "quantity": 6
      },
      {
        "itemId": "arc_motion_core",
        "quantity": 6
      }
    ],
    "grantedItemIds": [
      {
        "itemId": "magnetic_accelerator",
        "quantity": 1
      },
      {
        "itemId": "heavy_gun_parts",
        "quantity": 3
      },
      {
        "itemId": "exodus_modules",
        "quantity": 1
      }
    ],
    "rewardItemIds": [
      {
        "itemId": "deadline",
        "quantity": 1
      },
      {
        "itemId": "wolfpack",
        "quantity": 1
      }
    ],
    "xp": 8000,
    "name": {
      "de": "Nichts gewagt",
      "en": "Nothing Ventured",
      "fr": "N'a rien",
      "es": "Sin riesgo",
      "it": "Chi non risica non rosica"
    },
    "objectives": [],
    "rftSupplement": true
  },
  {
    "id": "ruins_and_reverberations",
    "trader": "Celeste",
    "requiredItemIds": [
      {
        "itemId": "spotter_relay",
        "quantity": 1
      }
    ],
    "grantedItemIds": [
      {
        "itemId": "grappling_hook",
        "quantity": 1
      }
    ],
    "rewardItemIds": [
      {
        "itemId": "smoke_grenade",
        "quantity": 2
      },
      {
        "itemId": "looting_mk3_safekeeper",
        "quantity": 1
      },
      {
        "itemId": "electrical_components",
        "quantity": 3
      },
      {
        "itemId": "speaker_component",
        "quantity": 2
      }
    ],
    "xp": 5000,
    "map": [
      "pendola_pass"
    ],
    "name": {
      "de": "Ruinen und Rückhall",
      "en": "Ruins and Reverberations",
      "fr": "Ruines et résonances",
      "es": "Ruinas y reverberaciones",
      "it": "Rovine e riverberi"
    },
    "objectives": [],
    "rftSupplement": true
  },
  {
    "id": "sizing_things_up",
    "trader": "Celeste",
    "requiredItemIds": [
      {
        "itemId": "arc_conductive_coupler",
        "quantity": 1
      }
    ],
    "grantedItemIds": [
      {
        "itemId": "basic_camera",
        "quantity": 1
      }
    ],
    "rewardItemIds": [
      {
        "itemId": "adrenaline_shot",
        "quantity": 3
      },
      {
        "itemId": "exodus_technical_handbook",
        "quantity": 1
      },
      {
        "itemId": "bettina_i",
        "quantity": 1
      },
      {
        "itemId": "heavy_ammo",
        "quantity": 60
      }
    ],
    "xp": 5000,
    "map": [
      "pendola_pass"
    ],
    "name": {
      "de": "Die Lage einschätzen",
      "en": "Sizing Things Up",
      "fr": "Évaluer la situation",
      "es": "Tanteando el terreno",
      "it": "Valutare le dimensioni"
    },
    "objectives": [],
    "rftSupplement": true
  },
  {
    "id": "someone_elses_shoes",
    "trader": "Celeste",
    "rewardItemIds": [
      {
        "itemId": "stella_montis_medical_storage_key",
        "quantity": 1
      },
      {
        "itemId": "herbal_bandage",
        "quantity": 3
      },
      {
        "itemId": "shield_recharger",
        "quantity": 2
      }
    ],
    "xp": 5000,
    "map": [
      "stella_montis"
    ],
    "name": {
      "de": "In fremden Schuhen",
      "en": "Someone Else's Shoes",
      "fr": "Dans les chaussures de quelqu'un d'autre",
      "es": "En la piel de otra persona",
      "it": "Nei panni di qualcun altro"
    },
    "objectives": [],
    "rftSupplement": true
  },
  {
    "id": "taking_stock",
    "trader": "Ermal",
    "requiredItemIds": [
      {
        "itemId": "industrial_battery",
        "quantity": 3
      }
    ],
    "grantedItemIds": [
      {
        "itemId": "basic_camera",
        "quantity": 1
      }
    ],
    "rewardItemIds": [
      {
        "itemId": "jolt_mine",
        "quantity": 2
      },
      {
        "itemId": "advanced_electrical_components",
        "quantity": 1
      }
    ],
    "xp": 8000,
    "map": [
      "stella_montis",
      "the_spaceport",
      "dam_battlegrounds",
      "buried_city"
    ],
    "name": {
      "de": "Bestandsaufnahme",
      "en": "Taking Stock",
      "fr": "Faire le point",
      "es": "Haciendo balance",
      "it": "Il punto della situazione"
    },
    "objectives": [],
    "rftSupplement": true
  },
  {
    "id": "the_first_nomads",
    "trader": "Shani",
    "rewardItemIds": [
      {
        "itemId": "bobcat_i",
        "quantity": 1
      },
      {
        "itemId": "surge_coil",
        "quantity": 3
      },
      {
        "itemId": "tactical_mk3_healing",
        "quantity": 1
      }
    ],
    "xp": 8000,
    "map": [
      "the_spaceport",
      "the_blue_gate",
      "stella_montis"
    ],
    "name": {
      "de": "Die ersten Nomaden",
      "en": "The First Nomads",
      "fr": "Les premiers nomades",
      "es": "Los primeros nómadas",
      "it": "I primi Nomadi"
    },
    "objectives": [],
    "rftSupplement": true
  },
  {
    "id": "to_the_skies",
    "trader": "Apollo",
    "requiredItemIds": [
      {
        "itemId": "arc_performance_steel",
        "quantity": 1
      },
      {
        "itemId": "pop_trigger",
        "quantity": 1
      },
      {
        "itemId": "arc_synthetic_resin",
        "quantity": 1
      },
      {
        "itemId": "arc_thermo_lining",
        "quantity": 1
      }
    ],
    "rewardItemIds": [
      {
        "itemId": "arc_performance_steel",
        "quantity": 3
      },
      {
        "itemId": "arc_thermo_lining",
        "quantity": 3
      },
      {
        "itemId": "arc_synthetic_resin",
        "quantity": 3
      }
    ],
    "xp": 8000,
    "name": {
      "de": "Gen Himmel",
      "en": "To The Skies",
      "fr": "Vers les cieux",
      "es": "Hacia el cielo",
      "it": "Verso i cieli"
    },
    "objectives": [
      {
        "en": "Scan a crashed ARC Probe and an ARC Courier.",
        "de": "Scanne je eine abgestürzte ARC-Sonde und einen ARC-Kurier."
      },
      {
        "en": "Locate a gondola prototype and install the four required components at one location only.",
        "de": "Finde einen Gondelprototyp und verbaue die vier geforderten Teile an einem einzigen Standort."
      },
      {
        "en": "Activate that gondola prototype.",
        "de": "Aktiviere diesen Gondelprototyp."
      }
    ],
    "rftSupplement": true
  },
  {
    "id": "tracks_of_the_beast",
    "trader": "Shani",
    "requiredItemIds": [
      {
        "itemId": "skulker_targeter",
        "quantity": 1
      }
    ],
    "grantedItemIds": [
      {
        "itemId": "lure_grenade",
        "quantity": 2
      },
      {
        "itemId": "adrenaline_shot",
        "quantity": 3
      }
    ],
    "rewardItemIds": [
      {
        "itemId": "showstopper",
        "quantity": 3
      },
      {
        "itemId": "grappling_hook",
        "quantity": 1
      }
    ],
    "xp": 5000,
    "map": [
      "pendola_pass"
    ],
    "name": {
      "de": "Spuren der Bestie",
      "en": "Tracks of the Beast",
      "fr": "Sur les traces de la bête",
      "es": "Rastros de la bestia",
      "it": "Tracce della bestia"
    },
    "objectives": [],
    "rftSupplement": true
  },
  {
    "id": "when_everything_falls",
    "trader": "Shani",
    "grantedItemIds": [
      {
        "itemId": "basic_camera",
        "quantity": 1
      }
    ],
    "rewardItemIds": [
      {
        "itemId": "stiletto_i",
        "quantity": 1
      },
      {
        "itemId": "light_ammo",
        "quantity": 100
      },
      {
        "itemId": "adrenaline_shot",
        "quantity": 3
      },
      {
        "itemId": "silencer_i",
        "quantity": 1
      }
    ],
    "xp": 5000,
    "map": [
      "the_spaceport"
    ],
    "name": {
      "de": "Wenn alles fällt",
      "en": "When Everything Falls",
      "fr": "Quand tout s'effondre",
      "es": "Cuando todo se desmorona",
      "it": "Quando tutto crolla"
    },
    "objectives": [
      {
        "en": "In Spaceport, head to the Water Towers.",
        "de": "Gehe im Spaceport zu den Wassertürmen."
      },
      {
        "en": "Use the camera for the security booth, reinforced bus and breach in the wall.",
        "de": "Fotografiere das Sicherheitshäuschen, den verstärkten Bus und die Mauerlücke."
      },
      {
        "en": "Photograph the security room of the Arrival Building.",
        "de": "Fotografiere den Sicherheitsraum im Ankunftsgebäude."
      },
      {
        "en": "At the Launch Towers, photograph Port A, the control room and the launch platform.",
        "de": "Fotografiere an den Starttürmen Hafen A, den Kontrollraum und die Startplattform."
      }
    ],
    "rftSupplement": true
  },
  {
    "id": "wires_crossed",
    "trader": "Celeste",
    "requiredItemIds": [
      {
        "itemId": "snitch_scanner",
        "quantity": 1
      },
      {
        "itemId": "surveyor_vault",
        "quantity": 1
      },
      {
        "itemId": "sentinel_firing_core",
        "quantity": 1
      }
    ],
    "rewardItemIds": [
      {
        "itemId": "electrical_components",
        "quantity": 3
      },
      {
        "itemId": "renegade_i",
        "quantity": 1
      },
      {
        "itemId": "zipline",
        "quantity": 2
      },
      {
        "itemId": "crash_mat",
        "quantity": 2
      }
    ],
    "xp": 8000,
    "map": [
      "buried_city",
      "the_spaceport",
      "the_blue_gate"
    ],
    "name": {
      "de": "Kabelkreuzung",
      "en": "Wires Crossed",
      "fr": "Les fils se croisent",
      "es": "Cables cruzados",
      "it": "Fili incrociati"
    },
    "objectives": [],
    "rftSupplement": true
  }
];
  const title = q => (q?.name?.en||'').toLowerCase().replace(/[^a-z0-9]/g,'');
  function merge(quests){
    if(!Array.isArray(quests))return [];
    const ids=new Set(quests.map(q=>q?.id));
    const titles=new Set(quests.map(title).filter(Boolean));
    return [...quests,...supplemental.filter(q=>!ids.has(q.id)&&!titles.has(title(q)))];
  }
  window.RFTQuestSupplement=Object.freeze({merge});
})();
