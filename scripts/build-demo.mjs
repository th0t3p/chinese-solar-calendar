import {cpSync,mkdirSync,readFileSync,writeFileSync,readdirSync,rmSync,renameSync} from 'node:fs';
import {createHash} from 'node:crypto';
mkdirSync('demo/lib',{recursive:true});cpSync('dist','demo/lib',{recursive:true});
const {calculate}=await import('../demo/model.js');const {renderResults}=await import('../demo/view.js');
const hash=createHash('sha256');
function digest(dir){for(const e of readdirSync(dir,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))){if(e.isDirectory())digest(dir+'/'+e.name);else hash.update(readFileSync(dir+'/'+e.name));}}
digest('demo');const version=hash.digest('hex').slice(0,12);
rmSync('docs',{recursive:true,force:true});mkdirSync('docs',{recursive:true});cpSync('demo','docs',{recursive:true});
const image=`plum-blossom.${version}.png`;renameSync('docs/assets/plum-blossom.png','docs/assets/'+image);
function versionModules(dir){for(const e of readdirSync(dir,{withFileTypes:true})){const file=dir+'/'+e.name;if(e.isDirectory())versionModules(file);else if(e.name.endsWith('.js'))writeFileSync(file,readFileSync(file,'utf8').replace(/(from\s+['"])(\.[^'"]+\.js)(['"])/g,`$1$2?v=${version}$3`).replaceAll('plum-blossom.png',image));}}
versionModules('docs');
writeFileSync('docs/index.html',readFileSync('demo/index.html','utf8').replaceAll('VERSION',version).replace('RESULTS',renderResults(calculate('2024-02-04','17:00'))).replaceAll('plum-blossom.png',image));
writeFileSync('docs/.nojekyll','');cpSync('src/vendor/ASTRONOMIA-LICENSE','docs/lib/ASTRONOMIA-LICENSE');
console.log('Demo built with initial calendar values and versioned modules/image: '+version);
