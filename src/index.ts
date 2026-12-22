import { mod, termInstant } from './astronomy.js';
import { STEMS, BRANCHES, SOLAR_TERMS, ELEMENTS, type SymbolInfo, type TermInfo, type Element } from './glossary.js';
export * from './glossary.js';
export type DateInput = Date | string;
export interface CalendarOptions { /** Fixed civil offset; default China standard time, +480. No DST or historical local solar time. */ offsetMinutes?: number; }
export interface SolarTerm extends TermInfo { instant: string; }
export interface Pillar { index: number; hanzi: string; pinyin: string; stem: Readonly<SymbolInfo>; branch: Readonly<SymbolInfo>; }
export interface GanZhi { solarYear: number; year: Pillar; month: Pillar; day: Pillar; offsetMinutes: number; dayBoundary: 'midnight'; }
const cache = new Map<number, readonly SolarTerm[]>();
function rawTerms(year: number): readonly SolarTerm[] {
  let rows=cache.get(year);
  if (!rows) { rows=Object.freeze(SOLAR_TERMS.map((t,i)=>Object.freeze({...t,instant:new Date(termInstant(year,i)).toISOString()}))); cache.set(year,rows); }
  return rows;
}
export function getYearSolarTerms(year: number): readonly SolarTerm[] {
  if(!Number.isInteger(year) || year<1900 || year>2100) throw new RangeError('Year must be an integer in 1900–2100');
  return rawTerms(year);
}
function offset(options: CalendarOptions): number {
  const n=options.offsetMinutes??480;
  if(!Number.isInteger(n)||Math.abs(n)>840) throw new RangeError('offsetMinutes must be an integer between -840 and 840');
  return n;
}
function parse(input: DateInput, options: CalendarOptions): {ms:number; civil:Date; zone:number} {
  const zone=offset(options);
  let ms:number;
  if(typeof input==='string' && /^\d{4}-\d{2}-\d{2}$/.test(input)) {
    const [y,m,d]=input.split('-').map(Number);
    const check=new Date(Date.UTC(y,m-1,d));
    if(check.getUTCFullYear()!==y || check.getUTCMonth()!==m-1 || check.getUTCDate()!==d) throw new RangeError('Invalid Gregorian date');
    // Date-only values explicitly mean local noon, not the unknown birth instant.
    ms=check.getTime()+12*3600000-zone*60000;
  } else if(input instanceof Date) ms=input.getTime();
  else if(typeof input==='string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:\d{2})$/.test(input)) {
    const [y,m,d]=input.slice(0,10).split('-').map(Number);
    const check=new Date(Date.UTC(y,m-1,d));
    if(check.getUTCFullYear()!==y||check.getUTCMonth()!==m-1||check.getUTCDate()!==d) throw new RangeError('Invalid Gregorian date');
    const clock=input.slice(11).match(/^(\d{2}):(\d{2})(?::(\d{2}))?/)!;
    if(Number(clock[1])>23||Number(clock[2])>59||Number(clock[3]??0)>59) throw new RangeError('Invalid clock time');
    const tz=input.match(/([+-])(\d{2}):(\d{2})$/);
    if(tz && (Number(tz[2])>14||Number(tz[3])>59||(Number(tz[2])===14&&Number(tz[3])!==0))) throw new RangeError('Invalid ISO offset');
    ms=Date.parse(input);
  } else throw new TypeError('Use a Date, YYYY-MM-DD, or ISO timestamp with explicit Z/offset');
  const civil=new Date(ms+zone*60000);
  if(!Number.isFinite(ms)||civil.getUTCFullYear()<1900||civil.getUTCFullYear()>2100) throw new RangeError('Civil date must be in 1900–2100');
  return {ms,civil,zone};
}
function nearTerms(year:number): SolarTerm[] { return [...rawTerms(year-1),...rawTerms(year),...rawTerms(year+1)]; }
export function getSolarTerm(input: DateInput, options: CalendarOptions = {}): {current:SolarTerm; next:SolarTerm; elapsedMilliseconds:number; remainingMilliseconds:number} {
  const {ms,civil}=parse(input,options);
  const all=nearTerms(civil.getUTCFullYear());
  const nextIndex=all.findIndex(t=>Date.parse(t.instant)>ms);
  const current=all[nextIndex-1],next=all[nextIndex];
  return {current,next,elapsedMilliseconds:ms-Date.parse(current.instant),remainingMilliseconds:Date.parse(next.instant)-ms};
}
function pillar(stem:number, branch:number): Pillar {
  stem=mod(stem,10); branch=mod(branch,12);
  const index=Array.from({length:60},(_,i)=>i).find(i=>i%10===stem&&i%12===branch);
  if(index===undefined) throw new Error('Invalid sexagenary pair');
  return {index,hanzi:STEMS[stem].hanzi+BRANCHES[branch].hanzi,pinyin:STEMS[stem].pinyin+' '+BRANCHES[branch].pinyin,stem:STEMS[stem],branch:BRANCHES[branch]};
}
export function getGanZhi(input: DateInput, options: CalendarOptions = {}): GanZhi {
  const {ms,civil,zone}=parse(input,options);
  const y=civil.getUTCFullYear();
  const solarYear=ms<Date.parse(rawTerms(y)[2].instant)?y-1:y;
  const year= pillar(solarYear-4,solarYear-4);
  const latestJie=nearTerms(y).filter(t=>t.isJie&&Date.parse(t.instant)<=ms).at(-1)!;
  // Tiger month starts at longitude 315; subsequent Jie advance by 30 degrees.
  const monthIndex=mod(latestJie.longitude-315,360)/30;
  const month=pillar(mod(solarYear-4,10)*2+2+monthIndex,2+monthIndex);
  // JDN at civil midnight; (JDN + 49) modulo 60 anchors 2000-01-07 = Jia Zi.
  const jdn=Math.floor((ms+zone*60000)/86400000)+2440588;
  const dayIndex=mod(jdn+49,60);
  return {solarYear,year,month,day:pillar(dayIndex,dayIndex),offsetMinutes:zone,dayBoundary:'midnight'};
}
export function getZodiac(input: DateInput, options: CalendarOptions = {}): {english:string; hanzi:string; branch:Readonly<SymbolInfo>; solarYear:number} {
  const g=getGanZhi(input,options);
  const animals=['鼠','牛','虎','兔','龙','蛇','马','羊','猴','鸡','狗','猪'];
  return {english:g.year.branch.english,hanzi:animals[g.year.index%12],branch:g.year.branch,solarYear:g.solarYear};
}
export interface ElementShare { element:Element; count:number; proportion:number; percentage:number; }
export function getFiveElementsProfile(input: DateInput, options: CalendarOptions = {}): {shares:ElementShare[]; dominant:Element[]; interpretation:string} {
  const g=getGanZhi(input,options);
  const symbols=[g.year.stem,g.year.branch,g.month.stem,g.month.branch,g.day.stem,g.day.branch];
  const shares=ELEMENTS.map(element=>{const count=symbols.filter(s=>s.element===element).length;return {element,count,proportion:count/6,percentage:count/6*100};});
  const max=Math.max(...shares.map(s=>s.count));
  return {shares,dominant:shares.filter(s=>s.count===max).map(s=>s.element),interpretation:'A cultural count of six visible stem and branch symbols. It excludes hidden stems, hour pillars, seasonal strength and personal predictions.'};
}
