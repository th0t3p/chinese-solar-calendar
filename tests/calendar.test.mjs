import test from 'node:test';
import assert from 'node:assert/strict';
import {getYearSolarTerms,getSolarTerm,getGanZhi,getZodiac,getFiveElementsProfile,STEMS,BRANCHES,SOLAR_TERMS,FIVE_ELEMENTS} from '../dist/index.js';
const day=86400000;
// Published HKO minute values, UTC+8. Almanac 2024, February/April/December.
for(const [name,longitude,reference] of [
  ['Lichun',315,'2024-02-04T16:27:00+08:00'],
  ['Qingming',15,'2024-04-04T15:02:00+08:00'],
  ['Dongzhi',270,'2024-12-21T17:21:00+08:00']
]) test(`HKO 2024 ${name} within 60 seconds of published minute`,()=>{
  const t=getYearSolarTerms(2024).find(t=>t.longitude===longitude);
  assert.ok(Math.abs(Date.parse(t.instant)-Date.parse(reference))<60000);
});
for(let y=1900;y<=2100;y++) {
  test(`${y}: 24 distinct chronological longitude crossings`,()=>{
    const terms=getYearSolarTerms(y);assert.equal(terms.length,24);
    assert.equal(new Set(terms.map(t=>t.longitude)).size,24);
    for(let i=0;i<24;i++) {
      assert.equal(new Date(terms[i].instant).getUTCFullYear(),y);
      if(i>0) assert.ok(Date.parse(terms[i].instant)>Date.parse(terms[i-1].instant));
    }
    assert.equal(terms.filter(t=>t.isJie).length,12);
  });
  test(`${y}: Lichun changes year and zodiac exactly at crossing`,()=>{
    const t=Date.parse(getYearSolarTerms(y)[2].instant);
    assert.equal(getGanZhi(new Date(t-1)).solarYear,y-1);
    assert.equal(getGanZhi(new Date(t)).solarYear,y);
    assert.notEqual(getZodiac(new Date(t-1)).english,getZodiac(new Date(t)).english);
    assert.equal(getSolarTerm(new Date(t)).current.longitude,315);
    assert.equal(getSolarTerm(new Date(t)).elapsedMilliseconds,0);
  });
}
for(const y of [1900,1950,2000,2024,2050,2100]) for(const term of getYearSolarTerms(y)) {
  test(`${y} ${term.pinyin}: ${term.isJie?'Jie changes':'Zhongqi preserves'} month`,()=>{
    const t=Date.parse(term.instant), before=getGanZhi(new Date(t-1)),after=getGanZhi(new Date(t));
    if(term.isJie) assert.notEqual(before.month.index,after.month.index);
    else assert.equal(before.month.index,after.month.index);
    if(term.longitude!==315) assert.equal(before.year.index,after.year.index);
    assert.equal(getSolarTerm(new Date(t-1)).next.longitude,term.longitude);
    assert.equal(getSolarTerm(new Date(t)).current.longitude,term.longitude);
  });
}
for(const iso of ['1900-01-01','1900-02-28','1999-12-31','2000-02-28','2000-02-29','2099-12-31','2100-02-28']) test(`day continuity at ${iso}`,()=>{
  const d=new Date(`${iso}T12:00:00+08:00`), a=getGanZhi(d),b=getGanZhi(new Date(d.getTime()+day));
  assert.equal(b.day.index,(a.day.index+1)%60);
});
for(const [date,expected] of [['2000-01-07','甲子'],['2024-02-02','丙申'],['2024-02-04','戊戌']]) test(`independent day anchor ${date}`,()=>assert.equal(getGanZhi(date).day.hanzi,expected));
test('2024 year boundary does not follow Lunar New Year',()=>{
 assert.equal(getGanZhi('2024-02-03').year.hanzi,'癸卯');
 assert.equal(getGanZhi('2024-02-04T17:00:00+08:00').year.hanzi,'甲辰');
 assert.equal(getGanZhi('2024-02-04T17:00:00+08:00').month.hanzi,'丙寅');
 assert.equal(getGanZhi('2024-02-04T16:00:00+08:00').month.hanzi,'乙丑');
 assert.equal(getZodiac('2024-02-05').english,'Dragon');
});
test('January Tiger-year calculation retains preceding solar year',()=>{
 assert.equal(getGanZhi('2024-01-15').year.hanzi,'癸卯');
 assert.equal(getGanZhi('2024-01-15').month.hanzi,'乙丑');
});
test('civil midnight rolls day; 23:00 does not',()=>{
 const a=getGanZhi('2024-02-04T22:59:59+08:00'),b=getGanZhi('2024-02-04T23:00:00+08:00'),c=getGanZhi('2024-02-05T00:00:00+08:00');
 assert.equal(a.day.index,b.day.index);assert.equal(c.day.index,(b.day.index+1)%60);
});
test('same instant: year and month invariant, civil day depends on offset',()=>{
 const date='2024-02-04T20:00:00Z',a=getGanZhi(date),b=getGanZhi(date,{offsetMinutes:-300});
 assert.equal(a.year.hanzi,b.year.hanzi);assert.equal(a.month.hanzi,b.month.hanzi);assert.notEqual(a.day.hanzi,b.day.hanzi);
});
test('explicit ISO offsets identify the same instant',()=>assert.deepEqual(getGanZhi('2024-02-04T17:00:00+08:00'),getGanZhi('2024-02-04T09:00:00Z')));
test('date-only values resolve to noon in the selected civil offset',()=>assert.deepEqual(getGanZhi('2024-02-04'),getGanZhi('2024-02-04T12:00:00+08:00')));
for(const date of ['1900-01-01','1950-06-15','2000-02-29','2024-02-04','2050-06-15','2100-12-31']) test(`element shares and complete metadata: ${date}`,()=>{
 const g=getGanZhi(date),p=getFiveElementsProfile(date);
 assert.equal(p.shares.reduce((s,v)=>s+v.count,0),6);
 assert.ok(Math.abs(p.shares.reduce((s,v)=>s+v.percentage,0)-100)<1e-10);
 assert.ok(p.dominant.length>=1);
 for(const v of [g.year,g.month,g.day]) for(const s of [v.stem,v.branch]) for(const k of ['hanzi','pinyin','english','polarity','element']) assert.ok(s[k]);
 const solar=getSolarTerm(date);assert.ok(solar.elapsedMilliseconds>=0);assert.ok(solar.remainingMilliseconds>0);
});
test('known element profile has no fictional metal',()=>{
 const p=getFiveElementsProfile('2024-02-04T17:00:00+08:00');
 assert.deepEqual(p.shares.map(v=>v.count),[2,1,3,0,0]);assert.deepEqual(p.dominant,['Earth']);
});
for(const bad of ['2023-02-29','1900-02-29','2100-02-29','2024-04-31','2024-13-01','2024-02-04T24:00:00Z','2024-02-04T12:60:00Z','2024-02-30T12:00:00Z','2024-02-04T12:00:00+14:30','not-a-date','2024-02-04T12:00:00','1899-12-31','2101-01-01']) test(`reject invalid or ambiguous input: ${bad}`,()=>{
 for(const f of [getGanZhi,getZodiac,getSolarTerm,getFiveElementsProfile]) assert.throws(()=>f(bad));
});
for(const bad of [1899,2101,2024.5,NaN]) test(`reject unsupported year ${bad}`,()=>assert.throws(()=>getYearSolarTerms(bad)));
for(const bad of [-841,841,1.2,NaN]) test(`reject invalid civil offset ${bad}`,()=>assert.throws(()=>getGanZhi('2024-02-04',{offsetMinutes:bad})));
test('invalid Date rejected',()=>assert.throws(()=>getGanZhi(new Date(NaN))));
test('input Date remains unchanged',()=>{const d=new Date('2024-02-04T09:00:00Z'),ms=d.getTime();getGanZhi(d);assert.equal(d.getTime(),ms);});
test('public glossary and cached terms resist mutation',()=>{
 assert.equal(STEMS.length,10);assert.equal(BRANCHES.length,12);assert.equal(SOLAR_TERMS.length,24);assert.equal(FIVE_ELEMENTS.length,5);
 assert.throws(()=>{STEMS[0].hanzi='x';});assert.throws(()=>{getYearSolarTerms(2024)[0].instant='x';});
});
