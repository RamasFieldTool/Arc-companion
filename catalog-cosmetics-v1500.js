// Supplemental weapon stencil records for V15.00.00.
// Stencil names are searchable; unverified values and compatibility are omitted.
(()=>{
  const baseExtend=window.RFTFrozenTrailData?.extend;
  if(typeof baseExtend!=='function')throw new Error('Frozen Trail catalog extension must load before catalog cosmetics.');
  if(window.__rftCatalogCosmeticsInstalled)return;

  // Localize the descriptive type, not the stencil's source proper name.
  const names=(title)=>({
    de:`Schablone: ${title}`,en:`${title} Stencil`,fr:`Pochoir : ${title}`,
    es:`Plantilla: ${title}`,it:`Stencil per armi: ${title}`
  });
  const description={
    de:'Kosmetische Waffenschablone. Verwende Schablonenteile, um sie auf eine kompatible Waffe aufzutragen. Kompatibilität und Werte sind hier nicht aufgeführt.',
    en:'Weapon stencil cosmetic. Apply to a compatible weapon with Stencil Parts. Compatibility and values are not listed here.',
    fr:'Pochoir cosmétique pour arme. Utilisez des pièces de pochoir pour l’appliquer à une arme compatible. La compatibilité et les valeurs ne sont pas indiquées ici.',
    es:'Plantilla cosmética para armas. Usa piezas de plantilla para aplicarla a un arma compatible. Aquí no se indican las compatibilidades ni los valores.',
    it:'Stencil cosmetico per armi. Usa i componenti per stencil per applicarlo a un’arma compatibile. Compatibilità e valori non sono indicati qui.'
  };
  const stencilEvidence={checkedAt:'2026-10-20',status:'community-index-name-only',source:'https://wiki.arcraiderscommunity.com/wiki/Stencil_Index'};
  const stencilNames=['Bulwark','Cerulean',"Dragon's Breath",'Dusty Camo','Empyrean','Fortuna','Garnet','Milky Terraccota','Ochre','Sacrifice','Serac','Slipstream','Tortoise','Verdigris'];
  const stencils=stencilNames.map(en=>({
    id:`${en.toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'')}_stencil`,
    name:names(en),type:'Cosmetic',description,rftEvidence:stencilEvidence
  }));
  const supplemental=stencils;
  const normalize=value=>String(value||'').trim().toLocaleLowerCase('en');
  const stencilKey=value=>normalize(value).replace(/^stencil\s*:\s*(.+)$/,'$1 stencil');

  window.RFTFrozenTrailData.extend=(catalog,goals)=>{
    const result=baseExtend(catalog,goals);
    const items=[...result.items];
    for(const addition of supplemental){
      const exists=items.some(item=>item?.id===addition.id||stencilKey(item?.name?.en||item?.en||item?.name)===normalize(addition.name.en));
      if(!exists)items.push(structuredClone(addition));
    }
    return {...result,items};
  };
  window.__rftCatalogCosmeticsInstalled=true;
})();
