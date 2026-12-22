import test from 'node:test';import assert from 'node:assert/strict';
import {calculate,todayInputs,PRESETS} from '../demo/model.js';
test('demo default shows precise six-symbol distribution',()=>{const m=calculate('2024-02-04','17:00');assert.deepEqual(m.pillars.map(v=>v.hanzi),['甲辰','丙寅','戊戌']);assert.deepEqual(m.profile.shares.map(v=>v.count),[2,1,3,0,0]);assert.equal(m.zodiac,'Dragon');assert.equal(m.countdown,'14d 19h 13m');});
test('demo Lichun presets straddle solar boundary, not midnight',()=>{const a=calculate(PRESETS.before.date,PRESETS.before.time),b=calculate(PRESETS.after.date,PRESETS.after.time);assert.equal(a.pillars[0].hanzi,'癸卯');assert.equal(a.pillars[1].hanzi,'乙丑');assert.equal(b.pillars[0].hanzi,'甲辰');assert.equal(b.pillars[1].hanzi,'丙寅');assert.equal(a.pillars[2].hanzi,b.pillars[2].hanzi);});
test('Today uses China civil date across UTC midnight',()=>assert.deepEqual(todayInputs(new Date('2024-12-31T20:07:00Z')),{date:'2025-01-01',time:'04:07'}));
test('demo model rejects impossible input',()=>{for(const [d,t] of [['2023-02-29','12:00'],['2101-01-01','12:00'],['2024-02-04','24:00'],['2024-02-04',''],['','17:00']])assert.throws(()=>calculate(d,t));});
test('demo pinyin includes correct tones for both stem and branch',()=>assert.deepEqual(calculate('2024-02-04','17:00').pillars.map(v=>v.pinyin),['jiǎ chén','bǐng yín','wù xū']));
