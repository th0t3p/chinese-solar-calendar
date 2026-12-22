import {getGanZhi,getSolarTerm,getFiveElementsProfile,getZodiac} from './lib/index.js?v=ea943a31c552';
const stemPinyin=['jiǎ','yǐ','bǐng','dīng','wù','jǐ','gēng','xīn','rén','guǐ'];
const branchPinyin=['zǐ','chǒu','yín','mǎo','chén','sì','wǔ','wèi','shēn','yǒu','xū','hài'];
const termsDate=new Intl.DateTimeFormat('en-GB',{timeZone:'Etc/GMT-8',day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
export function calculate(date,time,exactInstant=null) {
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!/^\d{2}:\d{2}$/.test(time)) throw new RangeError('Enter a valid date and time.');
 const instant=exactInstant??`${date}T${time}:00+08:00`,g=getGanZhi(instant),solar=getSolarTerm(instant),profile=getFiveElementsProfile(instant);
 const minutes=Math.floor(solar.remainingMilliseconds/60000);
 return {date,time,instant,pillars:[g.year,g.month,g.day].map((v,i)=>({...v,label:['Year','Month','Day'][i],pinyin:stemPinyin[v.index%10]+' '+branchPinyin[v.index%12]})),zodiac:getZodiac(instant).english,solar,profile,countdown:`${Math.floor(minutes/1440)}d ${Math.floor(minutes%1440/60)}h ${minutes%60}m`,crossing:termsDate.format(new Date(solar.current.instant)).replace(',',' ·')+' UTC+8'};
}
export function todayInputs(now=new Date()) { const local=new Date(now.getTime()+480*60000).toISOString();return {date:local.slice(0,10),time:local.slice(11,16)}; }
export const PRESETS=Object.freeze({before:{date:'2024-02-04',time:'16:26'},after:{date:'2024-02-04',time:'17:00'}});
