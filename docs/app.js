import {calculate,todayInputs,PRESETS} from './model.js?v=dbfe8a73270d';
import {renderResults} from './view.js?v=dbfe8a73270d';
const form=document.querySelector('#calendar-form'),date=document.querySelector('#date'),time=document.querySelector('#time'),results=document.querySelector('#results'),status=document.querySelector('#status'),error=document.querySelector('#error');
let sequence=0;
function selectPreset(){for(const b of document.querySelectorAll('[data-preset]')){const p=PRESETS[b.dataset.preset];b.setAttribute('aria-pressed',String(Boolean(p&&date.value===p.date&&time.value===p.time)));}}
async function update(){const token=++sequence;error.hidden=true;selectPreset();
 if(!form.checkValidity()){results.hidden=true;status.hidden=true;error.textContent='Enter a date from 1900 to 2100 and a valid time.';error.hidden=false;return;}
 status.hidden=false;results.setAttribute('aria-busy','true');
 await new Promise(requestAnimationFrame);
 if(token!==sequence)return;
 try{const m=calculate(date.value,time.value);results.innerHTML=renderResults(m);results.hidden=false;}
 catch(e){results.hidden=true;error.textContent='Enter a valid Gregorian date between 1900 and 2100.';error.hidden=false;}
 finally{if(token===sequence){status.hidden=true;results.setAttribute('aria-busy','false');}}
}
form.addEventListener('submit',e=>{e.preventDefault();update();});
form.addEventListener('input',update);form.addEventListener('change',update);
for(const b of document.querySelectorAll('[data-preset]')) b.addEventListener('click',()=>{const p=b.dataset.preset==='today'?todayInputs():PRESETS[b.dataset.preset];date.value=p.date;time.value=p.time;update();});
selectPreset();
