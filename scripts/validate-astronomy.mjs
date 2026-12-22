import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {SearchSunLongitude} from 'astronomy-engine';
import {getYearSolarTerms} from '../dist/index.js';
const out=[];
for(let year=1900;year<=2100;year++) for(const t of getYearSolarTerms(year)) {
 const ms=Date.parse(t.instant);
 const other=SearchSunLongitude(t.longitude,new Date(ms-2*86400000),4);
 assert.ok(other,`Independent root missing: ${year} ${t.pinyin}`);
 const seconds=(ms-other.date.getTime())/1000;
 out.push({year,term:t.pinyin,ours:t.instant,independent:other.date.toISOString(),differenceSeconds:seconds});
}
const worst=out.reduce((a,b)=>Math.abs(a.differenceSeconds)>Math.abs(b.differenceSeconds)?a:b);
const summary={comparison:'VSOP87D + IAU1980 vs astronomy-engine 2.1.19 SearchSunLongitude',count:out.length,maxAbsoluteSeconds:Math.abs(worst.differenceSeconds),worst,within60Seconds:out.filter(v=>Math.abs(v.differenceSeconds)<=60).length,note:'Independent-model agreement, not an absolute error certificate. Both time models forecast future Earth rotation; future UTC/leap seconds are not known.'};
writeFileSync('../astronomy-validation.json',JSON.stringify({summary,rows:out},null,2)+'\n');
console.log(JSON.stringify(summary,null,2));
assert.ok(summary.maxAbsoluteSeconds<=60,'A crossing differs from the independent model by over 60 seconds');
