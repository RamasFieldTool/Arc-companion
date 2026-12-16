import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(process.argv[2]||'.');
const out=path.resolve(process.argv[3]||'site-dist');
if(root===out||fs.existsSync(out))throw new Error('Pages target must be a new directory');
const files=fs.readFileSync(path.join(root,'scripts/pages-runtime-files.txt'),'utf8').trim().split(/\r?\n/);
if(new Set(files).size!==files.length||!files.includes('index.html'))throw new Error('Invalid Pages manifest');
for(const file of files){
  if(!/^(?:[\w.-]+\/)*[\w.-]+$/.test(file)||file.split('/').some(x=>x==='.'||x==='..')||!fs.lstatSync(path.join(root,file)).isFile())throw new Error('Invalid Pages asset: '+file);
  const dest=path.join(out,file);
  fs.mkdirSync(path.dirname(dest),{recursive:true});
  fs.copyFileSync(path.join(root,file),dest,fs.constants.COPYFILE_EXCL);
}
console.log('Pages artifact: '+files.length+' explicit runtime files');
