import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'rft-pages-'));
const out=path.join(temp,'site');
try{
  execFileSync(process.execPath,['scripts/build-pages.mjs','.',out]);
  for(const blocked of ['.git','.github','docs','scripts','tests','tools','quality-gate-recheck.txt','ARC-Companion-V2-Starter.zip','test-ux-v2140.html']){
    assert(!fs.existsSync(path.join(out,blocked)),blocked+' leaked into Pages');
  }
  const exists=src=>assert(fs.statSync(path.join(out,src)).isFile(),src);
  for(const doc of ['index.html','legal.html','privacy.html']){
    exists(doc);
    for(const [,src] of fs.readFileSync(path.join(out,doc),'utf8').matchAll(/\b(?:src|href)="([^"#?:]+)(?:\?[^"]*)?"/g)){
      if(/\.(?:js|css|html|svg|woff|webp|png|jpg)$/i.test(src))exists(src);
    }
  }
  for(const name of ['quests-full-snapshot','amplified-variants','pendola-pass-location-evidence','souls-offering-items-2-3-0','catalog-coverage-2-9-0','weapon-upgrades'])exists('catalog-data/'+name+'.json');
  exists('assets/fonts/caveat/OFL.txt');
  exists('assets/fonts/pacifico/OFL.txt');
  for(const name of ['ugly','the-arcs-are-the-enemy','loot-and-shoot','what-was-it-for']){
    const bytes=fs.readFileSync(path.join(out,'assets/music/'+name+'-cover.webp'));
    assert.equal(bytes.toString('ascii',0,4),'RIFF');
    assert.equal(bytes.toString('ascii',8,12),'WEBP');
    assert(bytes.length<=250000);
  }
  console.log('PASS production manifest excludes development files; references, fonts, and lightweight radio covers present');
}finally{fs.rmSync(temp,{force:true,recursive:true});}
