export type Element = 'Wood' | 'Fire' | 'Earth' | 'Metal' | 'Water';
export type Polarity = 'Yang' | 'Yin';
export interface SymbolInfo { hanzi: string; pinyin: string; english: string; polarity: Polarity; element: Element; }
export const ELEMENTS: readonly Element[] = Object.freeze(['Wood','Fire','Earth','Metal','Water']);
const stemData = [ ['甲','Jia','Yang Wood','Wood'],['乙','Yi','Yin Wood','Wood'],['丙','Bing','Yang Fire','Fire'],['丁','Ding','Yin Fire','Fire'],['戊','Wu','Yang Earth','Earth'],['己','Ji','Yin Earth','Earth'],['庚','Geng','Yang Metal','Metal'],['辛','Xin','Yin Metal','Metal'],['壬','Ren','Yang Water','Water'],['癸','Gui','Yin Water','Water'] ];
const branchData = [ ['子','Zi','Rat','Water'],['丑','Chou','Ox','Earth'],['寅','Yin','Tiger','Wood'],['卯','Mao','Rabbit','Wood'],['辰','Chen','Dragon','Earth'],['巳','Si','Snake','Fire'],['午','Wu','Horse','Fire'],['未','Wei','Goat','Earth'],['申','Shen','Monkey','Metal'],['酉','You','Rooster','Metal'],['戌','Xu','Dog','Earth'],['亥','Hai','Pig','Water'] ];
function symbols(rows: string[][]): readonly Readonly<SymbolInfo>[] { return Object.freeze(rows.map(([hanzi,pinyin,english,element],i)=>Object.freeze({hanzi,pinyin,english,element:element as Element,polarity:(i%2===0?'Yang':'Yin') as Polarity}))); }
export const STEMS = symbols(stemData);
export const BRANCHES = symbols(branchData);
export interface TermInfo { hanzi: string; pinyin: string; english: string; longitude: number; isJie: boolean; }
const terms = [ ['小寒','Xiaohan','Minor Cold'],['大寒','Dahan','Major Cold'],['立春','Lichun','Start of Spring'],['雨水','Yushui','Rain Water'],['惊蛰','Jingzhe','Awakening of Insects'],['春分','Chunfen','Spring Equinox'],['清明','Qingming','Clear and Bright'],['谷雨','Guyu','Grain Rain'],['立夏','Lixia','Start of Summer'],['小满','Xiaoman','Grain Buds'],['芒种','Mangzhong','Grain in Ear'],['夏至','Xiazhi','Summer Solstice'],['小暑','Xiaoshu','Minor Heat'],['大暑','Dashu','Major Heat'],['立秋','Liqiu','Start of Autumn'],['处暑','Chushu','End of Heat'],['白露','Bailu','White Dew'],['秋分','Qiufen','Autumn Equinox'],['寒露','Hanlu','Cold Dew'],['霜降','Shuangjiang','Frost Descent'],['立冬','Lidong','Start of Winter'],['小雪','Xiaoxue','Minor Snow'],['大雪','Daxue','Major Snow'],['冬至','Dongzhi','Winter Solstice'] ];
export const SOLAR_TERMS: readonly Readonly<TermInfo>[] = Object.freeze(terms.map(([hanzi,pinyin,english],i)=>Object.freeze({hanzi,pinyin,english,longitude:(285+i*15)%360,isJie:i%2===0})));
export const FIVE_ELEMENTS = Object.freeze([
 {hanzi:'木',pinyin:'Mu',english:'Wood'},{hanzi:'火',pinyin:'Huo',english:'Fire'},{hanzi:'土',pinyin:'Tu',english:'Earth'},{hanzi:'金',pinyin:'Jin',english:'Metal'},{hanzi:'水',pinyin:'Shui',english:'Water'}
].map(Object.freeze));
